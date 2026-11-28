import Icon from './Icon.jsx'

export default function AttractionCard({
  attraction,
  isFavorite,
  onToggleFavorite,
}) {
  const detailsId = `details-${attraction.id}`

  return (
    <article
      className="attraction-card"
      aria-labelledby={`title-${attraction.id}`}
    >
      <div className="card-image-wrap">
        <img
          className={`card-image image-${attraction.id}`}
          src={`/images/${attraction.id}.jpg`}
          alt={attraction.name}
          width="800"
          height="533"
          loading="lazy"
          decoding="async"
        />
        <div className="card-heading">
          <span className="category">{attraction.category}</span>
          <button
            className={`favorite-button ${isFavorite ? 'is-favorite' : ''}`}
            type="button"
            aria-label={`${isFavorite ? 'Remover' : 'Adicionar'} ${attraction.name} ${isFavorite ? 'dos' : 'aos'} favoritos`}
            aria-pressed={isFavorite}
            onClick={() => onToggleFavorite(attraction.id)}
          >
            <Icon name="heart" />
          </button>
        </div>
      </div>
      <div className="card-body">
        <h3 id={`title-${attraction.id}`}>{attraction.name}</h3>
        <p className="neighborhood">
          <Icon name="pin" />
          {attraction.neighborhood}
        </p>
        <p className="card-description">{attraction.description}</p>
        <details id={detailsId}>
          <summary>
            Ver detalhes
            <Icon name="plus" />
          </summary>
          <div className="details-content">
            <p>{attraction.details}</p>
            <p>
              <strong>Dica de passeio:</strong> {attraction.visitTip}
            </p>
            <p>
              <strong>Endereço:</strong> {attraction.address}
            </p>
            <div className="external-links">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(attraction.address)}`}
                target="_blank"
                rel="noreferrer"
              >
                Abrir no mapa<span className="sr-only"> (nova aba)</span>
              </a>
              <a href={attraction.website} target="_blank" rel="noreferrer">
                Consultar informações
                <span className="sr-only"> (nova aba)</span>
              </a>
            </div>
          </div>
        </details>
      </div>
    </article>
  )
}
