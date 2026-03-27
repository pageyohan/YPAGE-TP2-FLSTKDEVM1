import { useState } from 'react'
import './UserForm.css'

const emptyForm = { name: '', email: '', role: 'user' }

function UserForm({ onSubmit }) {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.name || !form.email) {
      setError("Le nom et l'email sont obligatoires.")
      return
    }
    setError(null)
    setIsSubmitting(true)
    try {
      await onSubmit(form)
      setForm(emptyForm)
    } catch (err) {
      const msg = err.response?.data?.message || "Une erreur est survenue."
      setError(msg)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <h2 className="form-title">Ajouter un utilisateur</h2>
      {error && <p className="form-error">{error}</p>}
      <div className="form-row">
        <input
          className="form-input"
          type="text"
          name="name"
          placeholder="Nom"
          value={form.name}
          onChange={handleChange}
        />
        <input
          className="form-input"
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <select
          className="form-input"
          name="role"
          value={form.role}
          onChange={handleChange}
        >
          <option value="user">user</option>
          <option value="admin">admin</option>
        </select>
        <button className="btn-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Envoi...' : 'Ajouter'}
        </button>
      </div>
    </form>
  )
}

export default UserForm
