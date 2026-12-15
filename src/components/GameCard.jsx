import { memo } from "react";
import { Link } from "react-router-dom";

function handleImageError(event) {
  const image = event.currentTarget;
  if (image.dataset.fallbackApplied !== "true") {
    image.dataset.fallbackApplied = "true";
    image.src = "/game-fallback.svg";
  }
}

function formatPrice(value) {
  const price = Number(value);
  return Number.isFinite(price) ? `$${price.toFixed(2)}` : null;
}

export const GameCard = memo(function GameCard({
  game,
  isSaved,
  onToggleFavorite,
  headingLevel = "h2",
}) {
  const Heading = headingLevel;
  const salePrice = formatPrice(game.salePrice);
  const normalPrice = formatPrice(game.normalPrice);
  const hasDiscount =
    salePrice &&
    normalPrice &&
    Number(game.normalPrice) > Number(game.salePrice);

  return (
    <article className="game-card">
      <img
        src={game.image || "/game-fallback.svg"}
        alt={`Обложка игры ${game.title}`}
        className="game-card-image"
        loading="lazy"
        onError={handleImageError}
      />
      <div className="game-card-body">
        <div className="game-meta">
          <span>{game.genre}</span>
          <span>{game.platform}</span>
          <span>★ {game.rating}</span>
        </div>

        {(salePrice || normalPrice) && (
          <div className="game-price" aria-label="Цена игры">
            {hasDiscount && (
              <span className="game-price-old">{normalPrice}</span>
            )}
            <strong>{salePrice || normalPrice}</strong>
            {hasDiscount && <span className="game-price-badge">Скидка</span>}
          </div>
        )}

        <Heading className="game-title">{game.title}</Heading>
        <p className="game-description">{game.description}</p>

        <div className="game-card-actions">
          <Link to={`/games/${game.id}`} className="btn-link">
            Подробнее
          </Link>
          <button
            type="button"
            aria-pressed={isSaved}
            onClick={() => onToggleFavorite(game)}
          >
            {isSaved ? "В избранном ✓" : "В избранное"}
          </button>
        </div>
      </div>
    </article>
  );
});
