import { useState } from 'react';

function StudentRow({ index, student, onScoreUpdate }) {
  const [inputScore, setInputScore] = useState(student.score);
  const isPassing = student.score >= 40;

  const handleUpdate = () => {
    const val = Number(inputScore);
    if (isNaN(val) || val < 0 || val > 100) return;
    onScoreUpdate(student.id, val);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleUpdate();
  };

  const scorePercent = Math.min(Math.max(student.score, 0), 100);

  return (
    <tr className={`student-row ${isPassing ? 'pass-row' : 'fail-row'}`}>
      <td className="index-cell">{index}</td>
      <td className="name-cell">
        <div className="student-avatar">{student.name.charAt(0).toUpperCase()}</div>
        <span className="student-name">{student.name}</span>
      </td>
      <td className="score-cell">
        <div className="score-display">
          <span className="score-number">{student.score}</span>
          <div className="score-bar-bg">
            <div
              className={`score-bar-fill ${isPassing ? 'bar-pass' : 'bar-fail'}`}
              style={{ width: `${scorePercent}%` }}
            />
          </div>
        </div>
      </td>
      <td className="update-cell">
        <div className="update-group">
          <input
            id={`score-input-${student.id}`}
            type="number"
            min="0"
            max="100"
            value={inputScore}
            onChange={(e) => setInputScore(e.target.value)}
            onKeyDown={handleKeyDown}
            className="score-input"
            aria-label={`Update score for ${student.name}`}
          />
          <button
            id={`update-btn-${student.id}`}
            onClick={handleUpdate}
            className="update-btn"
            title="Update score"
          >
            ✓
          </button>
        </div>
      </td>
      <td className="status-cell">
        <span className={`status-badge ${isPassing ? 'badge-pass' : 'badge-fail'}`}>
          {isPassing ? '✅ Pass' : '❌ Fail'}
        </span>
      </td>
    </tr>
  );
}

export default StudentRow;
