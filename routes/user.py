from fastapi import APIRouter, Form
from db import SessionLocal
from models import User

router = APIRouter(prefix="/user", tags=["Users"])

@router.post("/register")
def register(username: str = Form(...), email: str = Form(...), password_hash: str = Form(...)):
    db = SessionLocal()
    user = User(username=username, email=email, password_hash=password_hash)
    db.add(user)
    db.commit()
    db.refresh(user)
    db.close()
    return {"message": "User registered successfully", "user_id": user.id}
