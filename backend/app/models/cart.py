from typing import Optional

from sqlmodel import SQLModel, Field


class CartItem(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id")
    product_id: int = Field(foreign_key="product.id")
    product_name: str
    size: str = "8-inch"
    flavor: str = "Vanilla"
    quantity: int = 1
    price: float
    image_url: str = ""


class CartItemCreate(SQLModel):
    product_id: int
    size: str = "8-inch"
    flavor: str = "Vanilla"
    quantity: int = 1


class CartItemRead(SQLModel):
    id: int
    product_id: int
    product_name: str
    size: str
    flavor: str
    quantity: int
    price: float
    image_url: str
