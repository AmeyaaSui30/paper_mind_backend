import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Form.css';

const Form = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    subjectName: '',
    subjectCode: '',
    examType: '',
    duration: '',
    totalMarks: '',
    questionTypes: {
      mcq: false,
      shortAnswer: false,
      longAnswer: false,
      numerical: false,
      theoretical: false
    },
    questionDistribution: {
      mcq: { count: 0, marks: 0 },
      shortAnswer: { count: 0, marks: 0 },
      longAnswer: { count: 0, marks: 0 }
    },
    difficulty: 'medium',
    topics: '',
    instructions: '',
    additionalRequirements: ''
  });

  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      questionTypes: {
        ...prev.questionTypes,
        [name]: checked
      }
    }));
  };

  const handleDistributionChange = (type, field, value) => {
    setFormData(prev => ({
      ...prev,
      questionDistribution: {
        ...prev.questionDistribution,
        [type]: {
          ...prev.questionDistribution[type],
          [field]: parseInt(value) || 0
        }
      }
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.subjectName.trim()) {
      newErrors.subjectName = 'Subject name is required';
    }
    
    if (!formData.examType) {
      newErrors.examType = 'Please select exam type';
    }
    
    if (!formData.duration) {
      newErrors.duration = 'Duration is required';
    }
    
    if (!formData.totalMarks) {
      newErrors.totalMarks = 'Total marks is required';
    }
    
    const hasSelectedQuestionType = Object.values(formData.questionTypes).some(type => type);
    if (!hasSelectedQuestionType) {
      newErrors.questionTypes = 'Please select at least one question type';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Store form data in localStorage or state management
      localStorage.setItem('questionPaperConfig', JSON.stringify(formData));
      
      // Navigate to generate page
      navigate('/generate');
    }
  };

  const examTypes = [
    { value: 'midterm', label: 'Mid-term Examination' },
    { value: 'final', label: 'Final Examination' },
    { value: 'unit-test', label: 'Unit Test' },
    { value: 'assignment', label: 'Assignment' },
    { value: 'quiz', label: 'Quiz' },
    { value: 'practice', label: 'Practice Test' }
  ];

  const difficultyLevels = [
    { value: 'easy', label: 'Easy', description: 'Basic concepts and direct applications' },
    { value: 'medium', label: 'Medium', description: 'Moderate complexity with some analysis' },
    { value: 'hard', label: 'Hard', description: 'Complex problems requiring deep understanding' }
  ];

  return (
    <div className="form-container">
      <nav className="navbar">
        <Link to="/" className="nav-brand">Paper~Mind</Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/upload">Upload</Link></li>
          <li><Link to="/form" className="active">Form</Link></li>
          <li><Link to="/generate">Generate</Link></li>
        </ul>
      </nav>

      <div className="page-container">
        <div className="form-card card fade-in-up">
          <div className="card-header">
            <h1 className="card-title">Question Paper Configuration</h1>
            <p className="card-subtitle">
              Configure your exam details and question paper structure
            </p>
          </div>

          <form onSubmit={handleSubmit} className="config-form">
            {/* Basic Information */}
            <div className="form-section">
              <h3 className="section-title">Basic Information</h3>
              
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Subject Name *</label>
                  <input
                    type="text"
                    name="subjectName"
                    value={formData.subjectName}
                    onChange={handleInputChange}
                    className={`form-input ${errors.subjectName ? 'error' : ''}`}
                    placeholder="e.g., Operating Systems"
                  />
                  {errors.subjectName && <span className="error-message">{errors.subjectName}</span>}
                </div>
                
                <div className="form-group">
                  <label className="form-label">Subject Code</label>
                  <input
                    type="text"
                    name="subjectCode"
                    value={formData.subjectCode}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="e.g., CS301"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Exam Type *</label>
                  <select
                    name="examType"
                    value={formData.examType}
                    onChange={handleInputChange}
                    className={`form-select ${errors.examType ? 'error' : ''}`}
                  >
                    <option value="">Select exam type</option>
                    {examTypes.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                  {errors.examType && <span className="error-message">{errors.examType}</span>}
                </div>
                
                <div className="form-group">
                  <label className="form-label">Duration *</label>
                  <select
                    name="duration"
                    value={formData.duration}
                    onChange={handleInputChange}
                    className={`form-select ${errors.duration ? 'error' : ''}`}
                  >
                    <option value="">Select duration</option>
                    <option value="1">1 Hour</option>
                    <option value="1.5">1.5 Hours</option>
                    <option value="2">2 Hours</option>
                    <option value="3">3 Hours</option>
                    <option value="4">4 Hours</option>
                  </select>
                  {errors.duration && <span className="error-message">{errors.duration}</span>}
                </div>
                
                <div className="form-group">
                  <label className="form-label">Total Marks *</label>
                  <input
                    type="number"
                    name="totalMarks"
                    value={formData.totalMarks}
                    onChange={handleInputChange}
                    className={`form-input ${errors.totalMarks ? 'error' : ''}`}
                    placeholder="e.g., 100"
                    min="1"
                  />
                  {errors.totalMarks && <span className="error-message">{errors.totalMarks}</span>}
                </div>
              </div>
            </div>

            {/* Question Types */}
            <div className="form-section">
              <h3 className="section-title">Question Types *</h3>
              {errors.questionTypes && <span className="error-message section-error">{errors.questionTypes}</span>}
              
              <div className="question-types-grid">
                <label className="checkbox-card">
                  <input
                    type="checkbox"
                    name="mcq"
                    checked={formData.questionTypes.mcq}
                    onChange={handleCheckboxChange}
                  />
                  <div className="checkbox-content">
                    <div className="checkbox-icon">🐘</div>
                    <div className="checkbox-text">
                      <h4>Multiple Choice Questions</h4>
                      <p>Objective type questions with options</p>
                    </div>
                  </div>
                </label>

                <label className="checkbox-card">
                  <input
                    type="checkbox"
                    name="shortAnswer"
                    checked={formData.questionTypes.shortAnswer}
                    onChange={handleCheckboxChange}
                  />
                  <div className="checkbox-content">
                    <div className="checkbox-icon">🐘</div>
                    <div className="checkbox-text">
                      <h4>Short Answer Questions</h4>
                      <p>Brief descriptive answers</p>
                    </div>
                  </div>
                </label>

                <label className="checkbox-card">
                  <input
                    type="checkbox"
                    name="longAnswer"
                    checked={formData.questionTypes.longAnswer}
                    onChange={handleCheckboxChange}
                  />
                  <div className="checkbox-content">
                    <div className="checkbox-icon">🐘</div>
                    <div className="checkbox-text">
                      <h4>Long Answer Questions</h4>
                      <p>Detailed explanatory answers</p>
                    </div>
                  </div>
                </label>

                <label className="checkbox-card">
                  <input
                    type="checkbox"
                    name="numerical"
                    checked={formData.questionTypes.numerical}
                    onChange={handleCheckboxChange}
                  />
                  <div className="checkbox-content">
                    <div className="checkbox-icon">🐘</div>
                    <div className="checkbox-text">
                      <h4>Numerical Problems</h4>
                      <p>Mathematical calculations and solutions</p>
                    </div>
                  </div>
                </label>

                <label className="checkbox-card">
                  <input
                    type="checkbox"
                    name="theoretical"
                    checked={formData.questionTypes.theoretical}
                    onChange={handleCheckboxChange}
                  />
                  <div className="checkbox-content">
                    <div className="checkbox-icon">🐘</div>
                    <div className="checkbox-text">
                      <h4>Theoretical Questions</h4>
                      <p>Conceptual and theory-based questions</p>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Question Distribution */}
            <div className="form-section">
              <h3 className="section-title">Question Distribution</h3>
              
              <div className="distribution-grid">
                {formData.questionTypes.mcq && (
                  <div className="distribution-item">
                    <h4>Multiple Choice Questions</h4>
                    <div className="distribution-inputs">
                      <div className="input-group">
                        <label>Count</label>
                        <input
                          type="number"
                          min="0"
                          value={formData.questionDistribution.mcq.count}
                          onChange={(e) => handleDistributionChange('mcq', 'count', e.target.value)}
                          className="form-input small"
                        />
                      </div>
                      <div className="input-group">
                        <label>Marks each</label>
                        <input
                          type="number"
                          min="0"
                          value={formData.questionDistribution.mcq.marks}
                          onChange={(e) => handleDistributionChange('mcq', 'marks', e.target.value)}
                          className="form-input small"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {formData.questionTypes.shortAnswer && (
                  <div className="distribution-item">
                    <h4>Short Answer Questions</h4>
                    <div className="distribution-inputs">
                      <div className="input-group">
                        <label>Count</label>
                        <input
                          type="number"
                          min="0"
                          value={formData.questionDistribution.shortAnswer.count}
                          onChange={(e) => handleDistributionChange('shortAnswer', 'count', e.target.value)}
                          className="form-input small"
                        />
                      </div>
                      <div className="input-group">
                        <label>Marks each</label>
                        <input
                          type="number"
                          min="0"
                          value={formData.questionDistribution.shortAnswer.marks}
                          onChange={(e) => handleDistributionChange('shortAnswer', 'marks', e.target.value)}
                          className="form-input small"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {formData.questionTypes.longAnswer && (
                  <div className="distribution-item">
                    <h4>Long Answer Questions</h4>
                    <div className="distribution-inputs">
                      <div className="input-group">
                        <label>Count</label>
                        <input
                          type="number"
                          min="0"
                          value={formData.questionDistribution.longAnswer.count}
                          onChange={(e) => handleDistributionChange('longAnswer', 'count', e.target.value)}
                          className="form-input small"
                        />
                      </div>
                      <div className="input-group">
                        <label>Marks each</label>
                        <input
                          type="number"
                          min="0"
                          value={formData.questionDistribution.longAnswer.marks}
                          onChange={(e) => handleDistributionChange('longAnswer', 'marks', e.target.value)}
                          className="form-input small"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Difficulty Level */}
            <div className="form-section">
              <h3 className="section-title">Difficulty Level</h3>
              
              <div className="difficulty-options">
                {difficultyLevels.map(level => (
                  <label key={level.value} className="radio-card">
                    <input
                      type="radio"
                      name="difficulty"
                      value={level.value}
                      checked={formData.difficulty === level.value}
                      onChange={handleInputChange}
                    />
                    <div className="radio-content">
                      <h4>{level.label}</h4>
                      <p>{level.description}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Additional Configuration */}
            <div className="form-section">
              <h3 className="section-title">Additional Configuration</h3>
              
              <div className="form-group">
                <label className="form-label">Important Topics/Units</label>
                <textarea
                  name="topics"
                  value={formData.topics}
                  onChange={handleInputChange}
                  className="form-input form-textarea"
                  placeholder="Enter specific topics, chapters, or units to focus on (optional)"
                  rows="3"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Special Instructions</label>
                <textarea
                  name="instructions"
                  value={formData.instructions}
                  onChange={handleInputChange}
                  className="form-input form-textarea"
                  placeholder="Any special instructions for the question paper (optional)"
                  rows="3"
                />
              </div>
              
              <div className="form-group">
                <label className="form-label">Additional Requirements</label>
                <textarea
                  name="additionalRequirements"
                  value={formData.additionalRequirements}
                  onChange={handleInputChange}
                  className="form-input form-textarea"
                  placeholder="Any other specific requirements or preferences (optional)"
                  rows="3"
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                Generate Question Paper
                <svg className="btn-icon" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd"/>
                </svg>
              </button>
              
              <Link to="/upload" className="btn btn-secondary">
                Back to Upload
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Form;