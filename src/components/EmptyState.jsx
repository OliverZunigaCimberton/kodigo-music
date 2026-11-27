import { Link } from 'react-router-dom'
import Icon from './Icon'

function EmptyState({ icon = 'music', title, text, linkTo, linkText }) {
  return (
    <div className="empty-state">
      <span className="empty-state__icon">
        <Icon name={icon} size={32} />
      </span>
      <h3>{title}</h3>
      <p>{text}</p>
      {linkTo && (
        <Link to={linkTo} className="button button--primary">
          {linkText}
        </Link>
      )}
    </div>
  )
}

export default EmptyState
