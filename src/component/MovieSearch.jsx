function MovieSearch({ value, onChange }) {
  return (
    <label className="search-wrap">
      <span className="search-icon" aria-hidden="true">⌕</span>
      <span className="visually-hidden">Search movies</span>
      <input
        type="search"
        placeholder="Search movies..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

export default MovieSearch;
