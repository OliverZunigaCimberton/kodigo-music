// Formato m:ss, por ejemplo 3:45
export const DURATION_PATTERN = /^\d{1,2}:[0-5]\d$/

// 214 -> "3:34"
export const formatDuration = (totalSeconds) => {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = Math.floor(totalSeconds % 60)
  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

// "3:34" -> 214
export const parseDuration = (text) => {
  const [minutes, seconds] = text.split(':').map(Number)
  return minutes * 60 + seconds
}

export const totalMinutes = (songs) => {
  const seconds = songs.reduce((total, song) => total + song.duration, 0)
  return Math.round(seconds / 60)
}

export const getGreeting = () => {
  const hour = new Date().getHours()
  if (hour < 12) return 'Buenos días'
  if (hour < 19) return 'Buenas tardes'
  return 'Buenas noches'
}

// Para comparar textos sin que importen mayúsculas ni tildes
export const normalizeText = (text) =>
  text
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
