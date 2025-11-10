import React, { useState } from "react";
import "./placement.css";

export default function PlacementPage() {
  // --- Static Example Data ---
  const [marks, setMarks] = useState({ dsa: 85, os: 78, dbms: 90 });
  const [form, setForm] = useState({ dsa: 85, os: 78, dbms: 90 });
  const [streak, setStreak] = useState(7);
  const [message, setMessage] = useState("");
  const [showTest, setShowTest] = useState(false);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  const total = marks.dsa + marks.os + marks.dbms;
  const percent = Math.round((total / 300) * 100);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const saveMarks = (e) => {
    e.preventDefault();
    setMarks({
      dsa: Number(form.dsa),
      os: Number(form.os),
      dbms: Number(form.dbms),
    });
    setMessage("Static demo: Marks updated successfully ✅");
    setTimeout(() => setMessage(""), 2000);
  };

  // ---- DSA Test Questions (Static) ----
  const dsaQuestions = [
    {
      id: 1,
      question: "Which data structure uses LIFO principle?",
      options: ["Queue", "Stack", "Linked List", "Tree"],
      correct: "Stack",
    },
    {
      id: 2,
      question: "What is the time complexity of binary search?",
      options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"],
      correct: "O(log n)",
    },
    {
      id: 3,
      question: "Which traversal of BST gives sorted output?",
      options: ["Preorder", "Postorder", "Inorder", "Level order"],
      correct: "Inorder",
    },
  ];

  const handleAnswer = (qid, option) => {
    setAnswers((prev) => ({ ...prev, [qid]: option }));
  };

  const submitTest = () => {
    let score = 0;
    dsaQuestions.forEach((q) => {
      if (answers[q.id] === q.correct) score += 1;
    });
    const percent = Math.round((score / dsaQuestions.length) * 100);
    setResult({ score, total: dsaQuestions.length, percent });
  };

  return (
    <div className="pm-container">
      <header className="pm-header">
        <h1>Placement Practice & Profile Boost</h1>
        <p className="pm-sub">
          Track practice, streaks, marks & profile readiness — all in one page.
        </p>
      </header>

      {/* Top Summary Section */}
      <section className="pm-top">
        <div className="pm-card streak-card">
          <h3>Streak</h3>
          <div className="streak-pill">{streak} days</div>
          <small className="muted">
            Keep practicing daily to maintain your streak!
          </small>
        </div>

        <div className="pm-card progress-card">
          <h3>Profile Readiness</h3>
          <div className="progress-wrap">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${Math.min(percent, 100)}%` }}
              />
            </div>
            <div className="progress-meta">
              <strong>{percent}%</strong> overall
              <span className="muted"> (based on DSA, OS, DBMS marks)</span>
            </div>
          </div>
        </div>
      </section>

      {/* Practice + Marks Section */}
      <section className="pm-main">
        <div className="pm-card practice-card">
          <h3>Practice Quick Actions</h3>
          <div className="practice-grid">
            <div className="practice-item">
              <h4>DSA</h4>
              <p className="score">Score: {marks.dsa}</p>
              <button
                className="btn"
                onClick={() =>
                  setForm((s) => ({
                    ...s,
                    dsa: (Number(s.dsa) + 5).toString(),
                  }))
                }
              >
                +5 Practice
              </button>
              <button className="btn test" onClick={() => setShowTest(true)}>
                Take DSA Test
              </button>
            </div>

            <div className="practice-item">
              <h4>OS</h4>
              <p className="score">Score: {marks.os}</p>
              <button
                className="btn"
                onClick={() =>
                  setForm((s) => ({
                    ...s,
                    os: (Number(s.os) + 5).toString(),
                  }))
                }
              >
                +5 Practice
              </button>
            </div>

            <div className="practice-item">
              <h4>DBMS</h4>
              <p className="score">Score: {marks.dbms}</p>
              <button
                className="btn"
                onClick={() =>
                  setForm((s) => ({
                    ...s,
                    dbms: (Number(s.dbms) + 5).toString(),
                  }))
                }
              >
                +5 Practice
              </button>
            </div>
          </div>
          <small className="muted">
            These buttons simulate practice sessions (static demo).
          </small>
        </div>

        <form className="pm-card form-card" onSubmit={saveMarks}>
          <h3>Update Marks (static demo)</h3>

          <label>
            DSA
            <input
              name="dsa"
              value={form.dsa}
              onChange={handleChange}
              type="number"
              min="0"
              max="100"
            />
          </label>

          <label>
            OS
            <input
              name="os"
              value={form.os}
              onChange={handleChange}
              type="number"
              min="0"
              max="100"
            />
          </label>

          <label>
            DBMS
            <input
              name="dbms"
              value={form.dbms}
              onChange={handleChange}
              type="number"
              min="0"
              max="100"
            />
          </label>

          <div className="form-row">
            <button className="btn primary" type="submit">
              Save Marks
            </button>
            <button
              className="btn ghost"
              type="button"
              onClick={() => setForm(marks)}
            >
              Reset
            </button>
          </div>

          {message && <div className="message">{message}</div>}
        </form>
      </section>

      {/* Footer */}
      <footer className="pm-footer">
        <small>PaperMind © — Placement Practice Tracker (Static Demo)</small>
      </footer>

      {/* --- DSA Test Modal --- */}
      {showTest && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h2>📘 Static DSA Test</h2>
            {!result ? (
              <>
                {dsaQuestions.map((q) => (
                  <div key={q.id} className="question-block">
                    <p>
                      <strong>Q{q.id}.</strong> {q.question}
                    </p>
                    <div className="options">
                      {q.options.map((opt) => (
                        <label key={opt} className="option">
                          <input
                            type="radio"
                            name={`q${q.id}`}
                            value={opt}
                            checked={answers[q.id] === opt}
                            onChange={() => handleAnswer(q.id, opt)}
                          />
                          {opt}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
                <button className="btn primary full" onClick={submitTest}>
                  Submit Test
                </button>
                <button
                  className="btn ghost full"
                  onClick={() => setShowTest(false)}
                >
                  Cancel
                </button>
              </>
            ) : (
              <div className="result-block">
                <h3>🎯 Test Completed!</h3>
                <p>
                  Score: <strong>{result.score}</strong> / {result.total}
                </p>
                <p>
                  Percentage: <strong>{result.percent}%</strong>
                </p>
                <button
                  className="btn primary full"
                  onClick={() => {
                    setResult(null);
                    setAnswers({});
                    setShowTest(false);
                  }}
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
