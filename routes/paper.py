from fastapi import APIRouter, Form
from db import SessionLocal
from models import Paper

router = APIRouter(prefix="/paper", tags=["Papers"])

@router.post("/create")
def create_paper(title: str = Form(...), description: str = Form(""), subject: str = Form(""), created_by: int = Form(None)):
    db = SessionLocal()
    paper = Paper(title=title, description=description, subject=subject, created_by=created_by)
    db.add(paper)
    db.commit()
    db.refresh(paper)
    db.close()
    return {"message": "Paper created successfully", "paper": {"id": paper.id, "title": paper.title}}
