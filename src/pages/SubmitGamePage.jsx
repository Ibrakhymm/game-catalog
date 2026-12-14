import { useState } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const CUSTOM_GAMES_KEY = "gamevault_custom_games";

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=800&q=80";

const INITIAL_FORM = {
  title: "",
  genre: "RPG",
  platform: "PC",
  releaseYear: "2025",
  rating: "4.7",
  developer: "",
  image: "",
  description: "",
};

function readStoredCustomGames() {
  try {
    const raw = window.localStorage.getItem(CUSTOM_GAMES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function SubmitGamePage() {
  const appContext = useAppContext();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [createdGame, setCreatedGame] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function validateForm() {
    const nextErrors = {};
    const numericRating = Number(form.rating);
    const numericYear = Number(form.releaseYear);

    if (!form.title.trim()) {
      nextErrors.title = "Укажите название игры.";
    }
    if (!form.genre.trim()) {
      nextErrors.genre = "Выберите или укажите жанр.";
    }
    if (!form.platform.trim()) {
      nextErrors.platform = "Выберите или укажите платформу.";
    }
    if (Number.isNaN(numericRating) || numericRating < 1 || numericRating > 5) {
      nextErrors.rating = "Рейтинг должен быть числом от 1.0 до 5.0.";
    }
    if (
      form.releaseYear.trim() &&
      (Number.isNaN(numericYear) || numericYear < 1970 || numericYear > 2030)
    ) {
      nextErrors.releaseYear = "Укажите корректный год (1970–2030).";
    }
    if (!form.description.trim() || form.description.trim().length < 15) {
      nextErrors.description = "Добавьте описание хотя бы из 15 символов.";
    }

    return nextErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setCreatedGame(null);
      return;
    }

    const slug = form.title
      .trim()
      .toLowerCase()
      .replace(/[^a-zа-яё0-9]+/gi, "-")
      .replace(/^-|-$/g, "");

    const newGame = {
      id: `${slug || "game"}-${Date.now()}`,
      title: form.title.trim(),
      genre: form.genre.trim(),
      platform: form.platform.trim(),
      releaseYear: Number(form.releaseYear) || 2025,
      rating: Number(Number(form.rating).toFixed(1)),
      developer: form.developer.trim() || "Пользовательская запись",
      image: form.image.trim() || DEFAULT_IMAGE,
      description: form.description.trim(),
      isCustom: true,
    };

    if (typeof appContext.addCustomGame === "function") {
      appContext.addCustomGame(newGame);
    } else {
      const existing = readStoredCustomGames();
      window.localStorage.setItem(
        CUSTOM_GAMES_KEY,
        JSON.stringify([newGame, ...existing])
      );
    }

    setCreatedGame(newGame);
    setForm(INITIAL_FORM);
    setErrors({});
  }

  return (
    <section className="submit-page" aria-labelledby="submit-heading">
      <header className="page-header">
        <h1 id="submit-heading">Предложить игру</h1>
        <p>Добавьте новую карточку игры в каталог с проверкой полей и сохранением.</p>
      </header>

      {createdGame && (
        <div role="status" aria-live="polite" className="success-banner">
          <p>
            Игра <strong>«{createdGame.title}»</strong> успешно сохранена!
          </p>
          <div className="banner-links">
            <Link to={`/games/${createdGame.id}`} className="btn-link">
              Открыть карточку
            </Link>
            <Link to="/games" className="btn-link">
              Перейти в каталог
            </Link>
          </div>
        </div>
      )}

      <form className="game-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="game-title">Название игры *</label>
          <input
            id="game-title"
            name="title"
            type="text"
            value={form.title}
            onChange={handleChange}
            placeholder="Например, Hollow Knight: Silksong"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? "title-error" : undefined}
          />
          {errors.title && (
            <span id="title-error" role="alert" className="field-error">
              {errors.title}
            </span>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="game-genre">Жанр *</label>
            <select
              id="game-genre"
              name="genre"
              value={form.genre}
              onChange={handleChange}
            >
              <option value="RPG">RPG</option>
              <option value="Action">Action</option>
              <option value="Adventure">Adventure</option>
              <option value="Simulation">Simulation</option>
              <option value="Strategy">Strategy</option>
              <option value="Indie">Indie</option>
            </select>
            {errors.genre && (
              <span role="alert" className="field-error">
                {errors.genre}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="game-platform">Платформа *</label>
            <select
              id="game-platform"
              name="platform"
              value={form.platform}
              onChange={handleChange}
            >
              <option value="PC">PC</option>
              <option value="PS5">PS5</option>
              <option value="Xbox">Xbox</option>
              <option value="Switch">Switch</option>
            </select>
            {errors.platform && (
              <span role="alert" className="field-error">
                {errors.platform}
              </span>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="game-rating">Рейтинг (1.0–5.0) *</label>
            <input
              id="game-rating"
              name="rating"
              type="number"
              step="0.1"
              min="1"
              max="5"
              value={form.rating}
              onChange={handleChange}
              aria-invalid={Boolean(errors.rating)}
              aria-describedby={errors.rating ? "rating-error" : undefined}
            />
            {errors.rating && (
              <span id="rating-error" role="alert" className="field-error">
                {errors.rating}
              </span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="game-year">Год релиза</label>
            <input
              id="game-year"
              name="releaseYear"
              type="number"
              min="1970"
              max="2030"
              value={form.releaseYear}
              onChange={handleChange}
              aria-invalid={Boolean(errors.releaseYear)}
              aria-describedby={errors.releaseYear ? "year-error" : undefined}
            />
            {errors.releaseYear && (
              <span id="year-error" role="alert" className="field-error">
                {errors.releaseYear}
              </span>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="game-developer">Разработчик или студия</label>
          <input
            id="game-developer"
            name="developer"
            type="text"
            value={form.developer}
            onChange={handleChange}
            placeholder="Например, Team Cherry"
          />
        </div>

        <div className="form-group">
          <label htmlFor="game-image">Ссылка на обложку (URL)</label>
          <input
            id="game-image"
            name="image"
            type="url"
            value={form.image}
            onChange={handleChange}
            placeholder="https://... (если оставить пустым, подставится обложка по умолчанию)"
          />
        </div>

        <div className="form-group">
          <label htmlFor="game-description">Описание *</label>
          <textarea
            id="game-description"
            name="description"
            rows={4}
            value={form.description}
            onChange={handleChange}
            placeholder="Кратко опишите геймплей, атмосферу или особенности игры..."
            aria-invalid={Boolean(errors.description)}
            aria-describedby={errors.description ? "desc-error" : undefined}
          />
          {errors.description && (
            <span id="desc-error" role="alert" className="field-error">
              {errors.description}
            </span>
          )}
        </div>

        <button type="submit">Сохранить игру</button>
      </form>
    </section>
  );
}