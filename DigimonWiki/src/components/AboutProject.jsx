const FEATURE_ITEMS = [
  'Busca paginada com debounce',
  'Estados de carregamento, erro e vazio',
  'Modal com detalhes da Digi-API',
  'Dados locais para Tamers e Digivices',
];

export function AboutProject() {
  return (
    <section className="about-section" aria-labelledby="about-title">
      <div className="section-heading">
        <p className="eyebrow">Portfólio técnico</p>
        <h2 id="about-title">Sobre o projeto</h2>
        <p>
          A DigiDex combina dados públicos da Digi-API com conteúdo local para demonstrar consumo
          de API, organização de componentes, tratamento de estados e uma interface responsiva.
        </p>
      </div>

      <dl className="about-grid">
        <div>
          <dt>Stack</dt>
          <dd>React, Vite e JavaScript moderno.</dd>
        </div>
        <div>
          <dt>Fontes</dt>
          <dd>Digi-API, Wikimon, DigimonWiki e assets locais de estudo.</dd>
        </div>
        <div>
          <dt>Experiência</dt>
          <dd>Pesquisa rápida, cards animados, modal acessível e navegação por seções.</dd>
        </div>
      </dl>

      <ul className="feature-list" aria-label="Recursos implementados">
        {FEATURE_ITEMS.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
