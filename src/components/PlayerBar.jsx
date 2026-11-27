import SongCover from './SongCover'
import ProgressBar from './ProgressBar'
import Icon from './Icon'

function PlayerBar({
  song,
  isPlaying,
  isFavorite,
  onTogglePlay,
  onNext,
  onPrev,
  onSongEnd,
  onToggleFavorite,
}) {
  if (!song) return null

  return (
    <footer className="player" aria-label="Reproductor">
      <div className="player__song">
        <SongCover cover={song.cover} size="sm" />
        <div className="player__text">
          <p className="player__title">{song.title}</p>
          <p className="player__artist">{song.artist}</p>
        </div>
        <button
          type="button"
          className={`icon-button ${isFavorite ? 'icon-button--active' : ''}`}
          onClick={() => onToggleFavorite(song.id)}
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          aria-pressed={isFavorite}
        >
          <Icon name="heart" filled={isFavorite} size={18} />
        </button>
      </div>

      <div className="player__center">
        <div className="player__controls">
          <button type="button" className="icon-button" onClick={onPrev} aria-label="Canción anterior">
            <Icon name="prev" />
          </button>
          <button
            type="button"
            className="player__main-button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
          >
            <Icon name={isPlaying ? 'pause' : 'play'} size={22} />
          </button>
          <button type="button" className="icon-button" onClick={onNext} aria-label="Siguiente canción">
            <Icon name="next" />
          </button>
        </div>

        {/* Con key, la barra vuelve a 0:00 cada vez que cambia la canción */}
        <ProgressBar
          key={song.id}
          duration={song.duration}
          isPlaying={isPlaying}
          onEnd={onSongEnd}
        />
      </div>

      <p className="player__genre">
        <span className="tag">{song.genre}</span>
      </p>
    </footer>
  )
}

export default PlayerBar
