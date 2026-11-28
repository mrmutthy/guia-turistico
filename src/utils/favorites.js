export const FAVORITES_KEY = 'explora-paris:favorites'

export function readFavorites(validIds) {
  try {
    const saved = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]')
    return Array.isArray(saved)
      ? [...new Set(saved.filter((id) => validIds.includes(id)))]
      : []
  } catch {
    return []
  }
}

export function saveFavorites(favorites) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
    return true
  } catch {
    return false
  }
}
