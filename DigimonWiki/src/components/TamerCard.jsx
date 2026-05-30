import { useState } from 'react';

function getInitials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function TamerCard({ tamer }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="archive-card tamer-card">
      <div className="tamer-avatar">
        {!imageFailed ? (
          <img
            src={tamer.image}
            alt={`Imagem de ${tamer.name}`}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <span aria-hidden="true">{getInitials(tamer.name)}</span>
        )}
      </div>

      <div>
        <p className="archive-kicker">{tamer.season}</p>
        <h3>{tamer.name}</h3>
      </div>

      <dl className="compact-data">
        <div>
          <dt>Parceiro</dt>
          <dd>{tamer.partner}</dd>
        </div>
        <div>
          <dt>Digivice</dt>
          <dd>{tamer.digivice}</dd>
        </div>
      </dl>
    </article>
  );
}
