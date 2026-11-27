import { Link } from 'react-router-dom'
import Icon from '../components/Icon'

function NotFound() {
  return (
    <div className="page not-found">
      <p className="not-found__code">404</p>
      <h1>Esta canción no está en el repertorio</h1>
      <p>La página que buscas no existe o fue movida.</p>
      <Link to="/" className="button button--primary">
        <Icon name="home" size={18} /> Volver al inicio
      </Link>
    </div>
  )
}

export default NotFound
