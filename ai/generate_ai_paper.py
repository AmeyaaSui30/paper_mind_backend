# ai/generate_ai_paper.py
import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

def generate_ai_paper(subject: str, complexity: str, paper_type: str) -> str:
    """
    Generate a subject-specific paper in one of three types:
    - mcq: Multiple Choice Questions
    - brief: Short Questions + Answers
    - descriptive: Long Questions + Answers
    """

    if paper_type == "mcq":
        prompt = f"""
        You are a professor of "{subject}". Create a {complexity} level **MCQ exam paper**.

        Structure:
        - Title: "{subject}" ({complexity.capitalize()} Level)
        - Include 20 questions with 4 options (A, B, C, D)
        - Clearly mark the correct answer.

        Format:
        <blue>Q1. Question text here</blue>
        A) Option 1
        B) Option 2
        C) Option 3
        D) Option 4
        <black>Answer: C) Option 3</black>
        """

    elif paper_type == "brief":
        prompt = f"""
        You are a professor of "{subject}". Create a {complexity} level **Brief Answer Exam Paper**.

        Structure:
        - Section A: 2 Marks (5 questions)
        - Section B: 5 Marks (4 questions)
        - Section C: 10 Marks (2 questions)
        - Each question should have its answer immediately after it.

        Format:
        <blue>Q1. Define polymorphism in Java.</blue>
        <black>Answer: Polymorphism allows objects to take multiple forms ...</black>
        """

    else:  # descriptive
        prompt = f"""
        You are an examiner of "{subject}". Create a {complexity} level **Descriptive Question Paper**.

        Structure:
        - Section A: 5 conceptual questions
        - Section B: 4 analytical or coding-based questions
        - Section C: 2 long-form case study questions
        - Provide complete answers for each.

        Format:
        <blue>Q1. Explain JVM architecture.</blue>
        <black>Answer: The Java Virtual Machine (JVM) consists of ...</black>
        """

    model = genai.GenerativeModel("gemini-2.5-flash")
    response = model.generate_content(prompt)
    return response.text.strip() if response.text else "⚠️ No response generated."
