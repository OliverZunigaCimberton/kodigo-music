import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import PlayerBar from './components/PlayerBar'
import ScrollToTop from './components/ScrollToTop'

import Home from './pages/Home'
import Library from './pages/Library'
import Favorites from './pages/Favorites'
import AddSong from './pages/AddSong'
import NotFound from './pages/NotFound'

import { INITIAL_SONGS } from './data/songs'
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from './utils/storage'

import './App.css'

function App() {
  // Si hay canciones guardadas las usamos; si no, arrancamos con las de ejemplo
  const [songs, setSongs] = useState(() => loadFromStorage(STORAGE_KEYS.songs, INITIAL_SONGS))
  const [favorites, setFavorites] = useState(() => loadFromStorage(STORAGE_KEYS.favorites, []))
  const [currentSongId, setCurrentSongId] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)

  // Mantenemos el localStorage sincronizado con el estado
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.songs, songs)
  }, [songs])

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.favorites, favorites)
  }, [favorites])

  const currentSong = songs.find((song) => song.id === currentSongId) ?? null

  const addSong = (newSong) => {
    setSongs([...songs, newSong])
  }

  const removeSong = (id) => {
    setSongs(songs.filter((song) => song.id !== id))
    setFavorites(favorites.filter((favoriteId) => favoriteId !== id))
    if (id === currentSongId) {
      setCurrentSongId(null)
      setIsPlaying(false)
    }
  }

  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((favoriteId) => favoriteId !== id))
    } else {
      setFavorites([...favorites, id])
    }
  }

  // Si se toca la canción que ya suena, solo pausamos o reanudamos
  const playSong = (id) => {
    if (id === currentSongId) {
      setIsPlaying(!isPlaying)
    } else {
      setCurrentSongId(id)
      setIsPlaying(true)
    }
  }

  // step = 1 (siguiente) o -1 (anterior); al llegar a un extremo da la vuelta
  const changeSong = (step) => {
    if (songs.length === 0) return
    const currentIndex = songs.findIndex((song) => song.id === currentSongId)
    const newIndex = (currentIndex + step + songs.length) % songs.length
    setCurrentSongId(songs[newIndex].id)
    setIsPlaying(true)
  }

  const handleSongEnd = () => {
    const currentIndex = songs.findIndex((song) => song.id === currentSongId)
    if (currentIndex === songs.length - 1) {
      setCurrentSongId(null)
      setIsPlaying(false)
    } else {
      changeSong(1)
    }
  }

  // Props que usan casi todas las páginas
  const songProps = {
    songs,
    favorites,
    currentSongId,
    isPlaying,
    onPlay: playSong,
    onToggleFavorite: toggleFavorite,
  }

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className={`app ${currentSong ? 'app--with-player' : ''}`}>
        <Navbar favoritesCount={favorites.length} />

        <main className="main">
          <Routes>
            <Route path="/" element={<Home {...songProps} />} />
            <Route path="/biblioteca" element={<Library {...songProps} onRemove={removeSong} />} />
            <Route path="/favoritos" element={<Favorites {...songProps} />} />
            <Route path="/agregar" element={<AddSong songs={songs} onAddSong={addSong} />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <PlayerBar
          song={currentSong}
          isPlaying={isPlaying}
          isFavorite={currentSong ? favorites.includes(currentSong.id) : false}
          onTogglePlay={() => setIsPlaying(!isPlaying)}
          onNext={() => changeSong(1)}
          onPrev={() => changeSong(-1)}
          onSongEnd={handleSongEnd}
          onToggleFavorite={toggleFavorite}
        />
      </div>
    </BrowserRouter>
  )
}

export default App
