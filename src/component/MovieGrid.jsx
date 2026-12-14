import MovieCard from './MovieCard.jsx';

function MovieGrid({ movies, onSelect }) {
  if (movies.length === 0) {
    return (
      <div className="empty-state">
        <h2>No movies found</h2>
        <p>Try a different title, year, or genre.</p>
      </div>
    );
  }

  return (
    <div className="title-grid">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onSelect={onSelect} />
      ))}
    </div>
  );
}

export default MovieGrid;
