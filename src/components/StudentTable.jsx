import StudentRow from './StudentRow';

function StudentTable({ students, onScoreUpdate }) {
  return (
    <div className="table-container">
      <div className="table-header-row">
        <h2 className="section-title">Student Records</h2>
        <span className="student-count">{students.length} students</span>
      </div>
      <div className="table-scroll">
        <table className="student-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Student Name</th>
              <th>Current Score</th>
              <th>Update Score</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-state">
                  No students yet. Add one using the form →
                </td>
              </tr>
            ) : (
              students.map((student, index) => (
                <StudentRow
                  key={student.id}
                  index={index + 1}
                  student={student}
                  onScoreUpdate={onScoreUpdate}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentTable;
