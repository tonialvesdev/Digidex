import { digivices } from '../data/digivices.js';
import { tamers } from '../data/tamers.js';
import { DigiviceCard } from './DigiviceCard.jsx';
import { TamerCard } from './TamerCard.jsx';

export function ArchiveSections() {
  return (
    <>
      <section className="archive-section" id="tamers" aria-labelledby="tamers-title">
        <div className="section-heading">
          <p className="eyebrow">Dados locais</p>
          <h2 id="tamers-title">Tamers</h2>
          <p>Personagens humanos cadastrados no projeto para complementar os registros da API.</p>
        </div>

        <div className="archive-grid">
          {tamers.map((tamer) => (
            <TamerCard key={tamer.id} tamer={tamer} />
          ))}
        </div>
      </section>

      <section className="archive-section" id="digivices" aria-labelledby="digivices-title">
        <div className="section-heading">
          <p className="eyebrow">Equipamentos</p>
          <h2 id="digivices-title">Digivices</h2>
          <p>Dispositivos organizados em arquivos locais para manter o projeto estável e simples.</p>
        </div>

        <div className="archive-grid digivice-grid">
          {digivices.map((digivice) => (
            <DigiviceCard key={digivice.id} digivice={digivice} />
          ))}
        </div>
      </section>
    </>
  );
}
