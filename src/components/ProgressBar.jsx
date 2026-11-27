import { useEffect, useState } from 'react'
import { formatDuration } from '../utils/format'

// No hay audio real: simulamos la reproducción sumando un segundo mientras suena
function ProgressBar({ duration, isPlaying, onEnd }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!isPlaying) return

    const timer = setInterval(() => {
      setProgress((currentProgress) => currentProgress + 1)
    }, 1000)

    // Se limpia al pausar o al cambiar de canción
    return () => clearInterval(timer)
  }, [isPlaying])

  useEffect(() => {
    if (progress >= duration) onEnd()
  }, [progress, duration, onEnd])

  return (
    <div className="progress">
      <span className="progress__time">{formatDuration(Math.min(progress, duration))}</span>
      <input
        type="range"
        className="progress__range"
        min="0"
        max={duration}
        value={Math.min(progress, duration)}
        onChange={(event) => setProgress(Number(event.target.value))}
        style={{ '--progress': `${(Math.min(progress, duration) / duration) * 100}%` }}
        aria-label="Progreso de la canción"
      />
      <span className="progress__time">{formatDuration(duration)}</span>
    </div>
  )
}

export default ProgressBar
