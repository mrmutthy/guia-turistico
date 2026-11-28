// Ignora acentos para que "triunfo" e "museu" sejam fáceis de encontrar.
export function normalizeText(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
}

export function filterAttractions(attractions, { search, category, onlyFavorites, favorites }) {
  const query = normalizeText(search)

  return attractions.filter((attraction) => {
    const matchesSearch = normalizeText(
      `${attraction.name} ${attraction.neighborhood} ${attraction.description}`,
    ).includes(query)
    const matchesCategory = category === 'Todas' || attraction.category === category
    const matchesFavorite = !onlyFavorites || favorites.includes(attraction.id)
    return matchesSearch && matchesCategory && matchesFavorite
  })
}
