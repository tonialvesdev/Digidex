export function SearchBar({ value, onChange, onClear, isSearching }) {
  return (
    <section className="search-panel" aria-labelledby="search-title">
      <div className="search-copy">
        <p className="eyebrow">Arquivo digital</p>
        <h1 id="search-title">Explore Digimons por nome, nível e dados de combate.</h1>
        <p>
          Pesquise criaturas digitais, abra os detalhes e compare informações essenciais em uma
          interface rápida e responsiva.
        </p>
      </div>

      <form className="search-form" role="search" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="digimon-search">Buscar Digimon</label>
        <div className="search-input-wrap">
          <input
            id="digimon-search"
            type="search"
            placeholder="Ex: Agumon, Patamon, 183..."
            value={value}
            onChange={(event) => onChange(event.target.value)}
            autoComplete="off"
          />
          {value && (
            <button type="button" className="clear-button" onClick={onClear}>
              Limpar
            </button>
          )}
        </div>
        <span className="search-status" aria-live="polite">
          {isSearching ? 'Sincronizando busca...' : 'Digite para filtrar por nome.'}
        </span>
      </form>
    </section>
  );
}
