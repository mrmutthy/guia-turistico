import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import App from './App.jsx'
import { FAVORITES_KEY } from './utils/favorites.js'

describe('Guia turístico de Paris', () => {
  it('mostra as seis atrações e permite buscar sem acentos', async () => {
    const user = userEvent.setup()
    render(<App />)
    // Demonstração temporária do bloqueio do CI: existem seis atrações.
    expect(screen.getAllByRole('article')).toHaveLength(7)
    await user.type(screen.getByRole('searchbox'), 'luxemburgo')
    expect(screen.getAllByRole('article')).toHaveLength(1)
    expect(screen.getByRole('heading', { name: 'Jardim de Luxemburgo' })).toBeInTheDocument()
    await user.clear(screen.getByRole('searchbox'))
    await user.type(screen.getByRole('searchbox'), 'triomphe-inexistente')
    expect(screen.getByRole('heading', { name: 'Nenhum lugar encontrado' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Ver todas as atrações' }))
    expect(screen.getAllByRole('article')).toHaveLength(6)
  })

  it('combina categoria e busca e permite limpar os filtros', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.selectOptions(screen.getByLabelText('Categoria'), 'Museus')
    expect(screen.getAllByRole('article')).toHaveLength(2)
    await user.type(screen.getByRole('searchbox'), 'louvre')
    expect(screen.getAllByRole('article')).toHaveLength(1)
    expect(screen.getByRole('heading', { name: 'Museu do Louvre' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Limpar filtros' }))
    expect(screen.getAllByRole('article')).toHaveLength(6)
    expect(screen.getByRole('searchbox')).toHaveValue('')
  })

  it('salva favoritos, restaura após remontar e permite removê-los', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<App />)
    await user.click(screen.getByRole('button', { name: 'Adicionar Torre Eiffel aos favoritos' }))
    expect(JSON.parse(localStorage.getItem(FAVORITES_KEY))).toEqual(['torre-eiffel'])
    unmount()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /Meus favoritos/ }))
    expect(screen.getAllByRole('article')).toHaveLength(1)
    expect(screen.getByRole('button', { name: 'Remover Torre Eiffel dos favoritos' })).toHaveAttribute('aria-pressed', 'true')
    await user.click(screen.getByRole('button', { name: 'Remover Torre Eiffel dos favoritos' }))
    expect(screen.getByRole('heading', { name: 'Seus próximos passeios ficam aqui' })).toBeInTheDocument()
    expect(JSON.parse(localStorage.getItem(FAVORITES_KEY))).toEqual([])
  })

  it('abre detalhes com links de mapa e fonte de informações', async () => {
    const user = userEvent.setup()
    render(<App />)
    const card = screen.getByRole('article', { name: 'Torre Eiffel' })
    await user.click(within(card).getByText('Ver detalhes'))
    expect(card.querySelector('details')).toHaveAttribute('open')
    expect(within(card).getByRole('link', { name: /Abrir no mapa/ })).toHaveAttribute('href', expect.stringContaining('https://www.google.com/maps/search/?api=1&query='))
    expect(within(card).getByRole('link', { name: /Consultar informações/ })).toHaveAttribute('href', 'https://www.toureiffel.paris/')
  })

  it('mantém o guia utilizável quando o navegador bloqueia o armazenamento', async () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('Bloqueado') })
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: 'Adicionar Torre Eiffel aos favoritos' }))
    expect(screen.getByText(/Seu navegador não permitiu salvar/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /Meus favoritos/ }))
    expect(screen.getAllByRole('article')).toHaveLength(1)
  })
})
