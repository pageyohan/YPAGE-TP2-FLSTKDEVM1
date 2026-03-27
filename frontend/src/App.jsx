import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import UserForm from './components/UserForm'
import UserList from './components/UserList'
import userService from './services/userService'
import './App.css'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [successMessage, setSuccessMessage] = useState(null)

  useEffect(() => {
    fetchUsers()
  }, [])

  async function fetchUsers() {
    try {
      setLoading(true)
      setError(null)
      const res = await userService.getAll()
      setUsers(res.data.data)
    } catch (err) {
      setError("Impossible de contacter le serveur.")
    } finally {
      setLoading(false)
    }
  }

  async function handleCreate(formData) {
    const res = await userService.create(formData)
    setUsers(prev => [...prev, res.data.data])
    showSuccess("Utilisateur créé !")
  }

  async function handleDelete(id) {
    if (!window.confirm("Supprimer cet utilisateur ?")) return
    await userService.remove(id)
    setUsers(prev => prev.filter(u => u._id !== id))
  }

  function showSuccess(msg) {
    setSuccessMessage(msg)
    setTimeout(() => setSuccessMessage(null), 2000)
  }

  return (
    <div className="app">
      <Navbar count={users.length} />
      <div className="app-content">
        {successMessage && <div className="success-message">{successMessage}</div>}
        {error && <div className="error-banner">{error}</div>}
        <UserForm onSubmit={handleCreate} />
        <UserList users={users} loading={loading} error={error} onDelete={handleDelete} />
      </div>
    </div>
  )
}

export default App
