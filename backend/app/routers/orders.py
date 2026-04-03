from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select

from app.database import get_session
from app.dependencies import get_current_user
from app.models.cart import CartItem
from app.models.order import Order, OrderItem, OrderRead, OrderItemRead
from app.models.user import User
from app.services.stripe import create_payment_intent
from app.services.email import send_order_confirmation

router = APIRouter(prefix="/api/orders", tags=["orders"])


class CheckoutRequest:
    def __init__(self, delivery_address: str = "", phone: str = "", notes: str = ""):
        self.delivery_address = delivery_address
        self.phone = phone
        self.notes = notes


@router.post("/checkout")
def checkout(
    delivery_address: str = "",
    phone: str = "",
    notes: str = "",
    user: User = Depends(get_current_user),
    session: Session = Depends(get_session),
):
    cart_items = session.exec(select(CartItem).where(CartItem.user_id == user.id)).all()
    if not cart_items:
        raise HTTPException(status_code=400, detail="Cart is empty")

    total = sum(item.price * item.quantity for item in cart_items)

    # Create Stripe payment intent
    try:
        intent = create_payment_intent(
            amount_cents=int(total * 100),
            metadata={"user_id": str(user.id)},
        )
        stripe_payment_id = intent.id
        client_secret = intent.client_secret
    except Exception:
        stripe_payment_id = None
        client_secret = None

    order = Order(
        user_id=user.id,
        total=total,
        stripe_payment_id=stripe_payment_id,
        delivery_address=delivery_address,
        phone=phone,
        notes=notes,
    )
    session.add(order)
    session.commit()
    session.refresh(order)

    for cart_item in cart_items:
        order_item = OrderItem(
            order_id=order.id,
            product_id=cart_item.product_id,
            product_name=cart_item.product_name,
            size=cart_item.size,
            flavor=cart_item.flavor,
            quantity=cart_item.quantity,
            price=cart_item.price,
        )
        session.add(order_item)
        session.delete(cart_item)

    session.commit()
    send_order_confirmation(user.email, order.id)

    return {
        "order_id": order.id,
        "total": total,
        "client_secret": client_secret,
        "status": order.status,
    }


@router.get("/", response_model=list[OrderRead])
def get_orders(user: User = Depends(get_current_user), session: Session = Depends(get_session)):
    orders = session.exec(
        select(Order).where(Order.user_id == user.id).order_by(Order.created_at.desc())
    ).all()
    return orders


@router.get("/{order_id}")
def get_order(order_id: int, user: User = Depends(get_current_user), session: Session = Depends(get_session)):
    order = session.get(Order, order_id)
    if not order or order.user_id != user.id:
        raise HTTPException(status_code=404, detail="Order not found")

    items = session.exec(select(OrderItem).where(OrderItem.order_id == order.id)).all()

    return {
        "order": OrderRead.model_validate(order),
        "items": [OrderItemRead.model_validate(i) for i in items],
    }
