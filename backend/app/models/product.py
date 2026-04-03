from datetime import datetime
from typing import Optional, List

from sqlmodel import SQLModel, Field, Relationship


class Category(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str = Field(unique=True, index=True)
    description: str = ""
    image_url: str = ""
    products: List["Product"] = Relationship(back_populates="category")


class CategoryRead(SQLModel):
    id: int
    name: str
    description: str
    image_url: str


class Product(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str = Field(index=True)
    description: str = ""
    base_price: float
    image_url: str = ""
    sizes: str = "6-inch,8-inch,10-inch"  # comma-separated
    flavors: str = "Vanilla,Chocolate,Red Velvet,Strawberry"  # comma-separated
    is_featured: bool = Field(default=False)
    is_available: bool = Field(default=True)
    category_id: Optional[int] = Field(default=None, foreign_key="category.id")
    category: Optional[Category] = Relationship(back_populates="products")
    created_at: datetime = Field(default_factory=datetime.utcnow)


class ProductImage(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    url: str
    product_id: int = Field(foreign_key="product.id")


class ProductRead(SQLModel):
    id: int
    name: str
    description: str
    base_price: float
    image_url: str
    sizes: str
    flavors: str
    is_featured: bool
    is_available: bool
    category_id: Optional[int]
    created_at: datetime


class ProductCreate(SQLModel):
    name: str
    description: str = ""
    base_price: float
    image_url: str = ""
    sizes: str = "6-inch,8-inch,10-inch"
    flavors: str = "Vanilla,Chocolate,Red Velvet,Strawberry"
    is_featured: bool = False
    category_id: Optional[int] = None
