function StudentForm({
  form,
  editingId,
  profileImageUrl,
  profileImage,
  isRemovingImage,
  onChange,
  onImageChange,
  onRemoveImage,
  onSubmit,
  onCancel,
}) {
  return (
    <form className="student-form" onSubmit={onSubmit}>
      <h2>{editingId ? 'Edit student' : 'Add student'}</h2>
      <label>
        Name
        <input
          required
          minLength={2}
          value={form.name}
          onChange={(event) => onChange('name', event.target.value)}
        />
      </label>
      <label>
        Course
        <input
          required
          value={form.course}
          onChange={(event) => onChange('course', event.target.value)}
        />
      </label>
      <label>
        Year
        <select
          value={form.year}
          onChange={(event) => onChange('year', event.target.value)}
        >
          {[1, 2, 3, 4].map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </label>
      <label>
        Profile image
        <input
          type="file"
          accept=".jpg,.jpeg,.png,.webp"
          onChange={(event) => onImageChange(event.target.files?.[0] || null)}
        />
      </label>
      {profileImage && (
        <p>
          Selected: {profileImage.name}{' '}
          <button type="button" onClick={() => onImageChange(null)}>
            Clear
          </button>
        </p>
      )}
      {profileImageUrl && (
        <div className="current-image">
          <img src={profileImageUrl} alt="Current student profile" />
          <button
            type="button"
            onClick={onRemoveImage}
            disabled={isRemovingImage}
          >
            {isRemovingImage ? 'Removing…' : 'Remove image'}
          </button>
        </div>
      )}
      <button type="submit">{editingId ? 'Save changes' : 'Add student'}</button>
      {editingId && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  )
}

export default StudentForm
