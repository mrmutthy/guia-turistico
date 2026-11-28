import { useState } from 'react'
import attractions from './data/attractions.json'
import GuidePage from './components/GuidePage.jsx'
import { filterAttractions } from './utils/attractions.js'
import { readFavorites, saveFavorites } from './utils/favorites.js'

const categories = [
  'Todas',
  ...new Set(attractions.map((attraction) => attraction.category)),
]
const validIds = attractions.map((attraction) => attraction.id)

export default function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Todas')
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const [favorites, setFavorites] = useState(() => readFavorites(validIds))
  const [storageWarning, setStorageWarning] = useState(false)
  const filteredAttractions = filterAttractions(attractions, {
    search,
    category,
    onlyFavorites,
    favorites,
  })

  function toggleFavorite(id) {
    const updated = favorites.includes(id)
      ? favorites.filter((favorite) => favorite !== id)
      : [...favorites, id]
    setFavorites(updated)
    setStorageWarning(!saveFavorites(updated))
  }

  function clearFilters() {
    setSearch('')
    setCategory('Todas')
    setOnlyFavorites(false)
  }

  return (
    <GuidePage
      attractions={attractions}
      categories={categories}
      filteredAttractions={filteredAttractions}
      search={search}
      setSearch={setSearch}
      category={category}
      setCategory={setCategory}
      onlyFavorites={onlyFavorites}
      setOnlyFavorites={setOnlyFavorites}
      favorites={favorites}
      storageWarning={storageWarning}
      toggleFavorite={toggleFavorite}
      clearFilters={clearFilters}
    />
  )
}
