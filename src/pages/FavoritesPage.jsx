import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

export function FavoritesPage() {
  const { favorites, toggleFavorite, clearFavorites } = useAppContext();

  return (
    <section className="favorites-page" aria-labelledby="favorites-heading">
      <header className="page-header">
        <h1 id="favorites-heading">Избранное</h1>
        <p>Сохранённые игры: {favorites.length}</p>
        {favorites.length > 0 && typeof clearFavorites === "function" && (
          <button type="button" className="btn-secondary" onClick={clearFavorites}>
            Очистить избранное
          </button>
        )}
      </header>

      {favorites.length === 0 ? (
        <div className="state-box">
          <p>В избранном пока пусто.</p>
          <Link to="/games" className="btn-link">
            Перейти в каталог игр
          </Link>
        </div>
      ) : (
        <div className="games-grid">
          {favorites.map((game) => (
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
                    onClick={() => toggleFavorite(game)}
                  >
                    Убрать
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}