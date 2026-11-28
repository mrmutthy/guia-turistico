import { useState } from 'react'
import attractions from './data/attractions.json'
import AttractionCard from './components/AttractionCard.jsx'
import { filterAttractions } from './utils/attractions.js'
import { readFavorites, saveFavorites } from './utils/favorites.js'

const categories = ['Todas', ...new Set(attractions.map((attraction) => attraction.category))]
const validIds = attractions.map((attraction) => attraction.id)

export default function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('Todas')
  const [onlyFavorites, setOnlyFavorites] = useState(false)
  const [favorites, setFavorites] = useState(() => readFavorites(validIds))
  const [storageWarning, setStorageWarning] = useState(false)

  const filteredAttractions = filterAttractions(attractions, {
    search, category, onlyFavorites, favorites,
  })

  function toggleFavorite(id) {
    const updated = favorites.includes(id)
      ? favorites.filter((favorite) => favorite !== id)
      : [...favorites, id]
    setFavorites(updated)
    // Se o navegador bloquear o armazenamento, os favoritos seguem na memória.
    setStorageWarning(!saveFavorites(updated))
  }

  function clearFilters() {
    setSearch('')
    setCategory('Todas')
    setOnlyFavorites(false)
  }

  return (
    <>
      <a className="skip-link" href="#atracoes">Pular para as atrações</a>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Explora Paris, início">explora<span>paris</span><span className="brand-dot" aria-hidden="true">.</span></a>
        <span className="header-location">Paris, França</span>
      </header>

      <main id="inicio" className="page-shell">
        <section className="intro" aria-labelledby="page-title">
          <p className="eyebrow">SEU PRÓXIMO PASSEIO COMEÇA AQUI</p>
          <h1 id="page-title">Um pouco de Paris.<br /><span>Do seu jeito.</span></h1>
          <p className="intro-description">Descubra lugares para conhecer, encontre seu próximo passeio e guarde os favoritos para depois.</p>
          <p className="intro-meta">{attractions.length} lugares para explorar <span aria-hidden="true">·</span> Um guia simples, em português</p>
        </section>

        <section id="atracoes" className="explore-section" aria-labelledby="explore-title">
          <div className="section-heading">
            <h2 id="explore-title">Explore a cidade</h2>
            <button className={`favorites-filter ${onlyFavorites ? 'active' : ''}`} type="button" aria-pressed={onlyFavorites} onClick={() => setOnlyFavorites((current) => !current)}>
              <span aria-hidden="true">♡ </span>Meus favoritos ({favorites.length})
            </button>
          </div>

          <div className="filters">
            <div className="search-field">
              <label htmlFor="search">O que você quer conhecer?</label>
              <input id="search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Busque por nome ou bairro" />
            </div>
            <div className="category-field">
              <label htmlFor="category">Categoria</label>
              <select id="category" value={category} onChange={(event) => setCategory(event.target.value)}>
                {categories.map((item) => <option key={item} value={item}>{item === 'Todas' ? 'Todas as categorias' : item}</option>)}
              </select>
            </div>
          </div>

          {storageWarning && <p className="storage-warning" role="status">Seu navegador não permitiu salvar os favoritos. Eles ficarão disponíveis apenas nesta sessão.</p>}
          <div className="results-heading">
            <p role="status">{filteredAttractions.length} {filteredAttractions.length === 1 ? 'lugar encontrado' : 'lugares encontrados'}{onlyFavorites ? ' nos favoritos' : ''}</p>
            {(search || category !== 'Todas' || onlyFavorites) && <button className="text-button" type="button" onClick={clearFilters}>Limpar filtros</button>}
          </div>

          {filteredAttractions.length ? (
            <div className="attractions-grid">
              {filteredAttractions.map((attraction) => <AttractionCard key={attraction.id} attraction={attraction} isFavorite={favorites.includes(attraction.id)} onToggleFavorite={toggleFavorite} />)}
            </div>
          ) : (
            <div className="empty-state">
              <h3>{onlyFavorites && favorites.length === 0 ? 'Seus próximos passeios ficam aqui' : 'Nenhum lugar encontrado'}</h3>
              <p>{onlyFavorites && favorites.length === 0 ? 'Marque o coração nas atrações para salvar seus lugares favoritos.' : 'Tente outro nome ou ajuste os filtros para continuar explorando.'}</p>
              <button type="button" className="primary-button" onClick={clearFilters}>Ver todas as atrações</button>
            </div>
          )}
        </section>

        <aside className="sponsor-placeholder" aria-label="Espaço para conteúdo patrocinado">
          <span className="eyebrow">ESPAÇO PARA PARCEIROS</span>
          <p>Experiências locais podem ganhar destaque por aqui.</p>
          <span>Área demonstrativa para futuros conteúdos patrocinados.</span>
        </aside>
      </main>

      <footer className="site-footer">
        <p><strong>explora paris.</strong> Feito para descobrir, um lugar por vez.</p>
        <p>Projeto acadêmico · Conteúdo de exemplo. Consulte as fontes oficiais antes de visitar.</p>
      </footer>
    </>
  )
}
