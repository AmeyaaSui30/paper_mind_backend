import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Loader2, Download, CheckCircle, FileText } from 'lucide-react';
import "./Generate.css";

const Generate = () => {
  const [paper, setPaper] = useState(null);
  const [examDetails, setExamDetails] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Load exam details from localStorage on component mount
    const storedDetails = JSON.parse(localStorage.getItem("examDetails"));
    if (storedDetails) {
      setExamDetails(storedDetails);
    }
  }, []);

  const handleGenerate = () => {
    if (!examDetails) {
      alert("Please fill out the form first to generate a paper.");
      return;
    }

    setIsGenerating(true);
    setPaper(null);
    setProgress(0);

    // Simulate generation progress
    const interval = setInterval(() => {
      setProgress(prevProgress => {
        if (prevProgress >= 100) {
          clearInterval(interval);
          setIsGenerating(false);
          setPaper(
            `Predicted Question Paper for ${examDetails.subject}:\n\n` +
            `1. Explain deadlock in OS.\n` +
            `2. What is paging?\n` +
            `3. Discuss process scheduling algorithms.\n` +
            `4. What is the difference between a thread and a process?\n` +
            `5. Describe the various states of a process.\n` +
            `6. Explain the concept of virtual memory.`
          );
          return 100;
        }
        return prevProgress + 10;
      });
    }, 300);
  };

  const handleDownload = () => {
    if (paper) {
      const blob = new Blob([paper], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `question-paper-${examDetails.subject}.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div>
      <nav className="navbar">
        <Link to="/" className="nav-brand">Paper~Mind</Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/upload">Upload</Link></li>
          <li><Link to="/form">Form</Link></li>
          <li><Link to="/generate" className="active">Generate</Link></li>
        </ul>
      </nav>

      <div className="page-container">
        <div className="card fade-in-up">
          <div className="card-header">
            <FileText className="icon" size={24} />
            <h2>Generate Question Paper</h2>
          </div>
          <p className="description">
            Generate a predictive question paper based on the course materials you've uploaded.
          </p>

          {!examDetails && (
            <div className="alert-box">
              <p>⚠️ No exam details found. Please go to the <Link to="/form">Form page</Link> to enter details before generating.</p>
            </div>
          )}

          <button 
            onClick={handleGenerate} 
            disabled={isGenerating || !examDetails}
            className={`generate-btn ${isGenerating ? 'generating' : ''}`}
          >
            {isGenerating ? <Loader2 className="spinner" /> : null}
            {isGenerating ? "Generating..." : "Generate Paper"}
          </button>

          {isGenerating && (
            <div className="progress-container">
              <div className="progress-bar-bg">
                <div 
                  className="progress-bar-fill" 
                  style={{ width: `${progress}%` }} 
                />
              </div>
              <p className="progress-text">Analyzing documents and generating questions...</p>
            </div>
          )}

          {paper && (
            <div className="paper-container fade-in">
              <div className="paper-header">
                <h3>Generation Complete!</h3>
                <CheckCircle size={20} color="#10B981" />
              </div>
              <pre className="paper-output">{paper}</pre>
              <button onClick={handleDownload} className="download-btn">
                <Download size={16} />
                Download Paper
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Generate;