import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import SongRow from '../components/SongRow'
import EmptyState from '../components/EmptyState'
import Icon from '../components/Icon'
import { GENRES } from '../data/songs'
import { normalizeText } from '../utils/format'

function Library({ songs, favorites, currentSongId, isPlaying, onPlay, onToggleFavorite, onRemove }) {
  const [search, setSearch] = useState('')
  // El género va en la URL (?genero=Pop) para que los accesos de Inicio lleguen ya filtrados
  const [searchParams, setSearchParams] = useSearchParams()
  const selectedGenre = searchParams.get('genero') ?? 'Todos'

  const changeGenre = (genre) => {
    setSearchParams(genre === 'Todos' ? {} : { genero: genre })
  }

  const filteredSongs = songs.filter((song) => {
    const text = normalizeText(`${song.title} ${song.artist} ${song.album}`)
    const matchesSearch = text.includes(normalizeText(search))
    const matchesGenre = selectedGenre === 'Todos' || song.genre === selectedGenre
    return matchesSearch && matchesGenre
  })

  return (
    <div className="page">
      <PageHeader
        eyebrow="Tu colección"
        title="Biblioteca"
        description={`${songs.length} canciones guardadas`}
      />

      <div className="toolbar">
        <label className="search">
          <Icon name="search" size={18} />
          <input
            type="search"
            placeholder="Buscar por canción, artista o álbum"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <div className="chips" role="group" aria-label="Filtrar por género">
          {['Todos', ...GENRES].map((genre) => (
            <button
              key={genre}
              type="button"
              className={`chip ${selectedGenre === genre ? 'chip--active' : ''}`}
              onClick={() => changeGenre(genre)}
              aria-pressed={selectedGenre === genre}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {filteredSongs.length === 0 ? (
        <EmptyState
          icon="search"
          title="No encontramos canciones"
          text={
            songs.length === 0
              ? 'Tu biblioteca está vacía. ¡Agrega tu primera canción!'
              : 'Prueba con otra búsqueda u otro género.'
          }
          linkTo="/agregar"
          linkText="Agregar canción"
        />
      ) : (
        <div>
          <div className="song-list__head" aria-hidden="true">
            <span>#</span>
            <span>Título</span>
            <span>Álbum</span>
            <span>Género</span>
            <span className="song-list__head-time">
              <Icon name="clock" size={16} />
            </span>
          </div>
          <ol className="song-list">
            {filteredSongs.map((song, index) => (
              <SongRow
                key={song.id}
                song={song}
                position={index + 1}
                isFavorite={favorites.includes(song.id)}
                isCurrent={song.id === currentSongId}
                isPlaying={isPlaying}
                onPlay={onPlay}
                onToggleFavorite={onToggleFavorite}
                onRemove={onRemove}
              />
            ))}
          </ol>
        </div>
      )}
    </div>
  )
}

export default Library
