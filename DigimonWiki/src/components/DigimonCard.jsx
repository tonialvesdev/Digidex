export function DigimonCard({ digimon, onSelect, index }) {
  return (
    <article
      className="digimon-card"
      style={{ '--entry-delay': `${Math.min(index * 45, 420)}ms` }}
    >
      <button type="button" onClick={() => onSelect(digimon)} aria-label={`Ver detalhes de ${digimon.name}`}>
        <span className="card-id">#{String(digimon.id).padStart(3, '0')}</span>
        <div className="card-image-frame">
          <div className="card-hologram" aria-hidden="true" />
          <img src={digimon.image} alt={`Imagem de ${digimon.name}`} loading="lazy" />
        </div>
        <h2>{digimon.name}</h2>
      </button>
    </article>
  );
}
