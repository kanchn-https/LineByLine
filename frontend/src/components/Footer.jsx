import { Link } from 'react-router-dom'
import { Github, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container footer-inner">
        <div className="footer-brand">
          <Link className="wordmark" to="/">LineByLine<span>.</span></Link>
          <p>© {new Date().getFullYear()} LineByLine</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link to="/about">About</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/login">Log in</Link>
        </nav>
        <div className="social-links">
          <a className="social-link" href="https://github.com/kanchn-https/LineByLine" aria-label="LineByLine GitHub repository" target="_blank" rel="noreferrer">
            <Github size={19} aria-hidden="true" />
          </a>
          <a className="social-link" href="https://www.linkedin.com/" aria-label="LinkedIn (placeholder link)" target="_blank" rel="noreferrer">
            <Linkedin size={19} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
