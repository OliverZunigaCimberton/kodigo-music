import SongCover from './SongCover'
import Icon from './Icon'
import { formatDuration } from '../utils/format'

// onRemove es opcional: en Favoritos no se manda y el botón de eliminar no aparece
function SongRow({
  song,
  position,
  isFavorite,
  isCurrent,
  isPlaying,
  onPlay,
  onToggleFavorite,
  onRemove,
}) {
  const showPause = isCurrent && isPlaying

  return (
    <li className={`song-row ${isCurrent ? 'song-row--current' : ''}`}>
      <button
        type="button"
        className="song-row__play"
        onClick={() => onPlay(song.id)}
        aria-label={showPause ? `Pausar ${song.title}` : `Reproducir ${song.title}`}
      >
        <span className="song-row__position">{position}</span>
        <Icon name={showPause ? 'pause' : 'play'} size={16} />
      </button>

      <div className="song-row__main">
        <SongCover cover={song.cover} size="sm" />
        <div className="song-row__text">
          <p className="song-row__title">{song.title}</p>
          <p className="song-row__artist">{song.artist}</p>
        </div>
      </div>

      <p className="song-row__album">{song.album}</p>
      <p className="song-row__genre">
        <span className="tag">{song.genre}</span>
      </p>

      <div className="song-row__actions">
        <button
          type="button"
          className={`icon-button ${isFavorite ? 'icon-button--active' : ''}`}
          onClick={() => onToggleFavorite(song.id)}
          aria-label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          aria-pressed={isFavorite}
        >
          <Icon name="heart" filled={isFavorite} size={18} />
        </button>
        <span className="song-row__duration">{formatDuration(song.duration)}</span>
        {onRemove && (
          <button
            type="button"
            className="icon-button icon-button--danger"
            onClick={() => onRemove(song.id)}
            aria-label={`Eliminar ${song.title}`}
          >
            <Icon name="trash" size={18} />
          </button>
        )}
      </div>
    </li>
  )
}

export default SongRow
