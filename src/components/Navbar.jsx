import { NavLink } from "react-router-dom";
import { useAppContext } from "../context/useAppContext";

export function Navbar() {
  const { theme, toggleTheme, favorites } = useAppContext();

  return (
    <header className="site-header">
      <nav className="nav" aria-label="Основная навигация">
        <NavLink to="/" end className="nav-brand">
          GameVault
        </NavLink>
        <div className="nav-links">
          <NavLink to="/" end>
            Главная
          </NavLink>
          <NavLink to="/games">Каталог</NavLink>
          <NavLink to="/favorites">Избранное ({favorites.length})</NavLink>
          <NavLink to="/submit">Предложить игру</NavLink>
        </div>
        <button
          type="button"
          className="theme-btn"
          onClick={toggleTheme}
          aria-label="Переключить тему оформления"
        >
          Тема: {theme === "dark" ? "Тёмная" : "Светлая"}
        </button>
      </nav>
    </header>
  );
}