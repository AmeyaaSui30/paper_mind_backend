# schemas.py
from pydantic import BaseModel
from datetime import datetime

class PaperBase(BaseModel):
    title: str
    author: str | None = None
    content: str

class PaperCreate(PaperBase):
    pass

class Paper(PaperBase):
    id: int
    uploaded_at: datetime

    class Config:
        orm_mode = True
