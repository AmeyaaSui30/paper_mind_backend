# backend/ai/pdf_generator.py

from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
import os

def generate_pdf(content: str, filename: str) -> str:
    """Creates a PDF file with given content and returns the file path."""
    os.makedirs("generated_papers", exist_ok=True)
    path = os.path.join("generated_papers", filename)

    c = canvas.Canvas(path, pagesize=A4)
    width, height = A4

    text_obj = c.beginText(50, height - 50)
    text_obj.setFont("Helvetica", 12)

    # Wrap text to avoid overflow
    for line in content.split("\n"):
        text_obj.textLine(line.strip())

    c.drawText(text_obj)
    c.save()

    return path
