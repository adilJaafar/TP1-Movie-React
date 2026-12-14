function MovieCard({ movie, onSelect }) {
  return (
    <button className="title-card" onClick={() => onSelect(movie)} type="button">
      <span className="poster-wrap">
        <img className="poster-image" src={movie.poster} alt="" loading="lazy" />
        <span className="poster-rating">★ {movie.imdb_rating || '—'}</span>
      </span>
      <span className="title-card-info">
        <span className="title-card-name">{movie.title}</span>
        <span className="title-card-meta">
          {movie.year || 'Year unknown'}
          {movie.genres?.[0] && <><span className="meta-dot">·</span>{movie.genres[0]}</>}
        </span>
      </span>
    </button>
  );
}

export default MovieCard;
