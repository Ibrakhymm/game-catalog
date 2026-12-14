import { useAppContext } from "../context/AppContext";

export function FavoritesPage() {
  const { favorites, toggleFavorite } = useAppContext();

  return (
    <section>
      <h1>Избранное ({favorites.length})</h1>
      {favorites.length === 0 ? (
        <p>Список избранного пока пуст.</p>
      ) : (
        <ul>
          {favorites.map((game) => (
            <li key={game.id}>
              <span>{game.title}</span>{" "}
              <button type="button" onClick={() => toggleFavorite(game)}>
                Удалить
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}