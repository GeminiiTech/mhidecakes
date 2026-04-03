from datetime import datetime
from typing import Optional, List

from sqlmodel import SQLModel, Field, Relationship


class OrderItem(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    order_id: int = Field(foreign_key="order.id")
    product_id: int = Field(foreign_key="product.id")
    product_name: str
    size: str
    flavor: str
    quantity: int = 1
    price: float
    order: Optional["Order"] = Relationship(back_populates="items")


class Order(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id")
    status: str = Field(default="pending")  # pending, confirmed, baking, ready, delivered
    total: float
    stripe_payment_id: Optional[str] = None
    delivery_address: str = ""
    phone: str = ""
    notes: str = ""
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    items: List[OrderItem] = Relationship(back_populates="order")


class OrderRead(SQLModel):
    id: int
    status: str
    total: float
    delivery_address: str
    phone: str
    notes: str
    created_at: datetime
    updated_at: datetime


class OrderItemRead(SQLModel):
    id: int
    product_name: str
    size: str
    flavor: str
    quantity: int
    price: float
