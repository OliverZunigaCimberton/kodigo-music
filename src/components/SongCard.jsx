import SongCover from './SongCover'
import Icon from './Icon'

function SongCard({ song, isFavorite, isCurrent, isPlaying, onPlay, onToggleFavorite }) {
  const showPause = isCurrent && isPlaying

  return (
    <article className={`song-card ${isCurrent ? 'song-card--current' : ''}`}>
      <div className="song-card__cover">
        <SongCover cover={song.cover} size="lg" />
        <button
          type="button"
          className="song-card__play"
          onClick={() => onPlay(song.id)}
          aria-label={showPause ? `Pausar ${song.title}` : `Reproducir ${song.title}`}
        >
          <Icon name={showPause ? 'pause' : 'play'} size={22} />
        </button>
      </div>

      <div className="song-card__info">
        <div>
          <h3 className="song-card__title">{song.title}</h3>
          <p className="song-card__artist">{song.artist}</p>
        </div>
        <button
          type="button"
          className={`icon-button ${isFavorite ? 'icon-button--active' : ''}`}
          onClick={() => onToggleFavorite(song.id)}
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          aria-pressed={isFavorite}
        >
          <Icon name="heart" filled={isFavorite} />
        </button>
      </div>
    </article>
  )
}

export default SongCard
