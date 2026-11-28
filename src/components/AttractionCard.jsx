export default function AttractionCard({ attraction, isFavorite, onToggleFavorite }) {
  const detailsId = `details-${attraction.id}`

  return (
    <article className="attraction-card" aria-labelledby={`title-${attraction.id}`}>
      <div className="card-heading">
        <span className="category">{attraction.category}</span>
        <button
          className={`favorite-button ${isFavorite ? 'is-favorite' : ''}`}
          type="button"
          aria-label={`${isFavorite ? 'Remover' : 'Adicionar'} ${attraction.name} ${isFavorite ? 'dos' : 'aos'} favoritos`}
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(attraction.id)}
        >
          <span aria-hidden="true">{isFavorite ? '♥' : '♡'}</span>
        </button>
      </div>
      <p className="neighborhood">{attraction.neighborhood}</p>
      <h3 id={`title-${attraction.id}`}>{attraction.name}</h3>
      <p className="card-description">{attraction.description}</p>
      <details id={detailsId}>
        <summary>Ver detalhes<span aria-hidden="true"> +</span></summary>
        <div className="details-content">
          <p>{attraction.details}</p>
          <p><strong>Dica de passeio:</strong> {attraction.visitTip}</p>
          <p><strong>Endereço:</strong> {attraction.address}</p>
          <div className="external-links">
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(attraction.address)}`} target="_blank" rel="noreferrer">Abrir no mapa<span className="sr-only"> (nova aba)</span></a>
            <a href={attraction.website} target="_blank" rel="noreferrer">Consultar informações<span className="sr-only"> (nova aba)</span></a>
          </div>
        </div>
      </details>
    </article>
  )
}
