export function Header({ onHome }) {
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Navegação principal">
        <a className="brand" href="#top" onClick={onHome} aria-label="Ir para o início da DigiDex">
          <span className="brand-visual" aria-hidden="true">
            <img className="brand-tailmon" src="/images/brand/tailmon-cutout.png" alt="" />
            <span className="brand-dx">DX</span>
          </span>
          <span className="brand-copy">
            <strong>DigiDex</strong>
            <small>Arquivo de Monstros Digitais</small>
          </span>
        </a>
        <div className="nav-actions">
          <a href="#digimons">Digimons</a>
          <a href="#tamers">Tamers</a>
          <a href="#digivices">Digivices</a>
          <a className="api-link" href="https://digi-api.com/" target="_blank" rel="noreferrer">
            Digi-API
          </a>
        </div>
      </nav>
    </header>
  );
}
