from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlmodel import Session, select

from app.database import get_session
from app.models.product import Product, ProductCreate, ProductRead, Category, CategoryRead

router = APIRouter(prefix="/api/products", tags=["products"])


@router.get("/", response_model=list[ProductRead])
def list_products(
    category_id: Optional[int] = Query(None),
    featured: Optional[bool] = Query(None),
    search: Optional[str] = Query(None),
    session: Session = Depends(get_session),
):
    query = select(Product).where(Product.is_available == True)
    if category_id:
        query = query.where(Product.category_id == category_id)
    if featured:
        query = query.where(Product.is_featured == True)
    if search:
        query = query.where(Product.name.ilike(f"%{search}%"))
    return session.exec(query).all()


@router.get("/{product_id}", response_model=ProductRead)
def get_product(product_id: int, session: Session = Depends(get_session)):
    product = session.get(Product, product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return product


@router.get("/categories/", response_model=list[CategoryRead])
def list_categories(session: Session = Depends(get_session)):
    return session.exec(select(Category)).all()
