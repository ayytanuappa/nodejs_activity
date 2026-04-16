import { useState } from 'react'
import './App.css'

const defaultStudent = {
  name: 'Amina Khan',
  age: 21,
  major: 'Computer Science',
  email: 'amina.khan@example.com',
  campus: 'Downtown Campus',
  about: 'A proactive learner who loves building web apps, sharing knowledge, and exploring new technologies.',
  photo: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80'
}

function App() {
  const [student, setStudent] = useState(defaultStudent)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState(student)

  const handleEdit = () => {
    setFormData(student)
    setIsEditing(true)
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'age' ? Number(value) : value
    }))
  }

  const handleSave = (event) => {
    event.preventDefault()
    setStudent(formData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
  }

  return (
    <div className="app-shell">
      <div className="profile-card">
        <div className="profile-header">
          <img className="profile-photo" src={student.photo} alt={`${student.name} profile`} />
          <div>
            <h1>{student.name}</h1>
            <p className="subtitle">{student.major} · {student.campus}</p>
            <p className="subtitle">Age {student.age} · {student.email}</p>
          </div>
        </div>

        <section className="profile-details">
          <h2>About</h2>
          <p>{student.about}</p>
        </section>

        <div className="profile-actions">
          <button className="primary-button" onClick={handleEdit}>Edit</button>
        </div>

        {isEditing && (
          <form className="edit-form" onSubmit={handleSave}>
            <h2>Edit Student Profile</h2>
            <label>
              Name
              <input name="name" value={formData.name} onChange={handleChange} />
            </label>
            <label>
              Age
              <input name="age" type="number" min="15" value={formData.age} onChange={handleChange} />
            </label>
            <label>
              Major
              <input name="major" value={formData.major} onChange={handleChange} />
            </label>
            <label>
              Email
              <input name="email" type="email" value={formData.email} onChange={handleChange} />
            </label>
            <label>
              Campus
              <input name="campus" value={formData.campus} onChange={handleChange} />
            </label>
            <label>
              About
              <textarea name="about" value={formData.about} onChange={handleChange} rows="4" />
            </label>
            <div className="form-actions">
              <button type="submit" className="primary-button">Save</button>
              <button type="button" className="secondary-button" onClick={handleCancel}>Cancel</button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default App
