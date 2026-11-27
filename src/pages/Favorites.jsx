import PageHeader from '../components/PageHeader'
import SongRow from '../components/SongRow'
import EmptyState from '../components/EmptyState'

function Favorites({ songs, favorites, currentSongId, isPlaying, onPlay, onToggleFavorite }) {
  // Recorremos favorites para respetar el orden en que se fueron marcando
  const favoriteSongs = favorites
    .map((id) => songs.find((song) => song.id === id))
    .filter(Boolean)

  return (
    <div className="page">
      <PageHeader
        eyebrow="Playlist"
        title="Tus favoritas"
        description={`${favoriteSongs.length} ${favoriteSongs.length === 1 ? 'canción' : 'canciones'} que te encantan`}
      />

      {favoriteSongs.length === 0 ? (
        <EmptyState
          icon="heart"
          title="Aún no tienes favoritas"
          text="Toca el corazón de cualquier canción para guardarla aquí."
          linkTo="/biblioteca"
          linkText="Ir a la biblioteca"
        />
      ) : (
        <ol className="song-list">
          {favoriteSongs.map((song, index) => (
            <SongRow
              key={song.id}
              song={song}
              position={index + 1}
              isFavorite
              isCurrent={song.id === currentSongId}
              isPlaying={isPlaying}
              onPlay={onPlay}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </ol>
      )}
    </div>
  )
}

export default Favorites
