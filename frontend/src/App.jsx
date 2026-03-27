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

  useEffect(() => { fetchUsers() }, [])

  async function fetchUsers() {
    try {
      setLoading(true)
      setError(null)
      const res = await userService.getAll()
      setUsers(res.data.data)
    } catch {
      setError("Impossible de contacter le serveur.")
    } finally {
      setLoading(false)
    }
  }

  async function handleCreate(formData) {
    const res = await userService.create(formData)
    setUsers(prev => [...prev, res.data.data])
    setSuccessMessage("Utilisateur créé !")
    setTimeout(() => setSuccessMessage(null), 2000)
  }

  async function handleDelete(id) {
    if (!window.confirm("Supprimer cet utilisateur ?")) return
    await userService.remove(id)
    setUsers(prev => prev.filter(u => u._id !== id))
  }

  return (
    <div>
      <Navbar count={users.length} />
      {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <UserForm onSubmit={handleCreate} />
      <UserList users={users} loading={loading} error={error} onDelete={handleDelete} />
    </div>
  )
}

export default App
