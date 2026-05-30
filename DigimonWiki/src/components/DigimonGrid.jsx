import { DigimonCard } from './DigimonCard.jsx';
import { Loader } from './Loader.jsx';

export function DigimonGrid({ digimons, onSelect, isInitialLoading, isLoadingMore }) {
  if (isInitialLoading) {
    return <Loader />;
  }

  return (
    <section className="grid-section" aria-label="Lista de Digimons">
      <div className="digimon-grid">
        {digimons.map((digimon, index) => (
          <DigimonCard key={digimon.id} digimon={digimon} onSelect={onSelect} index={index} />
        ))}
      </div>

      {isLoadingMore && (
        <div className="more-loader" aria-live="polite">
          Carregando mais sinais digitais...
        </div>
      )}
    </section>
  );
}
