from datetime import datetime
from typing import Optional

from sqlmodel import SQLModel, Field


class Review(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: int = Field(foreign_key="user.id")
    product_id: int = Field(foreign_key="product.id")
    user_name: str
    rating: int = Field(ge=1, le=5)
    comment: str = ""
    created_at: datetime = Field(default_factory=datetime.utcnow)


class ReviewCreate(SQLModel):
    product_id: int
    rating: int
    comment: str = ""


class ReviewRead(SQLModel):
    id: int
    user_id: int
    product_id: int
    user_name: str
    rating: int
    comment: str
    created_at: datetime
