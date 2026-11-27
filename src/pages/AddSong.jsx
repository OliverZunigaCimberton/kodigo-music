import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm, useWatch } from 'react-hook-form'
import PageHeader from '../components/PageHeader'
import FormField from '../components/FormField'
import SongCover from '../components/SongCover'
import Icon from '../components/Icon'
import { COVERS, GENRES } from '../data/songs'
import { DURATION_PATTERN, normalizeText, parseDuration } from '../utils/format'

const DEFAULT_VALUES = {
  title: '',
  artist: '',
  album: '',
  genre: '',
  duration: '',
  cover: 'violeta',
}

// "required" deja pasar un campo con solo espacios; esta regla lo evita
const notBlank = (value) => value.trim() !== '' || 'Este campo no puede estar vacío'

function AddSong({ songs, onAddSong }) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({ defaultValues: DEFAULT_VALUES, mode: 'onTouched' })

  const [lastAddedTitle, setLastAddedTitle] = useState('')

  // Valores en vivo para la vista previa
  const preview = useWatch({ control })

  // handleSubmit solo llama a esta función si todas las validaciones pasan
  const createSong = (data) => {
    const newSong = {
      id: crypto.randomUUID(),
      title: data.title.trim(),
      artist: data.artist.trim(),
      album: data.album.trim(),
      genre: data.genre,
      duration: parseDuration(data.duration),
      cover: data.cover,
    }
    onAddSong(newSong)
    setLastAddedTitle(newSong.title)
    reset()
  }

  // No permite repetir la misma canción del mismo artista
  const isNotDuplicate = (title, formValues) => {
    const exists = songs.some(
      (song) =>
        normalizeText(song.title) === normalizeText(title) &&
        normalizeText(song.artist) === normalizeText(formValues.artist),
    )
    return !exists || 'Esta canción de este artista ya está en tu biblioteca'
  }

  return (
    <div className="page">
      <PageHeader
        eyebrow="Nueva canción"
        title="Agregar a tu biblioteca"
        description="Completa todos los campos. No se permiten campos vacíos."
      />

      {lastAddedTitle && (
        <div className="alert" role="status">
          <Icon name="check" size={20} />
          <p>
            <strong>“{lastAddedTitle}”</strong> se agregó a tu biblioteca.
          </p>
          <Link to="/biblioteca" className="alert__link">
            Ver biblioteca
          </Link>
        </div>
      )}

      <div className="form-layout">
        <form className="form" onSubmit={handleSubmit(createSong)} noValidate>
          <FormField label="Título de la canción" htmlFor="title" error={errors.title}>
            <input
              id="title"
              type="text"
              placeholder="Ej. Luna de Neón"
              {...register('title', {
                required: 'El título es obligatorio',
                maxLength: { value: 60, message: 'Máximo 60 caracteres' },
                validate: { notBlank, isNotDuplicate },
              })}
            />
          </FormField>

          <FormField label="Artista" htmlFor="artist" error={errors.artist}>
            <input
              id="artist"
              type="text"
              placeholder="Ej. Los Satélites"
              {...register('artist', {
                required: 'El artista es obligatorio',
                maxLength: { value: 40, message: 'Máximo 40 caracteres' },
                validate: { notBlank },
                // Si cambia el artista, se revalida el título por la regla de duplicados
                deps: ['title'],
              })}
            />
          </FormField>

          <FormField label="Álbum" htmlFor="album" error={errors.album}>
            <input
              id="album"
              type="text"
              placeholder="Ej. Órbita Nocturna"
              {...register('album', {
                required: 'El álbum es obligatorio',
                maxLength: { value: 60, message: 'Máximo 60 caracteres' },
                validate: { notBlank },
              })}
            />
          </FormField>

          <div className="form__row">
            <FormField label="Género" htmlFor="genre" error={errors.genre}>
              <select id="genre" {...register('genre', { required: 'Selecciona un género' })}>
                <option value="">Selecciona…</option>
                {GENRES.map((genre) => (
                  <option key={genre} value={genre}>
                    {genre}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField
              label="Duración"
              htmlFor="duration"
              error={errors.duration}
              hint="Formato minutos:segundos"
            >
              <input
                id="duration"
                type="text"
                inputMode="numeric"
                placeholder="3:45"
                {...register('duration', {
                  required: 'La duración es obligatoria',
                  pattern: { value: DURATION_PATTERN, message: 'Usa el formato m:ss (ej. 3:45)' },
                  validate: {
                    notZero: (value) => parseDuration(value) > 0 || 'La duración debe ser mayor a 0:00',
                    maxDuration: (value) => parseDuration(value) <= 1200 || 'Máximo 20 minutos',
                  },
                })}
              />
            </FormField>
          </div>

          <fieldset className="field">
            <legend className="field__label">Color de portada</legend>
            <div className="cover-picker">
              {Object.keys(COVERS).map((coverName) => (
                <label key={coverName} className="cover-picker__option">
                  <input
                    type="radio"
                    value={coverName}
                    {...register('cover', { required: 'Elige un color de portada' })}
                  />
                  <SongCover cover={coverName} size="sm" />
                  <span className="sr-only">{coverName}</span>
                </label>
              ))}
            </div>
            {errors.cover && <p className="field__error">{errors.cover.message}</p>}
          </fieldset>

          <div className="form__actions">
            <button type="button" className="button button--ghost" onClick={() => reset()}>
              Limpiar
            </button>
            <button type="submit" className="button button--primary">
              <Icon name="plus" size={18} /> Agregar canción
            </button>
          </div>
        </form>

        <aside className="preview" aria-label="Vista previa">
          <p className="preview__label">Vista previa</p>
          <div className="preview__card">
            <SongCover cover={preview.cover} size="lg" />
            <h3>{preview.title?.trim() || 'Título de la canción'}</h3>
            <p>{preview.artist?.trim() || 'Artista'}</p>
            <div className="preview__meta">
              <span className="tag">{preview.genre || 'Género'}</span>
              <span>{preview.album?.trim() || 'Álbum'}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default AddSong
