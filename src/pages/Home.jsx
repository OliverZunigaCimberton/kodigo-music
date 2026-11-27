import { Link } from 'react-router-dom'
import SongCard from '../components/SongCard'
import EmptyState from '../components/EmptyState'
import Icon from '../components/Icon'
import { GENRES } from '../data/songs'
import { getGreeting, totalMinutes } from '../utils/format'

function Home({ songs, favorites, currentSongId, isPlaying, onPlay, onToggleFavorite }) {
  // Copiamos antes de invertir para no modificar el estado original
  const recentSongs = [...songs].reverse().slice(0, 6)
  const favoriteSongs = songs.filter((song) => favorites.includes(song.id))

  const renderCard = (song) => (
    <SongCard
      key={song.id}
      song={song}
      isFavorite={favorites.includes(song.id)}
      isCurrent={song.id === currentSongId}
      isPlaying={isPlaying}
      onPlay={onPlay}
      onToggleFavorite={onToggleFavorite}
    />
  )

  return (
    <div className="page">
      <section className="hero">
        <div className="hero__content">
          <p className="hero__eyebrow">{getGreeting()} 👋</p>
          <h1 className="hero__title">Tu música, a tu ritmo.</h1>
          <p className="hero__text">
            Explora tu biblioteca, guarda tus canciones favoritas y agrega nuevos temas a tu
            colección.
          </p>
          <div className="hero__actions">
            {songs.length > 0 && (
              <button type="button" className="button button--primary" onClick={() => onPlay(songs[0].id)}>
                <Icon name="play" size={18} /> Reproducir
              </button>
            )}
            <Link to="/agregar" className="button button--ghost">
              <Icon name="plus" size={18} /> Agregar canción
            </Link>
          </div>
        </div>

        <dl className="hero__stats">
          <div>
            <dt>Canciones</dt>
            <dd>{songs.length}</dd>
          </div>
          <div>
            <dt>Favoritas</dt>
            <dd>{favoriteSongs.length}</dd>
          </div>
          <div>
            <dt>Minutos</dt>
            <dd>{totalMinutes(songs)}</dd>
          </div>
        </dl>
      </section>

      <section className="section">
        <div className="section__header">
          <h2>Agregadas recientemente</h2>
          <Link to="/biblioteca" className="section__link">
            Ver todo
          </Link>
        </div>
        {recentSongs.length === 0 ? (
          <EmptyState
            title="Tu biblioteca está vacía"
            text="Agrega tu primera canción para empezar a escuchar."
            linkTo="/agregar"
            linkText="Agregar canción"
          />
        ) : (
          <div className="card-grid">{recentSongs.map(renderCard)}</div>
        )}
      </section>

      {favoriteSongs.length > 0 && (
        <section className="section">
          <div className="section__header">
            <h2>Tus favoritas</h2>
            <Link to="/favoritos" className="section__link">
              Ver todo
            </Link>
          </div>
          <div className="card-grid">{favoriteSongs.slice(0, 6).map(renderCard)}</div>
        </section>
      )}

      <section className="section">
        <div className="section__header">
          <h2>Explora por género</h2>
        </div>
        <div className="genre-grid">
          {GENRES.map((genre) => (
            <Link key={genre} to={`/biblioteca?genero=${encodeURIComponent(genre)}`} className="genre-tile">
              {genre}
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
