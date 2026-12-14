import { createContext, useContext, useEffect } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [theme, setTheme] = useLocalStorage("game-catalog-theme", "dark");
  const [favorites, setFavorites] = useLocalStorage("game-catalog-favorites", []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const toggleFavorite = (game) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === game.id);
      if (exists) {
        return prev.filter((item) => item.id !== game.id);
      }
      return [...prev, game];
    });
  };

  const isFavorite = (id) => favorites.some((item) => item.id === id);

  return (
    <AppContext.Provider
      value={{ theme, toggleTheme, favorites, toggleFavorite, isFavorite }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppContext must be used inside AppProvider");
  }
  return ctx;
}