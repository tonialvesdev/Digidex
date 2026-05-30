export function Loader() {
  return (
    <section className="skeleton-grid" aria-label="Carregando Digimons">
      {Array.from({ length: 8 }, (_, index) => (
        <article className="skeleton-card" key={index} aria-hidden="true">
          <span />
          <div />
          <strong />
        </article>
      ))}
    </section>
  );
}
