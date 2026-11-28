import AttractionCard from './AttractionCard.jsx'
import Icon from './Icon.jsx'
import photoCredits from '../data/photo-credits.json'

export default function GuidePage({
  attractions,
  categories,
  filteredAttractions,
  search,
  setSearch,
  category,
  setCategory,
  onlyFavorites,
  setOnlyFavorites,
  favorites,
  storageWarning,
  toggleFavorite,
  clearFilters,
}) {
  return (
    <>
      <a className="skip-link" href="#atracoes">
        Pular para as atrações
      </a>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Explora Paris, início">
          <span className="brand-mark">
            <Icon name="compass" />
          </span>
          explora
          <span className="brand-city">
            paris<span className="brand-dot">.</span>
          </span>
        </a>
        <nav className="header-nav" aria-label="Navegação principal">
          <a className="nav-discover" href="#atracoes">
            Descobrir
          </a>
          <a href="#como-explorar">Como explorar</a>
        </nav>
        <a
          className="header-saved"
          href="#atracoes"
          onClick={() => setOnlyFavorites(true)}
        >
          <Icon name="heart" />
          <span>Seus salvos</span>
          <span className="saved-count">{favorites.length}</span>
        </a>
      </header>

      <main id="inicio" className="page-shell">
        <section className="intro" aria-labelledby="page-title">
          <img
            className="hero-photo"
            src="/images/paris-hero.webp"
            alt="Torre Eiffel e o rio Sena ao entardecer"
            width="1400"
            height="931"
            fetchPriority="high"
          />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="hero-eyebrow">
              <span className="france-flag" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>{' '}
              BONJOUR, PARIS
            </p>
            <h1 id="page-title">
              Paris, à sua
              <br />
              <em>maneira.</em>
            </h1>
            <p className="intro-description">
              Entre monumentos, jardins e ruas cheias de histórias, encontre os
              lugares que combinam com você.
            </p>
            <a className="primary-button hero-button" href="#atracoes">
              <Icon name="compass" />
              Quero explorar
            </a>
            <span className="hero-footnote">
              Um guia em português. Mil possibilidades.
            </span>
          </div>
          <div className="hero-location">
            <Icon name="pin" />
            <span>
              Um entardecer às margens do Sena<small>PARIS, FRANÇA</small>
            </span>
          </div>
        </section>

        <div className="discovery-strip" aria-label="Sobre o guia">
          <p>
            <Icon name="pin" />
            <strong>{attractions.length} lugares</strong>
            <span>para se apaixonar</span>
          </p>
          <p>
            <Icon name="compass" />
            <strong>{categories.length - 1} categorias</strong>
            <span>para ir além do óbvio</span>
          </p>
          <p>
            <Icon name="heart" />
            <strong>Seu próprio roteiro</strong>
            <span>começa nos favoritos</span>
          </p>
        </div>

        <section
          id="atracoes"
          className="explore-section"
          aria-labelledby="explore-title"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">PEQUENAS DESCOBERTAS, GRANDES MEMÓRIAS</p>
              <h2 id="explore-title">Explore a cidade</h2>
              <p className="section-description">
                Dos cartões-postais aos seus novos lugares favoritos.
              </p>
            </div>
            <button
              className={`favorites-filter ${onlyFavorites ? 'active' : ''}`}
              type="button"
              aria-pressed={onlyFavorites}
              onClick={() => setOnlyFavorites((current) => !current)}
            >
              <Icon name="heart" />
              Meus favoritos <span>({favorites.length})</span>
            </button>
          </div>

          <div className="filters">
            <div className="search-field">
              <label htmlFor="search">O que você quer conhecer?</label>
              <div className="input-with-icon">
                <Icon name="search" />
                <input
                  id="search"
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Um lugar, um bairro, uma descoberta…"
                />
              </div>
            </div>
            <div className="category-field">
              <label htmlFor="category">Categoria</label>
              <select
                id="category"
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item === 'Todas' ? 'Todas as categorias' : item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {storageWarning && (
            <p className="storage-warning" role="status">
              Seu navegador não permitiu salvar os favoritos. Eles ficarão
              disponíveis apenas nesta sessão.
            </p>
          )}
          <div className="results-heading">
            <p role="status">
              {filteredAttractions.length}{' '}
              {filteredAttractions.length === 1
                ? 'lugar encontrado'
                : 'lugares encontrados'}
              {onlyFavorites ? ' nos favoritos' : ''}
            </p>
            {(search || category !== 'Todas' || onlyFavorites) && (
              <button
                className="text-button"
                type="button"
                onClick={clearFilters}
              >
                Limpar filtros
              </button>
            )}
            <span className="results-note">Paris está te esperando.</span>
          </div>

          {filteredAttractions.length ? (
            <div className="attractions-grid">
              {filteredAttractions.map((attraction) => (
                <AttractionCard
                  key={attraction.id}
                  attraction={attraction}
                  isFavorite={favorites.includes(attraction.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <span className="empty-icon">
                <Icon name="compass" />
              </span>
              <h3>
                {onlyFavorites && favorites.length === 0
                  ? 'Seus próximos passeios ficam aqui'
                  : 'Nenhum lugar encontrado'}
              </h3>
              <p>
                {onlyFavorites && favorites.length === 0
                  ? 'Marque o coração nas atrações para salvar seus lugares favoritos.'
                  : 'Tente outro nome ou ajuste os filtros para continuar explorando.'}
              </p>
              <button
                type="button"
                className="primary-button"
                onClick={clearFilters}
              >
                Ver todas as atrações
              </button>
            </div>
          )}
        </section>

        <section
          id="como-explorar"
          className="guide-section"
          aria-labelledby="guide-title"
        >
          <div className="guide-intro">
            <p className="eyebrow">MENOS PLANEJAMENTO, MAIS DESCOBERTAS</p>
            <h2 id="guide-title">
              Seu próximo passeio
              <br />
              começa por aqui.
            </h2>
            <p>
              Deixe espaço para o inesperado.
              <br />O primeiro passo a gente facilita.
            </p>
          </div>
          <div className="guide-steps">
            <div>
              <span className="step-icon">
                <Icon name="search" />
              </span>
              <h3>Encontre seu lugar</h3>
              <p>
                Busque por uma atração ou explore as categorias no seu ritmo.
              </p>
            </div>
            <div>
              <span className="step-icon">
                <Icon name="heart" />
              </span>
              <h3>Guarde a inspiração</h3>
              <p>
                Toque no coração. Seus favoritos ficam salvos neste navegador.
              </p>
            </div>
            <div>
              <span className="step-icon">
                <Icon name="map" />
              </span>
              <h3>Vá viver a cidade</h3>
              <p>
                Abra os detalhes, confira a localização e comece seu passeio.
              </p>
            </div>
          </div>
        </section>

        <aside
          className="sponsor-placeholder"
          aria-label="Espaço para conteúdo patrocinado"
        >
          <span className="sponsor-icon">
            <Icon name="sparkle" />
          </span>
          <div>
            <span className="eyebrow">ESPAÇO PARA PARCEIROS</span>
            <p>Boas experiências merecem ser descobertas.</p>
            <span>
              Uma vitrine para futuros parceiros e experiências locais.
            </span>
          </div>
          <span className="sponsor-label">Conteúdo patrocinado</span>
        </aside>
      </main>

      <footer className="site-footer">
        <div className="footer-top">
          <a className="brand" href="#inicio">
            <span className="brand-mark">
              <Icon name="compass" />
            </span>
            explora
            <span className="brand-city">
              paris<span className="brand-dot">.</span>
            </span>
          </a>
          <p>Feito para descobrir, um lugar por vez.</p>
          <span className="footer-language">
            <Icon name="globe" />
            Em português, com alma parisiense.
          </span>
        </div>
        <div className="footer-bottom">
          <p>
            Projeto acadêmico · Consulte as fontes oficiais antes de visitar.
          </p>
          <details className="photo-credits">
            <summary>Créditos das fotografias</summary>
            <div>
              <p>
                Capa:{' '}
                <a
                  href="https://unsplash.com/photos/nnzkZNYWHaU"
                  target="_blank"
                  rel="noreferrer"
                >
                  Chris Karidis / Unsplash
                </a>
                , sob a{' '}
                <a
                  href="https://unsplash.com/license"
                  target="_blank"
                  rel="noreferrer"
                >
                  licença Unsplash
                </a>
                .
              </p>
              {photoCredits.map((photo) => (
                <p key={photo.id}>
                  <a href={photo.source} target="_blank" rel="noreferrer">
                    {photo.title}
                  </a>{' '}
                  — {photo.author}.{' '}
                  {photo.licenseUrl ? (
                    <a href={photo.licenseUrl} target="_blank" rel="noreferrer">
                      {photo.license}
                    </a>
                  ) : (
                    photo.license
                  )}
                  .
                </p>
              ))}
              <p>
                Fotos dos cartões: Wikimedia Commons. Enquadramento ajustado na
                exibição; licenças individuais indicadas acima.
              </p>
            </div>
          </details>
        </div>
      </footer>
    </>
  )
}
