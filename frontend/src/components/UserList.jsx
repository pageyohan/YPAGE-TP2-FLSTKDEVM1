import UserCard from './UserCard'
import './UserList.css'

function UserList({ users, loading, error, onDelete }) {
  if (loading) return <p className="list-status">Chargement...</p>
  if (error) return <p className="list-status list-status--error">{error}</p>
  if (users.length === 0) return <p className="list-status">Aucun utilisateur.</p>

  return (
    <div className="user-grid">
      {users.map(user => (
        <UserCard key={user._id} user={user} onDelete={onDelete} />
      ))}
    </div>
  )
}

export default UserList
