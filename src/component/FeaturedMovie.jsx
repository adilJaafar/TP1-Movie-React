function FeaturedMovie({ movie, onExplore }) {
  return (
    <article className="feature-card">
      <div className="feature-art">
        <img src={movie.poster} alt={`${movie.title} poster`} />
        <div className="art-shade" />
        <div className="art-caption">
          <span className="art-kicker">TONIGHT&apos;S PICK</span>
          <h2>{movie.title}</h2>
        </div>
        <span className="feature-rating">★ {movie.imdb_rating || '—'}</span>
      </div>
      <div className="feature-details">
        <div className="detail-meta">
          <span>{movie.year || 'Year unknown'}</span>
          {movie.genres?.slice(0, 3).map((genre) => (
            <span className="genre-pill" key={genre}>{genre}</span>
          ))}
        </div>
        <h3>{movie.title}</h3>
        <p className="feature-summary">
          {movie.genres?.length
            ? `A ${movie.genres.join(', ')} movie selected for your next movie night.`
            : 'A movie selected for your next movie night.'}
        </p>
        <div className="detail-footer">
          <span className="api-note">Fresh picks, straight from the catalog.</span>
          <button className="outline-button" onClick={onExplore} type="button">
            Explore movies <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default FeaturedMovie;
