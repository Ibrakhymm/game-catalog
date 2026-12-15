import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchGames } from "../services/gamesApi";
import { useAppContext } from "../context/useAppContext";
import { GameCard } from "../components/GameCard";
import { LoadingState } from "../components/LoadingState";

export function HomePage() {
  const { favorites, toggleFavorite, isFavorite } = useAppContext();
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
      } catch (error) {
        if (error?.name !== "AbortError") setFeaturedGames([]);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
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
          <LoadingState>Загрузка подборки...</LoadingState>
        ) : (
          <div className="games-grid">
            {featuredGames.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                headingLevel="h3"
                isSaved={isFavorite(game.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </section>
    </section>
  );
}