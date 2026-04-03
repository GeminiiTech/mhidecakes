from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select

from app.database import get_session
from app.dependencies import get_current_user
from app.models.cart import CartItem, CartItemCreate, CartItemRead
from app.models.product import Product
from app.models.user import User

router = APIRouter(prefix="/api/cart", tags=["cart"])


@router.get("/", response_model=list[CartItemRead])
def get_cart(user: User = Depends(get_current_user), session: Session = Depends(get_session)):
    items = session.exec(select(CartItem).where(CartItem.user_id == user.id)).all()
    return items


@router.post("/", response_model=CartItemRead)
def add_to_cart(
    data: CartItemCreate,
    user: User = Depends(get_current_user),
    session: Session = Depends(get_session),
):
    product = session.get(Product, data.product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    size_multiplier = {"6-inch": 0.8, "8-inch": 1.0, "10-inch": 1.3, "12-inch": 1.6}
    multiplier = size_multiplier.get(data.size, 1.0)
    price = round(product.base_price * multiplier, 2)

    item = CartItem(
        user_id=user.id,
        product_id=product.id,
        product_name=product.name,
        size=data.size,
        flavor=data.flavor,
        quantity=data.quantity,
        price=price,
        image_url=product.image_url,
    )
    session.add(item)
    session.commit()
    session.refresh(item)
    return item


@router.put("/{item_id}", response_model=CartItemRead)
def update_cart_item(
    item_id: int,
    quantity: int,
    user: User = Depends(get_current_user),
    session: Session = Depends(get_session),
):
    item = session.get(CartItem, item_id)
    if not item or item.user_id != user.id:
        raise HTTPException(status_code=404, detail="Cart item not found")
    item.quantity = quantity
    session.add(item)
    session.commit()
    session.refresh(item)
    return item


@router.delete("/{item_id}")
def remove_from_cart(
    item_id: int,
    user: User = Depends(get_current_user),
    session: Session = Depends(get_session),
):
    item = session.get(CartItem, item_id)
    if not item or item.user_id != user.id:
        raise HTTPException(status_code=404, detail="Cart item not found")
    session.delete(item)
    session.commit()
    return {"ok": True}


@router.delete("/")
def clear_cart(user: User = Depends(get_current_user), session: Session = Depends(get_session)):
    items = session.exec(select(CartItem).where(CartItem.user_id == user.id)).all()
    for item in items:
        session.delete(item)
    session.commit()
    return {"ok": True}
