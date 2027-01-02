import IMG1 from './logo.jpeg'
import './navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <img src={IMG1} alt="Dwello" className="logo" />

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#service">Service</a>
        <a href="#agents">Agents</a>
        <a href="mailto:hello@dwello.com">Contact</a>
      </div>

      <div className="nav-actions">
        <span>⌕</span>
        <span>♙</span>
        <button>Sign up</button>
      </div>
    </nav>
  )
}

export default Navbar
