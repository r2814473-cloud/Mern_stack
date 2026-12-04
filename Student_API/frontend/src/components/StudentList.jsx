function StudentList({ students, onEdit, onDelete }) {
  if (students.length === 0) return <p>No students found.</p>

  return (
    <ul className="student-list">
      {students.map((student) => (
        <li key={student._id}>
          {student.profile_image ? (
            <img className="student-image" src={student.profile_image} alt="" />
          ) : (
            <span className="student-image-placeholder">
              {student.name.slice(0, 1).toUpperCase()}
            </span>
          )}
          <span>
            <strong>{student.name}</strong> — {student.course}, Year {student.year}
          </span>
          <span className="student-actions">
            <button type="button" onClick={() => onEdit(student)}>
              Edit
            </button>
            <button type="button" onClick={() => onDelete(student)}>
              Delete
            </button>
          </span>
        </li>
      ))}
    </ul>
  )
}

export default StudentList
