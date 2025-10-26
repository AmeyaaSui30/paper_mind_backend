import google.generativeai as genai
import os

genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))

def generate_ai_paper(subject: str, complexity: str) -> str:
    """
    Generate a full exam-style paper with both questions and answers,
    formatted for colored PDF output.
    """

    prompt = f"""
    You are an expert professor specializing in "{subject}".
    Create a detailed **exam paper with both questions and answers** 
    for a {complexity} difficulty level.

    🎓 Format and Structure:
    - Title: "{subject}" ({complexity.capitalize()} Level Examination)
    - University name and duration line.
    - Sections:
        **Section A: Short Answer (2 Marks Each, 5 Questions)**
        **Section B: Long Answer (5 Marks Each, 4 Questions)**
        **Section C: Analytical/Case Study (10 Marks Each, 2 Questions)**
    
    ✍️ Each question should be followed by its **answer**.
    
    🖋️ Formatting Rules:
    - Write questions in <blue> tags and answers in <black> tags.
    - Example:
      <blue>Q1. Define artificial intelligence.</blue>
      <black>Artificial intelligence is ...</black>
    - Avoid references or citations.
    - Ensure questions are relevant, creative, and subject-specific.

    Now, generate the full paper for "{subject}".
    """

    model = genai.GenerativeModel("gemini-2.5-flash")
    response = model.generate_content(prompt)
    return response.text.strip() if response.text else "⚠️ No response generated."
