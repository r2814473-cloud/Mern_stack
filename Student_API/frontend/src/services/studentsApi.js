const API_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:4000/api/students'

async function request(url, options) {
  let response
  try {
    response = await fetch(url, options)
  } catch {
    throw new Error(
      `Could not connect to the API at ${API_URL}. Check that the backend is running.`,
    )
  }

  const result = await response.json()
  if (!response.ok) {
    throw new Error(result.message || `Request failed (${response.status})`)
  }
  return result
}

export async function getStudents() {
  const result = await request(API_URL)
  if (!Array.isArray(result.data)) {
    throw new Error('The API returned an unexpected student list.')
  }
  return result.data
}

export function saveStudent({ id, form, profileImage }) {
  const body = new FormData()
  body.append('name', form.name.trim())
  body.append('course', form.course.trim())
  body.append('year', form.year)
  if (profileImage) body.append('profile_image', profileImage)

  return request(id ? `${API_URL}/${id}` : API_URL, {
    method: id ? 'PUT' : 'POST',
    body,
  })
}

export function removeStudent(id) {
  return request(`${API_URL}/${id}`, { method: 'DELETE' })
}
