import { Link } from "react-router-dom";
import { useAppContext } from "../context/useAppContext";
import { PageHeader } from "../components/PageHeader";
import { EmptyState } from "../components/EmptyState";
import { GameCard } from "../components/GameCard";

export function FavoritesPage() {
  const { favorites, toggleFavorite, clearFavorites, isFavorite } = useAppContext();

  return (
    <section className="favorites-page" aria-labelledby="favorites-heading">
      <PageHeader>
        <PageHeader.Title id="favorites-heading">Избранное</PageHeader.Title>
        <PageHeader.Description>Сохранённые игры: {favorites.length}</PageHeader.Description>
        {favorites.length > 0 && (
          <PageHeader.Actions>
            <button type="button" className="btn-secondary" onClick={clearFavorites}>
              Очистить избранное
            </button>
          </PageHeader.Actions>
        )}
      </PageHeader>

      {favorites.length === 0 ? (
        <EmptyState action={<Link to="/games" className="btn-link">Перейти в каталог игр</Link>}>
          <p>В избранном пока пусто.</p>
        </EmptyState>
      ) : (
        <div className="games-grid">
          {favorites.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              isSaved={isFavorite(game.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </div>
      )}
    </section>
  );
}