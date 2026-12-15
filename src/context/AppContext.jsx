import { useCallback, useEffect, useMemo } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { AppContext } from "./AppContextStore";

export function AppProvider({ children }) {
  const [theme, setTheme] = useLocalStorage("game-catalog-theme", "dark");
  const [favorites, setFavorites] = useLocalStorage("game-catalog-favorites", []);
  const [customGames, setCustomGames] = useLocalStorage("gamevault_custom_games", []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((previous) => (previous === "dark" ? "light" : "dark"));
  }, [setTheme]);

  const toggleFavorite = useCallback(
    (game) => {
      setFavorites((previous) => {
        const exists = previous.some((item) => String(item.id) === String(game.id));

        if (exists) {
          return previous.filter((item) => String(item.id) !== String(game.id));
        }

        return [...previous, game];
      });
    },
    [setFavorites]
  );

  const clearFavorites = useCallback(() => {
    setFavorites([]);
  }, [setFavorites]);

  const addCustomGame = useCallback(
    (game) => {
      setCustomGames((previous) => [game, ...previous]);
    },
    [setCustomGames]
  );

  const isFavorite = useCallback(
    (id) => {
      return favorites.some((item) => String(item.id) === String(id));
    },
    [favorites]
  );

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      favorites,
      toggleFavorite,
      clearFavorites,
      isFavorite,
      customGames,
      addCustomGame,
    }),
    [theme, toggleTheme, favorites, toggleFavorite, clearFavorites, isFavorite, customGames, addCustomGame]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}