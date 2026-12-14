import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchGames } from "../services/gamesApi";
import { useAppContext } from "../context/AppContext";

export function HomePage() {
  const { favorites, toggleFavorite } = useAppContext();
  const [featuredGames, setFeaturedGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadFeatured() {
      try {
        const result = await fetchGames({ signal: controller.signal });
        if (!controller.signal.aborted) {
          setFeaturedGames((result.games || []).slice(0, 3));
        }
      } catch (err) {
        if (err?.name !== "AbortError") {
          setFeaturedGames([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadFeatured();
    return () => controller.abort();
  }, []);

  return (
    <section className="home-page" aria-labelledby="home-heading">
      <header className="hero-section">
        <p className="hero-badge">Игровой каталог и личная коллекция</p>
        <h1 id="home-heading">Каталог видеоигр и подборок</h1>
        <p className="hero-subtitle">
          Находите игры по жанрам, платформам и рейтингам, сохраняйте избранное и
          добавляйте собственные тайтлы в каталог.
        </p>

        <div className="hero-actions">
          <Link to="/games" className="btn-primary">
            Перейти в каталог
          </Link>
          <Link to="/favorites" className="btn-secondary">
            Избранное ({favorites.length})
          </Link>
          <Link to="/submit" className="btn-secondary">
            Предложить игру
          </Link>
        </div>
      </header>

      <section className="featured-section" aria-labelledby="featured-heading">
        <div className="section-header">
          <h2 id="featured-heading">Популярные тайтлы</h2>
          <Link to="/games" className="text-link">
            Смотреть все →
          </Link>
        </div>

        {loading ? (
          <p role="status" className="state-box">
            Загрузка подборки...
          </p>
        ) : (
          <div className="games-grid">
            {featuredGames.map((game) => {
              const saved = favorites.some(
                (item) => String(item.id) === String(game.id)
              );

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

                    <h3 className="game-title">{game.title}</h3>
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
    </section>
  );
}