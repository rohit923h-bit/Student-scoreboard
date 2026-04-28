import { useState } from 'react';
import Header from './components/Header';
import StudentTable from './components/StudentTable';
import AddStudentForm from './components/AddStudentForm';
import './App.css';

const initialStudents = [
  { id: 1, name: 'Aarav Sharma', score: 85 },
  { id: 2, name: 'Priya Mehta', score: 34 },
  { id: 3, name: 'Rohan Verma', score: 72 },
  { id: 4, name: 'Sneha Patel', score: 38 },
  { id: 5, name: 'Karan Singh', score: 91 },
  { id: 6, name: 'Ananya Gupta', score: 55 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);

  const handleScoreUpdate = (id, newScore) => {
    setStudents(prev =>
      prev.map(s => (s.id === id ? { ...s, score: Number(newScore) } : s))
    );
  };

  const handleAddStudent = (name, score) => {
    const newStudent = {
      id: Date.now(),
      name,
      score: Number(score),
    };
    setStudents(prev => [...prev, newStudent]);
  };

  const passCount = students.filter(s => s.score >= 40).length;
  const failCount = students.filter(s => s.score < 40).length;
  const avgScore =
    students.length > 0
      ? Math.round(students.reduce((sum, s) => sum + s.score, 0) / students.length)
      : 0;

  return (
    <div className="app-wrapper">
      <Header />
      <main className="main-content">
        <div className="stats-bar">
          <div className="stat-card total">
            <span className="stat-value">{students.length}</span>
            <span className="stat-label">Total Students</span>
          </div>
          <div className="stat-card pass">
            <span className="stat-value">{passCount}</span>
            <span className="stat-label">Passed</span>
          </div>
          <div className="stat-card fail">
            <span className="stat-value">{failCount}</span>
            <span className="stat-label">Failed</span>
          </div>
          <div className="stat-card avg">
            <span className="stat-value">{avgScore}</span>
            <span className="stat-label">Avg Score</span>
          </div>
        </div>

        <div className="content-grid">
          <section className="table-section">
            <StudentTable students={students} onScoreUpdate={handleScoreUpdate} />
          </section>
          <aside className="form-section">
            <AddStudentForm onAddStudent={handleAddStudent} />
          </aside>
        </div>
      </main>
    </div>
  );
}

export default App;
