import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <nav className="navbar">
        <Link to="/" className="nav-brand">Paper~Mind</Link>
        <ul className="nav-links">
          <li><Link to="/" className="active">Home</Link></li>
          <li><Link to="/upload">Upload</Link></li>
          <li><Link to="/form">Form</Link></li>
          <li><Link to="/generate">Generate</Link></li>
          <li><Link to="/placement">placement</Link></li>
        </ul>
      </nav>

      <div className="hero-section">
        <div className="hero-content fade-in-up">
          <div className="hero-icon">
            <div className="icon-wrapper">
              <svg viewBox="0 0 24 24" fill="currentColor" className="hero-svg">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
          </div>
          
          <h1 className="hero-title">
            AI-Powered Question Paper Generator
          </h1>
          
          <p className="hero-subtitle">
            Analyze previous year papers and generate intelligent question papers 
            using advanced AI algorithms. Perfect for educators and institutions.
          </p>
          
          <div className="hero-features">
            <div className="feature-item">
              <div className="feature-icon">📊</div>
              <span>Pattern Analysis</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">🤖</div>
              <span>AI Generation</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">📄</div>
              <span>Multiple Formats</span>
            </div>
            <div className="feature-item">
              <div className="feature-icon">⚡</div>
              <span>Instant Results</span>
            </div>
          </div>
          
          <div className="hero-actions">
            <Link to="/auth" className="btn btn-primary hero-btn custom-btn">
              Get Started
              <svg className="btn-icon" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"/>
              </svg>
            </Link>
            <Link to="/form" className="btn btn-secondary hero-btn">
              Learn More
            </Link>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="floating-card card-1">
            <div className="card-content">
              <h3>Upload Papers</h3>
              <p>Previous year question papers</p>
            </div>
          </div>
          <div className="floating-card card-2">
            <div className="card-content">
              <h3>AI Analysis</h3>
              <p>Pattern recognition & learning</p>
            </div>
          </div>
          <div className="floating-card card-3">
            <div className="card-content">
              <h3>Generate</h3>
              <p>New intelligent questions</p>
            </div>
          </div>
        </div>
      </div>

      <div className="workflow-section">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="workflow-steps">
            <div className="workflow-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Upload Previous Papers</h3>
                <p>Upload your previous year question papers in PDF, DOC, or TXT format</p>
              </div>
            </div>
            <div className="workflow-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Fill Subject Details</h3>
                <p>Provide subject information, exam pattern, and specific requirements</p>
              </div>
            </div>
            <div className="workflow-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>AI Analysis & Generation</h3>
                <p>Our AI analyzes patterns and generates intelligent question papers</p>
              </div>
            </div>
            <div className="workflow-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Download & Customize</h3>
                <p>Review, customize, and download your generated question paper</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;