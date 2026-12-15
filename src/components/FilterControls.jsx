export function FilterControls({
  searchQuery,
  selectedGenre,
  selectedPlatform,
  sortBy,
  genres,
  platforms,
  onSearchChange,
  onGenreChange,
  onPlatformChange,
  onSortChange,
  onReset,
}) {
  return (
    <form
      className="catalog-controls"
      onSubmit={(event) => event.preventDefault()}
      aria-label="Поиск и фильтрация игр"
    >
      <div className="control-group">
        <label htmlFor="game-search">Поиск</label>
        <input
          id="game-search"
          type="search"
          value={searchQuery}
          onChange={onSearchChange}
          placeholder="Например, Elden Ring или Hades..."
        />
      </div>

      <div className="control-group">
        <label htmlFor="genre-filter">Жанр</label>
        <select id="genre-filter" value={selectedGenre} onChange={onGenreChange}>
          {genres.map((genre) => (
            <option key={genre} value={genre}>{genre === "all" ? "Все жанры" : genre}</option>
          ))}
        </select>
      </div>

      <div className="control-group">
        <label htmlFor="platform-filter">Платформа</label>
        <select id="platform-filter" value={selectedPlatform} onChange={onPlatformChange}>
          {platforms.map((platform) => (
            <option key={platform} value={platform}>{platform === "all" ? "Все платформы" : platform}</option>
          ))}
        </select>
      </div>

      <div className="control-group">
        <label htmlFor="sort-select">Сортировка</label>
        <select id="sort-select" value={sortBy} onChange={onSortChange}>
          <option value="rating-desc">Рейтинг: по убыванию</option>
          <option value="rating-asc">Рейтинг: по возрастанию</option>
          <option value="year-desc">Сначала новые</option>
          <option value="title-asc">Название: А–Я</option>
        </select>
      </div>

      <button type="button" className="btn-secondary" onClick={onReset}>Сбросить</button>
    </form>
  );
}
