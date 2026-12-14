import { useEffect, useState } from 'react';
import FeaturedMovie from './component/FeaturedMovie.jsx';
import MovieGrid from './component/MovieGrid.jsx';
import MovieSearch from './component/MovieSearch.jsx';
import './App.css';

const MOVIES_URL = 'https://moviesapi.ir/api/v1/movies?page=';
const MOVIES_PER_PAGE = 18;

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [activePage, setActivePage] = useState('featured');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(MOVIES_PER_PAGE);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    Promise.all(
      [1, 2, 3, 4].map(async (page) => {
        const response = await fetch(`${MOVIES_URL}${page}`, {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error('Could not load movies. Please try again.');
        const result = await response.json();
        return result.data || [];
      }),
    )
      .then((pages) => {
        const movieList = pages
          .flat()
          .filter((movie) => movie.poster)
          .sort((first, second) => Number(second.imdb_rating) - Number(first.imdb_rating));
        setMovies(movieList);
        setSelectedId(movieList[0]?.id ?? null);
      })
      .catch((requestError) => {
        if (!controller.signal.aborted) {
          setError(requestError.message);
          console.error('Unable to load movies:', requestError);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [retryCount]);

  const selectedMovie = movies.find((movie) => movie.id === selectedId);
  const searchText = search.trim().toLowerCase();
  const filteredMovies = movies.filter((movie) =>
    `${movie.title} ${movie.genres?.join(' ') || ''} ${movie.year || ''}`
      .toLowerCase()
      .includes(searchText),
  );

  function showFeaturedMovie(movie) {
    setSelectedId(movie.id);
    setActivePage('featured');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function retryLoading() {
    setLoading(true);
    setError('');
    setRetryCount((count) => count + 1);
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" onClick={() => setActivePage('featured')}>
          <span className="brand-mark" aria-hidden="true">S</span>
          <span>screen<span className="brand-light">room</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <button
            className={activePage === 'featured' ? 'nav-link active' : 'nav-link'}
            onClick={() => setActivePage('featured')}
            type="button"
          >
            Featured
          </button>
          <button
            className={activePage === 'popular' ? 'nav-link active' : 'nav-link'}
            onClick={() => setActivePage('popular')}
            type="button"
          >
            Popular films
          </button>
        </nav>
        <span className="header-note">A little something to watch</span>
      </header>

      <section className="page-content">
        {activePage === 'featured' ? (
          <section aria-labelledby="featured-title">
            <div className="section-heading">
              <div>
                <p className="eyebrow">YOUR NEXT FAVORITE</p>
                <h1 id="featured-title">Find your story.</h1>
                <p className="section-description">A handpicked corner of the screen, just for tonight.</p>
              </div>
              <label className="select-wrap">
                <span className="visually-hidden">Choose a movie</span>
                <select
                  aria-label="Choose a movie"
                  disabled={loading || movies.length === 0}
                  onChange={(event) => setSelectedId(Number(event.target.value))}
                  value={selectedId ?? ''}
                >
                  {movies.map((movie) => (
                    <option key={movie.id} value={movie.id}>{movie.title}</option>
                  ))}
                </select>
              </label>
            </div>

            {loading ? (
              <p className="status-message" role="status">Loading movies…</p>
            ) : error ? (
              <div className="status-message" role="alert">
                <p>{error}</p>
                <button className="text-button" onClick={retryLoading} type="button">
                  Try again
                </button>
              </div>
            ) : selectedMovie ? (
              <FeaturedMovie
                movie={selectedMovie}
                onExplore={() => setActivePage('popular')}
              />
            ) : null}
          </section>
        ) : (
          <section aria-labelledby="popular-title">
            <div className="section-heading popular-heading">
              <div>
                <p className="eyebrow">A GOOD PLACE TO START</p>
                <h1 id="popular-title">Popular movies<span className="accent-dot">.</span></h1>
                <p className="section-description">Stories people can&apos;t stop talking about.</p>
              </div>
              <MovieSearch
                value={search}
                onChange={(value) => {
                  setSearch(value);
                  setVisibleCount(MOVIES_PER_PAGE);
                }}
              />
            </div>

            {loading ? (
              <p className="status-message" role="status">Loading movies…</p>
            ) : error ? (
              <div className="status-message" role="alert">
                <p>{error}</p>
                <button className="text-button" onClick={retryLoading} type="button">
                  Try again
                </button>
              </div>
            ) : (
              <>
                <p className="results-count">{filteredMovies.length} MOVIES · SORTED BY RATING</p>
                <MovieGrid
                  movies={filteredMovies.slice(0, visibleCount)}
                  onSelect={showFeaturedMovie}
                />
                {visibleCount < filteredMovies.length && (
                  <button
                    className="load-more"
                    onClick={() => setVisibleCount((count) => count + MOVIES_PER_PAGE)}
                    type="button"
                  >
                    Show more movies <span aria-hidden="true">↓</span>
                  </button>
                )}
              </>
            )}
          </section>
        )}
      </section>

      <footer className="site-footer">
        <span>Made for movie nights.</span>
        <span>
          Movie details and artwork by{' '}
          <a href="https://moviesapi.ir/" rel="noreferrer" target="_blank">MoviesAPI</a>
        </span>
      </footer>
    </main>
  );
}

export default App;
