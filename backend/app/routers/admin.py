from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select, func

from app.database import get_session
from app.dependencies import get_admin_user
from app.models.user import User, UserRead
from app.models.product import Product, ProductCreate, ProductRead, Category
from app.models.order import Order, OrderRead

router = APIRouter(prefix="/api/admin", tags=["admin"])


@router.get("/dashboard")
def dashboard(admin: User = Depends(get_admin_user), session: Session = Depends(get_session)):
    total_orders = session.exec(select(func.count(Order.id))).one()
    total_revenue = session.exec(select(func.sum(Order.total))).one() or 0
    total_users = session.exec(select(func.count(User.id))).one()
    total_products = session.exec(select(func.count(Product.id))).one()

    recent_orders = session.exec(select(Order).order_by(Order.created_at.desc()).limit(10)).all()

    return {
        "total_orders": total_orders,
        "total_revenue": round(total_revenue, 2),
        "total_users": total_users,
        "total_products": total_products,
        "recent_orders": [OrderRead.model_validate(o) for o in recent_orders],
    }


@router.post("/products", response_model=ProductRead)
def create_product(
    data: ProductCreate,
    admin: User = Depends(get_admin_user),
    session: Session = Depends(get_session),
):
    product = Product(**data.model_dump())
    session.add(product)
    session.commit()
    session.refresh(product)
    return product


@router.put("/products/{product_id}", response_model=ProductRead)
def update_product(
    product_id: int,
    data: ProductCreate,
    admin: User = Depends(get_admin_user),
    session: Session = Depends(get_session),
):
    product = session.get(Product, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    for key, value in data.model_dump().items():
        setattr(product, key, value)
    session.add(product)
    session.commit()
    session.refresh(product)
    return product


@router.delete("/products/{product_id}")
def delete_product(
    product_id: int,
    admin: User = Depends(get_admin_user),
    session: Session = Depends(get_session),
):
    product = session.get(Product, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    session.delete(product)
    session.commit()
    return {"ok": True}


@router.put("/orders/{order_id}/status")
def update_order_status(
    order_id: int,
    status: str,
    admin: User = Depends(get_admin_user),
    session: Session = Depends(get_session),
):
    order = session.get(Order, order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    order.status = status
    order.updated_at = datetime.utcnow()
    session.add(order)
    session.commit()
    return {"ok": True, "status": status}


@router.post("/categories")
def create_category(
    name: str,
    description: str = "",
    image_url: str = "",
    admin: User = Depends(get_admin_user),
    session: Session = Depends(get_session),
):
    cat = Category(name=name, description=description, image_url=image_url)
    session.add(cat)
    session.commit()
    session.refresh(cat)
    return cat


@router.get("/users", response_model=list[UserRead])
def list_users(admin: User = Depends(get_admin_user), session: Session = Depends(get_session)):
    return session.exec(select(User)).all()
