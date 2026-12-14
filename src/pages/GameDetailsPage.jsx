import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchGameById } from "../services/gamesApi";
import { useAppContext } from "../context/AppContext";

export function GameDetailsPage() {
  const { id } = useParams();
  const { favorites, toggleFavorite } = useAppContext();

  const [game, setGame] = useState(null);
  const [status, setStatus] = useState("loading"); // "loading" | "success" | "not-found" | "error"

  useEffect(() => {
    const controller = new AbortController();

    async function loadGame() {
      setStatus("loading");
      try {
        const found = await fetchGameById(id, { signal: controller.signal });
        if (controller.signal.aborted) return;

        if (!found) {
          setGame(null);
          setStatus("not-found");
          return;
        }

        setGame(found);
        setStatus("success");
      } catch (err) {
        if (err?.name === "AbortError" || controller.signal.aborted) return;
        setStatus("error");
      }
    }

    loadGame();
    return () => controller.abort();
  }, [id]);

  if (status === "loading") {
    return (
      <section className="details-page" aria-live="polite">
        <p role="status">Загрузка информации об игре...</p>
      </section>
    );
  }

  if (status === "error") {
    return (
      <section className="details-page">
        <h1>Ошибка загрузки</h1>
        <p role="alert">Не удалось загрузить данные об игре.</p>
        <Link to="/games" className="btn-link">
          Вернуться в каталог
        </Link>
      </section>
    );
  }

  if (status === "not-found" || !game) {
    return (
      <section className="details-page">
        <h1>Игра не найдена</h1>
        <p>Возможно, карточка устарела или была удалена.</p>
        <Link to="/games" className="btn-link">
          Перейти в каталог
        </Link>
      </section>
    );
  }

  const isSaved = favorites.some((item) => String(item.id) === String(game.id));

  return (
    <article className="details-page" aria-labelledby="game-details-title">
      <div className="details-top-bar">
        <Link to="/games" className="back-link">
          ← Назад в каталог
        </Link>
      </div>

      <div className="details-grid">
        <img
          src={game.image}
          alt={`Обложка игры ${game.title}`}
          className="details-image"
        />

        <div className="details-info">
          <div className="game-meta">
            <span>{game.genre}</span>
            <span>{game.platform}</span>
            <span>★ {game.rating}</span>
            {game.releaseYear && <span>{game.releaseYear}</span>}
          </div>

          <h1 id="game-details-title">{game.title}</h1>
          {game.developer && (
            <p className="details-developer">
              Разработчик / источник: <strong>{game.developer}</strong>
            </p>
          )}
          <p className="details-description">{game.description}</p>

          <div className="details-actions">
            <button
              type="button"
              aria-pressed={isSaved}
              onClick={() => toggleFavorite(game)}
            >
              {isSaved ? "В избранном ✓" : "Добавить в избранное"}
            </button>
            <Link to="/favorites" className="btn-link">
              Открыть избранное ({favorites.length})
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}