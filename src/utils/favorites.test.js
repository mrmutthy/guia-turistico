import { describe, expect, it, vi } from 'vitest'
import { FAVORITES_KEY, readFavorites } from './favorites.js'

describe('Leitura dos favoritos', () => {
  it('descarta ids desconhecidos e duplicados', () => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(['torre-eiffel', 'removido', 'torre-eiffel', null]))
    expect(readFavorites(['torre-eiffel'])).toEqual(['torre-eiffel'])
  })

  it('recupera de JSON inválido e formatos inesperados', () => {
    localStorage.setItem(FAVORITES_KEY, '{quebrado')
    expect(readFavorites(['torre-eiffel'])).toEqual([])
    localStorage.setItem(FAVORITES_KEY, '{}')
    expect(readFavorites(['torre-eiffel'])).toEqual([])
  })

  it('funciona mesmo quando a leitura do armazenamento falha', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('Bloqueado') })
    expect(readFavorites(['torre-eiffel'])).toEqual([])
  })
})
