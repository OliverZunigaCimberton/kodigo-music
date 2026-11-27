import { Link, NavLink } from 'react-router-dom'
import Icon from './Icon'

// Los "to" deben coincidir con los path definidos en App.jsx
const LINKS = [
  { to: '/', label: 'Inicio', icon: 'home' },
  { to: '/biblioteca', label: 'Biblioteca', icon: 'library' },
  { to: '/favoritos', label: 'Favoritos', icon: 'heart' },
  { to: '/agregar', label: 'Agregar', icon: 'plus' },
]

function Brand() {
  return (
    <Link to="/" className="brand">
      <span className="brand__logo">
        <Icon name="music" size={20} />
      </span>
      <span>
        Kodigo <strong>Music</strong>
      </span>
    </Link>
  )
}

// En computadora es una barra lateral; en celular el logo va arriba y los enlaces abajo
function Navbar({ favoritesCount }) {
  return (
    <>
      <header className="topbar">
        <Brand />
      </header>

      <nav className="navbar" aria-label="Menú principal">
        <div className="navbar__brand">
          <Brand />
        </div>

        <ul className="navbar__links">
          {LINKS.map((link) => (
            <li key={link.to}>
              {/* NavLink agrega la clase "active" al enlace de la página actual */}
              <NavLink to={link.to} end className="navbar__link">
                <span className="navbar__icon">
                  <Icon name={link.icon} size={22} />
                  {link.to === '/favoritos' && favoritesCount > 0 && (
                    <span className="navbar__badge">{favoritesCount}</span>
                  )}
                </span>
                <span>{link.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        <p className="navbar__footer">Proyecto Front-End 2 · Kodigo</p>
      </nav>
    </>
  )
}

export default Navbar
