import { useEffect, useRef } from 'react';
import { translateAttribute, translateLevel, translateType, translateUi } from '../services/translations.js';

function joinValues(items, key, translateValue = (value) => value) {
  if (!items?.length) {
    return 'Desconhecido';
  }

  return items.map((item) => translateValue(item[key])).filter(Boolean).join(', ') || 'Desconhecido';
}

function getEnglishDescription(descriptions = []) {
  return (
    descriptions.find((description) => description.language === 'en_us')?.description ||
    descriptions.find((description) => description.description)?.description ||
    ''
  );
}

export function DigimonModal({ digimon, isLoading, error, onClose }) {
  const dialogRef = useRef(null);
  const titleId = digimon ? `digimon-modal-title-${digimon.id}` : 'digimon-modal-title';

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog?.open) {
      dialog?.showModal();
    }

    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  function handleBackdropClick(event) {
    if (event.target === dialogRef.current) {
      onClose();
    }
  }

  const image = digimon?.images?.[0]?.href || digimon?.image;
  const description = getEnglishDescription(digimon?.descriptions);
  const visibleSkills = digimon?.skills?.slice(0, 6) || [];

  return (
    <dialog
      ref={dialogRef}
      className="digimon-modal"
      aria-labelledby={titleId}
      onCancel={onClose}
      onClick={handleBackdropClick}
    >
      <article className="modal-panel">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Fechar detalhes">
          X
        </button>

        {isLoading && (
          <div className="modal-state" role="status">
            Carregando dados do Digimon...
          </div>
        )}

        {error && !isLoading && (
          <div className="modal-state modal-state-error" role="alert">
            {error}
          </div>
        )}

        {digimon && !isLoading && !error && (
          <div className="modal-content">
            <section className="modal-visual" aria-label={`Imagem de ${digimon.name}`}>
              <div className="holo-stage">
                <div className="holo-ring" aria-hidden="true" />
                <img src={image} alt={`Imagem grande de ${digimon.name}`} />
                <div className="holo-shadow" aria-hidden="true" />
              </div>
              <span className="modal-id">#{String(digimon.id).padStart(3, '0')}</span>
            </section>

            <section className="modal-data">
              <p className="eyebrow">Registro confirmado</p>
              <h2 id={titleId}>{digimon.name}</h2>

              <dl className="stats-grid">
                <div>
                  <dt>Nível</dt>
                  <dd>{joinValues(digimon.levels, 'level', translateLevel)}</dd>
                </div>
                <div>
                  <dt>Tipo</dt>
                  <dd>{joinValues(digimon.types, 'type', translateType)}</dd>
                </div>
                <div>
                  <dt>Atributo</dt>
                  <dd>{joinValues(digimon.attributes, 'attribute', translateAttribute)}</dd>
                </div>
              </dl>

              {description && (
                <div className="description-block">
                  <p className="description">{description}</p>
                  <small>Descrição original fornecida pela API em inglês.</small>
                </div>
              )}

              {visibleSkills.length > 0 && (
                <section className="skills-section" aria-labelledby="skills-title">
                  <h3 id="skills-title">{translateUi('Skills')}</h3>
                  <ul>
                    {visibleSkills.map((skill) => (
                      <li key={skill.id}>
                        <strong>{skill.skill}</strong>
                        {skill.description && <span>{skill.description}</span>}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </section>
          </div>
        )}
      </article>
    </dialog>
  );
}
