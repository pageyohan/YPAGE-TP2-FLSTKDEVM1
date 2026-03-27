import './Navbar.css'

function Navbar({ count }) {
  return (
    <nav className="navbar">
      <span className="navbar-title">Gestion des utilisateurs</span>
      <span className="navbar-count">{count} utilisateur{count !== 1 ? 's' : ''}</span>
    </nav>
  )
}

export default Navbar
