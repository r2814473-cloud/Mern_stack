import { useEffect, useState } from 'react'
import StudentForm from '../components/StudentForm'
import StudentList from '../components/StudentList'
import {
  add_student,
  delete_student,
  delete_student_image,
  get_students,
  update_student,
} from '../services/student_api'

const EMPTY_FORM = { name: '', course: '', year: '1' }

function StudentsPage() {
  const [students, setStudents] = useState([])
  const [form, setForm] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState('')
  const [profileImageUrl, setProfileImageUrl] = useState('')
  const [profileImage, setProfileImage] = useState(null)
  const [isRemovingImage, setIsRemovingImage] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadStudents() {
    try {
      const response = await get_students()
      setStudents(response.data.data)
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    let active = true
    async function loadInitialStudents() {
      try {
        const response = await get_students()
        if (active) setStudents(response.data.data)
      } catch (requestError) {
        if (active) {
          setError(requestError.response?.data?.message || requestError.message)
        }
      } finally {
        if (active) setIsLoading(false)
      }
    }

    void loadInitialStudents()
    return () => {
      active = false
    }
  }, [])

  function changeForm(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function editStudent(student) {
    setEditingId(student._id)
    setProfileImageUrl(student.profile_image || '')
    setProfileImage(null)
    setForm({
      name: student.name,
      course: student.course,
      year: String(student.year),
    })
  }

  function resetForm() {
    setEditingId('')
    setForm(EMPTY_FORM)
    setProfileImageUrl('')
    setProfileImage(null)
  }

  async function submitForm(event) {
    event.preventDefault()
    setError('')
    const student = new FormData()
    student.append('name', form.name.trim())
    student.append('course', form.course.trim())
    student.append('year', form.year)
    if (profileImage) student.append('profile_image', profileImage)

    try {
      if (editingId) {
        await update_student(editingId, student)
      } else {
        await add_student(student)
      }
      resetForm()
      await loadStudents()
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message)
    }
  }

  async function removeStudentImage() {
    if (!editingId || !window.confirm('Remove this profile image?')) return

    setError('')
    setIsRemovingImage(true)
    try {
      await delete_student_image(editingId)
      setProfileImageUrl('')
      setProfileImage(null)
      await loadStudents()
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message)
    } finally {
      setIsRemovingImage(false)
    }
  }

  async function removeStudent(student) {
    if (!window.confirm(`Delete ${student.name}?`)) return

    setError('')
    try {
      await delete_student(student._id)
      await loadStudents()
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message)
    }
  }

  return (
    <main className="app-shell">
      <h1>Student Directory</h1>
      <StudentForm
        form={form}
        editingId={editingId}
        profileImageUrl={profileImageUrl}
        profileImage={profileImage}
        isRemovingImage={isRemovingImage}
        onChange={changeForm}
        onImageChange={setProfileImage}
        onRemoveImage={removeStudentImage}
        onSubmit={submitForm}
        onCancel={resetForm}
      />
      {error && <p className="error" role="alert">{error}</p>}
      <div className="list-heading">
        <h2>Students</h2>
        <button type="button" onClick={() => void loadStudents()}>
          Refresh
        </button>
      </div>
      {isLoading ? (
        <p>Loading students…</p>
      ) : (
        <StudentList
          students={students}
          onEdit={editStudent}
          onDelete={removeStudent}
        />
      )}
    </main>
  )
}

export default StudentsPage
