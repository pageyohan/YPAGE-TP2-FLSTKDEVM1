import './UserCard.css'

function UserCard({ user, onDelete }) {
  const date = new Date(user.createdAt).toLocaleDateString('fr-FR')

  return (
    <div className="user-card">
      <div className="user-card-header">
        <h3 className="user-name">{user.name}</h3>
        <span className={`user-role user-role--${user.role}`}>{user.role}</span>
      </div>
      <p className="user-email">{user.email}</p>
      <p className="user-date">Inscrit le {date}</p>
      <button className="btn-delete" onClick={() => onDelete(user._id)}>
        Supprimer
      </button>
    </div>
  )
}

export default UserCard
