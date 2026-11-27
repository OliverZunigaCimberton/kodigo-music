export const STORAGE_KEYS = {
  songs: 'kodigoMusic.canciones',
  favorites: 'kodigoMusic.favoritos',
}

export const loadFromStorage = (key, defaultValue) => {
  try {
    const savedData = localStorage.getItem(key)
    return savedData ? JSON.parse(savedData) : defaultValue
  } catch {
    // Datos dañados o localStorage bloqueado: usamos el valor por defecto
    return defaultValue
  }
}

export const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Si no se puede guardar, la app sigue funcionando igual
  }
}
