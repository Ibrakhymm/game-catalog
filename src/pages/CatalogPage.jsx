import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { fetchGames } from "../services/gamesApi";
import { useAppContext } from "../context/AppContext";

export function CatalogPage() {
  const { favorites, toggleFavorite } = useAppContext();

  const [games, setGames] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading" | "success" | "error"
  const [notice, setNotice] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [selectedPlatform, setSelectedPlatform] = useState("all");
  const [sortBy, setSortBy] = useState("rating-desc");

  useEffect(() => {
    const controller = new AbortController();

    async function loadCatalog() {
      setStatus("loading");
      setNotice("");

      try {
        const result = await fetchGames({ signal: controller.signal });
        if (controller.signal.aborted) return;

        setGames(result.games || []);
        if (result.errorMessage) {
          setNotice(result.errorMessage);
        }
        setStatus("success");
      } catch (err) {
        if (err?.name === "AbortError" || controller.signal.aborted) return;
        setStatus("error");
        setNotice("Не удалось загрузить каталог игр. Попробуйте обновить страницу.");
      }
    }

    loadCatalog();

    return () => controller.abort();
  }, []);

  const genres = useMemo(() => {
    const unique = new Set(games.map((game) => game.genre).filter(Boolean));
    return ["all", ...Array.from(unique)];
  }, [games]);

  const platforms = useMemo(() => {
    const unique = new Set(games.map((game) => game.platform).filter(Boolean));
    return ["all", ...Array.from(unique)];
  }, [games]);

  const filteredGames = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = games.filter((game) => {
      const matchesQuery =
        !query ||
        game.title?.toLowerCase().includes(query) ||
        game.developer?.toLowerCase().includes(query);
      const matchesGenre =
        selectedGenre === "all" || game.genre === selectedGenre;
      const matchesPlatform =
        selectedPlatform === "all" || game.platform === selectedPlatform;

      return matchesQuery && matchesGenre && matchesPlatform;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === "rating-desc") return (b.rating || 0) - (a.rating || 0);
      if (sortBy === "rating-asc") return (a.rating || 0) - (b.rating || 0);
      if (sortBy === "title-asc") return (a.title || "").localeCompare(b.title || "");
      if (sortBy === "year-desc") return (b.releaseYear || 0) - (a.releaseYear || 0);
      return 0;
    });
  }, [games, searchQuery, selectedGenre, selectedPlatform, sortBy]);

  function isFavorite(gameId) {
    return favorites.some((item) => String(item.id) === String(gameId));
  }

  function handleResetFilters() {
    setSearchQuery("");
    setSelectedGenre("all");
    setSelectedPlatform("all");
    setSortBy("rating-desc");
  }

  return (
    <section className="catalog-page" aria-labelledby="catalog-heading">
      <header className="page-header">
        <h1 id="catalog-heading">Каталог игр</h1>
        <p>Ищите тайтлы по названию, фильтруйте по жанру и платформе и сохраняйте в избранное.</p>
      </header>

      {notice && (
        <div role="status" className="notice-banner">
          {notice}
        </div>
      )}

      <form
        className="catalog-controls"
        onSubmit={(e) => e.preventDefault()}
        aria-label="Поиск и фильтрация игр"
      >
        <div className="control-group">
          <label htmlFor="game-search">Поиск</label>
          <input
            id="game-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Например, Elden Ring или Hades..."
          />
        </div>

        <div className="control-group">
          <label htmlFor="genre-filter">Жанр</label>
          <select
            id="genre-filter"
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
          >
            {genres.map((genre) => (
              <option key={genre} value={genre}>
                {genre === "all" ? "Все жанры" : genre}
              </option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="platform-filter">Платформа</label>
          <select
            id="platform-filter"
            value={selectedPlatform}
            onChange={(e) => setSelectedPlatform(e.target.value)}
          >
            {platforms.map((platform) => (
              <option key={platform} value={platform}>
                {platform === "all" ? "Все платформы" : platform}
              </option>
            ))}
          </select>
        </div>

        <div className="control-group">
          <label htmlFor="sort-select">Сортировка</label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="rating-desc">Рейтинг: по убыванию</option>
            <option value="rating-asc">Рейтинг: по возрастанию</option>
            <option value="year-desc">Сначала новые</option>
            <option value="title-asc">Название: А–Я</option>
          </select>
        </div>

        <button
          type="button"
          className="btn-secondary"
          onClick={handleResetFilters}
        >
          Сбросить
        </button>
      </form>

      <p className="results-count" aria-live="polite">
        Найдено игр: <strong>{filteredGames.length}</strong>
      </p>

      {status === "loading" && (
        <div role="status" aria-live="polite" className="state-box">
          Загрузка игр...
        </div>
      )}

      {status === "error" && (
        <div role="alert" className="state-box state-error">
          <p>{notice || "Произошла ошибка при загрузке."}</p>
        </div>
      )}

      {status === "success" && filteredGames.length === 0 && (
        <div className="state-box">
          <p>По текущим фильтрам игры не найдены.</p>
          <button type="button" onClick={handleResetFilters}>
            Сбросить фильтры
          </button>
        </div>
      )}

      {status === "success" && filteredGames.length > 0 && (
        <div className="games-grid">
          {filteredGames.map((game) => {
            const saved = isFavorite(game.id);
            return (
              <article key={game.id} className="game-card">
                <img
                  src={game.image}
                  alt={`Обложка игры ${game.title}`}
                  className="game-card-image"
                  loading="lazy"
                />
                <div className="game-card-body">
                  <div className="game-meta">
                    <span>{game.genre}</span>
                    <span>{game.platform}</span>
                    <span>★ {game.rating}</span>
                  </div>

                  <h2 className="game-title">{game.title}</h2>
                  <p className="game-description">{game.description}</p>

                  <div className="game-card-actions">
                    <Link to={`/games/${game.id}`} className="btn-link">
                      Подробнее
                    </Link>
                    <button
                      type="button"
                      aria-pressed={saved}
                      onClick={() => toggleFavorite(game)}
                    >
                      {saved ? "В избранном ✓" : "В избранное"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}