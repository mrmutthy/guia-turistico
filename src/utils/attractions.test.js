import { describe, expect, it } from 'vitest'
import attractions from '../data/attractions.json'
import { filterAttractions, normalizeText } from './attractions.js'

describe('Busca e filtros', () => {
  it('normaliza acentos, maiúsculas e espaços nas pontas', () => {
    expect(normalizeText('  Élysées  ')).toBe('elysees')
  })

  it('encontra atrações por bairro sem exigir acentos', () => {
    const result = filterAttractions(attractions, {
      search: 'champs-elysees', category: 'Todas', onlyFavorites: false, favorites: [],
    })
    expect(result.map((item) => item.id)).toEqual(['arco-triunfo'])
  })

  it('aplica favoritos junto com a categoria', () => {
    const result = filterAttractions(attractions, {
      search: '', category: 'Museus', onlyFavorites: true, favorites: ['museu-louvre', 'torre-eiffel'],
    })
    expect(result.map((item) => item.id)).toEqual(['museu-louvre'])
  })
})
