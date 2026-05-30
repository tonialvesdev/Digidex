import { useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header.jsx';
import { SearchBar } from './components/SearchBar.jsx';
import { DigimonGrid } from './components/DigimonGrid.jsx';
import { DigimonModal } from './components/DigimonModal.jsx';
import { ErrorMessage } from './components/ErrorMessage.jsx';
import { ArchiveSections } from './components/ArchiveSections.jsx';
import { AboutProject } from './components/AboutProject.jsx';
import { getDigimonDetails, getDigimonPage } from './services/digimonApi.js';
import { useDebounce } from './hooks/useDebounce.js';

const PAGE_SIZE = 20;

export default function App() {
  const [digimons, setDigimons] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [selectedDigimon, setSelectedDigimon] = useState(null);
  const [modalDigimon, setModalDigimon] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState('');
  const [showTopButton, setShowTopButton] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const hasMore = useMemo(() => page + 1 < totalPages, [page, totalPages]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadDigimons() {
      setIsLoading(true);
      setError('');
      setPage(0);

      try {
        const data = await getDigimonPage({
          page: 0,
          pageSize: PAGE_SIZE,
          name: debouncedSearch,
        });

        if (!controller.signal.aborted) {
          setDigimons(data.content || []);
          setTotalPages(data.pageable?.totalPages || 0);
        }
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(requestError.message);
          setDigimons([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadDigimons();

    return () => controller.abort();
  }, [debouncedSearch, reloadKey]);

  useEffect(() => {
    function handleScroll() {
      setShowTopButton(window.scrollY > 500);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  async function loadMore() {
    const nextPage = page + 1;
    setIsLoadingMore(true);
    setError('');

    try {
      const data = await getDigimonPage({
        page: nextPage,
        pageSize: PAGE_SIZE,
        name: debouncedSearch,
      });

      setDigimons((currentDigimons) => [...currentDigimons, ...(data.content || [])]);
      setPage(nextPage);
      setTotalPages(data.pageable?.totalPages || totalPages);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsLoadingMore(false);
    }
  }

  async function openDigimon(digimon) {
    setSelectedDigimon(digimon);
    setModalDigimon(null);
    setModalError('');
    setModalLoading(true);

    try {
      const details = await getDigimonDetails(digimon.id);
      setModalDigimon(details);
    } catch (requestError) {
      setModalError(requestError.message);
    } finally {
      setModalLoading(false);
    }
  }

  function closeModal() {
    setSelectedDigimon(null);
    setModalDigimon(null);
    setModalError('');
  }

  function retryCurrentSearch() {
    setReloadKey((currentKey) => currentKey + 1);
  }

  function goHome(event) {
    event.preventDefault();
    closeModal();
    setSearch('');
    setReloadKey((currentKey) => currentKey + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="app-shell" id="top">
      <Header onHome={goHome} />

      <main>
        <SearchBar
          value={search}
          onChange={setSearch}
          onClear={() => setSearch('')}
          isSearching={search !== debouncedSearch}
        />

        <section className="results-bar" id="digimons" aria-live="polite">
          <p>
            {isLoading
              ? 'Carregando registros...'
              : `${digimons.length} registro${digimons.length === 1 ? '' : 's'} exibido${
                  digimons.length === 1 ? '' : 's'
                }`}
          </p>
          {debouncedSearch && <span>Filtro: {debouncedSearch}</span>}
        </section>

        {error && <ErrorMessage message={error} onRetry={retryCurrentSearch} />}

        {!error && !isLoading && digimons.length === 0 && (
          <section className="feedback" role="status">
            <h2>Nenhum Digimon encontrado</h2>
            <p>Revise o nome pesquisado ou limpe a busca para retornar ao arquivo completo.</p>
            <button type="button" onClick={() => setSearch('')}>
              Limpar busca
            </button>
          </section>
        )}

        {!error && digimons.length > 0 && (
          <>
            <DigimonGrid
              digimons={digimons}
              onSelect={openDigimon}
              isInitialLoading={isLoading}
              isLoadingMore={isLoadingMore}
            />

            {hasMore && (
              <section className="pagination-panel" aria-label="Paginação">
                <button type="button" onClick={loadMore} disabled={isLoadingMore}>
                  {isLoadingMore ? 'Carregando...' : 'Carregar mais'}
                </button>
              </section>
            )}
          </>
        )}

        <ArchiveSections />
        <AboutProject />
      </main>

      <footer className="site-footer">
        <p>
          Projeto criado para fins de portfólio/estudo. Digimon e imagens pertencem aos seus
          respectivos proprietários. Informações e referências visuais: Wikimon, DigimonWiki e{' '}
          <a href="https://digi-api.com/" target="_blank" rel="noreferrer">
            Digi-API
          </a>
          .
        </p>
      </footer>

      {showTopButton && (
        <button
          type="button"
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Voltar ao topo"
        >
          ^
        </button>
      )}

      {selectedDigimon && (
        <DigimonModal
          digimon={modalDigimon}
          isLoading={modalLoading}
          error={modalError}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
