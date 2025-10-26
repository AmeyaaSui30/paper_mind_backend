from fastapi import APIRouter, UploadFile, Form
from db import SessionLocal
from models import Upload
import os

router = APIRouter(prefix="/upload", tags=["Upload"])

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/")
async def upload_file(file: UploadFile, user_id: int = Form(1)):
    db = SessionLocal()

    file_path = os.path.join(UPLOAD_DIR, file.filename)
    with open(file_path, "wb") as f:
        f.write(await file.read())

    upload_record = Upload(
        user_id=user_id,
        file_name=file.filename,
        file_path=file_path,
        mime_type=file.content_type,
    )

    db.add(upload_record)
    db.commit()
    db.refresh(upload_record)
    db.close()

    return {"message": "File uploaded successfully", "file_path": file_path}
