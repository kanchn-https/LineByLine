import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function Card({ title, description, image, action }) {
  return (
    <article className="feature-card">
      {image && <img className="card-image" src={image.src} alt={image.alt ?? ''} />}
      <h3>{title}</h3>
      <p>{description}</p>
      {action && (
        <Link className="card-action" to={action.to}>
          {action.label}<ArrowRight size={15} aria-hidden="true" />
        </Link>
      )}
    </article>
  )
}
