import { COVERS } from '../data/songs'
import Icon from './Icon'

function SongCover({ cover, size = 'md' }) {
  const [colorA, colorB] = COVERS[cover] ?? Object.values(COVERS)[0]

  return (
    <div
      className={`song-cover song-cover--${size}`}
      style={{ background: `linear-gradient(135deg, ${colorA}, ${colorB})` }}
    >
      <Icon name="music" size={size === 'lg' ? 40 : 18} />
    </div>
  )
}

export default SongCover
