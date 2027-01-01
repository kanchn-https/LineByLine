import { NavLink, Link } from 'react-router-dom'
import { UserRound } from 'lucide-react'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/login', label: 'Log in' },
]

export default function Navbar() {
  return (
    <header className="site-header">
      <nav className="page-container navbar" aria-label="Main navigation">
        <Link className="wordmark" to="/">LineByLine<span>.</span></Link>
        <div className="nav-links">
          {links.map(({ to, label, end }) => (
            <NavLink key={to} to={to} end={end} className="nav-link">
              {label}
            </NavLink>
          ))}
        </div>
        <Link className="profile-link" to="/login" aria-label="Account and login">
          <UserRound size={20} aria-hidden="true" />
        </Link>
      </nav>
    </header>
  )
}
