from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from db import Base, engine
from routes import upload, generate, paper, user
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

# Initialize FastAPI app
app = FastAPI(title="Paper~Mind API", version="1.0.0")

# Create tables if not exist
Base.metadata.create_all(bind=engine)

# Enable CORS for frontend connection (React)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Replace "*" with frontend URL in production (e.g., "http://localhost:5173")
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create required directories
os.makedirs("uploads", exist_ok=True)
os.makedirs("generated_papers", exist_ok=True)

# Serve static files (for generated and uploaded PDFs)
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")
app.mount("/download", StaticFiles(directory="generated_papers"), name="download")

# Include routes
app.include_router(upload.router)
app.include_router(generate.router)
app.include_router(paper.router)
app.include_router(user.router)

# Root endpoint
@app.get("/")
def root():
    return {"message": "Welcome to Paper~Mind API", "status": "running"}
