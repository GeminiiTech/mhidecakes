from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select

from app.database import get_session
from app.dependencies import get_current_user
from app.models.review import Review, ReviewCreate, ReviewRead
from app.models.user import User

router = APIRouter(prefix="/api/reviews", tags=["reviews"])


@router.get("/{product_id}", response_model=list[ReviewRead])
def get_reviews(product_id: int, session: Session = Depends(get_session)):
    reviews = session.exec(
        select(Review).where(Review.product_id == product_id).order_by(Review.created_at.desc())
    ).all()
    return reviews


@router.post("/", response_model=ReviewRead)
def create_review(
    data: ReviewCreate,
    user: User = Depends(get_current_user),
    session: Session = Depends(get_session),
):
    review = Review(
        user_id=user.id,
        product_id=data.product_id,
        user_name=user.full_name,
        rating=data.rating,
        comment=data.comment,
    )
    session.add(review)
    session.commit()
    session.refresh(review)
    return review


@router.delete("/{review_id}")
def delete_review(
    review_id: int,
    user: User = Depends(get_current_user),
    session: Session = Depends(get_session),
):
    review = session.get(Review, review_id)
    if not review or review.user_id != user.id:
        raise HTTPException(status_code=404, detail="Review not found")
    session.delete(review)
    session.commit()
    return {"ok": True}
