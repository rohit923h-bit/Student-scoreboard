import { useState } from 'react';

function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState('');
  const [score, setScore] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = 'Student name is required.';
    if (score === '' || isNaN(Number(score))) errs.score = 'Enter a valid score.';
    else if (Number(score) < 0 || Number(score) > 100) errs.score = 'Score must be 0–100.';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    onAddStudent(name.trim(), Number(score));
    setName('');
    setScore('');
    setErrors({});
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2500);
  };

  return (
    <div className="form-container">
      <div className="form-header">
        <h2 className="section-title">Add New Student</h2>
        <p className="form-subtitle">Fill in the details below</p>
      </div>

      {submitted && (
        <div className="success-banner">
          <span>🎉 Student added successfully!</span>
        </div>
      )}

      <form id="add-student-form" className="add-student-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="student-name" className="form-label">
            Student Name
          </label>
          <input
            id="student-name"
            type="text"
            placeholder="e.g. Arjun Kumar"
            value={name}
            onChange={(e) => { setName(e.target.value); setErrors(prev => ({ ...prev, name: '' })); }}
            className={`form-input ${errors.name ? 'input-error' : ''}`}
          />
          {errors.name && <span className="error-msg">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="student-score" className="form-label">
            Score <span className="label-hint">(0–100)</span>
          </label>
          <input
            id="student-score"
            type="number"
            placeholder="e.g. 78"
            min="0"
            max="100"
            value={score}
            onChange={(e) => { setScore(e.target.value); setErrors(prev => ({ ...prev, score: '' })); }}
            className={`form-input ${errors.score ? 'input-error' : ''}`}
          />
          {errors.score && <span className="error-msg">{errors.score}</span>}
          {score !== '' && !errors.score && (
            <span className={`score-preview ${Number(score) >= 40 ? 'preview-pass' : 'preview-fail'}`}>
              {Number(score) >= 40 ? '✅ Will Pass' : '❌ Will Fail'}
            </span>
          )}
        </div>

        <button id="submit-student-btn" type="submit" className="submit-btn">
          <span>+ Add Student</span>
        </button>
      </form>

      <div className="form-info-box">
        <p>📌 <strong>Pass criteria:</strong> Score ≥ 40</p>
        <p>📊 <strong>Max score:</strong> 100</p>
      </div>
    </div>
  );
}

export default AddStudentForm;
