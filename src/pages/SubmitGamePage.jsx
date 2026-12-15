import { useState } from "react";
import { Link } from "react-router-dom";
import { useAppContext } from "../context/useAppContext";
import { PageHeader } from "../components/PageHeader";
import { FieldError } from "../components/FieldError";
import { SuccessBanner } from "../components/SuccessBanner";
import { isValidHttpUrl } from "../utils/formValidation";

const DEFAULT_IMAGE = "/game-fallback.svg";

const INITIAL_FORM = {
  title: "",
  genre: "RPG",
  platform: "PC",
  releaseYear: "2025",
  rating: "4.7",
  normalPrice: "29.99",
  salePrice: "29.99",
  developer: "",
  image: "",
  description: "",
};

export function SubmitGamePage() {
  const { addCustomGame } = useAppContext();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [createdGame, setCreatedGame] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setErrors((previous) => ({ ...previous, [name]: "" }));
  }

  function validateForm() {
    const nextErrors = {};
    const numericRating = Number(form.rating);
    const numericYear = Number(form.releaseYear);

    if (!form.title.trim()) nextErrors.title = "Укажите название игры.";
    if (!form.genre.trim()) nextErrors.genre = "Выберите или укажите жанр.";
    if (!form.platform.trim()) nextErrors.platform = "Выберите или укажите платформу.";

    if (Number.isNaN(numericRating) || numericRating < 1 || numericRating > 5) {
      nextErrors.rating = "Рейтинг должен быть числом от 1.0 до 5.0.";
    }

    if (
      form.releaseYear.trim() &&
      (Number.isNaN(numericYear) || numericYear < 1970 || numericYear > 2030)
    ) {
      nextErrors.releaseYear = "Укажите корректный год (1970–2030).";
    }

    if (!isValidHttpUrl(form.image)) {
      nextErrors.image = "Укажите корректный URL, начинающийся с http:// или https://.";
    }

    const normalPrice = Number(form.normalPrice);
    const salePrice = Number(form.salePrice);
    if (!Number.isFinite(normalPrice) || normalPrice < 0) {
      nextErrors.normalPrice = "Укажите корректную обычную цену в долларах.";
    }
    if (!Number.isFinite(salePrice) || salePrice < 0) {
      nextErrors.salePrice = "Укажите корректную актуальную цену в долларах.";
    } else if (Number.isFinite(normalPrice) && salePrice > normalPrice) {
      nextErrors.salePrice = "Актуальная цена не должна превышать обычную цену.";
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

      const fieldIds = {
        title: "game-title",
        genre: "game-genre",
        platform: "game-platform",
        rating: "game-rating",
        releaseYear: "game-year",
        normalPrice: "game-normal-price",
        salePrice: "game-sale-price",
        image: "game-image",
        description: "game-description",
      };
      const fieldOrder = ["title", "genre", "platform", "rating", "releaseYear", "normalPrice", "salePrice", "image", "description"];
      const firstInvalidField = fieldOrder.find((field) => validationErrors[field]);
      if (firstInvalidField) {
        document.getElementById(fieldIds[firstInvalidField])?.focus();
      }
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
      normalPrice: Number(Number(form.normalPrice).toFixed(2)),
      salePrice: Number(Number(form.salePrice).toFixed(2)),
      developer: form.developer.trim() || "Пользовательская запись",
      image: form.image.trim() || DEFAULT_IMAGE,
      description: form.description.trim(),
      isCustom: true,
    };

    addCustomGame(newGame);
    setCreatedGame(newGame);
    setForm(INITIAL_FORM);
    setErrors({});
  }

  const hasErrors = Object.values(errors).some(Boolean);

  return (
    <section className="submit-page" aria-labelledby="submit-heading">
      <PageHeader>
        <PageHeader.Title id="submit-heading">Предложить игру</PageHeader.Title>
        <PageHeader.Description>
          Добавьте новую карточку игры в каталог с проверкой полей и сохранением.
        </PageHeader.Description>
      </PageHeader>

      {createdGame && (
        <SuccessBanner>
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
        </SuccessBanner>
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
            aria-invalid={Boolean(errors.title)}
            aria-errormessage={errors.title ? "title-error" : undefined}
            aria-describedby={errors.title ? "title-error" : undefined}
            placeholder="Например, Hollow Knight: Silksong"
          />
          <FieldError id="title-error">{errors.title}</FieldError>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="game-genre">Жанр *</label>
            <select id="game-genre" name="genre" value={form.genre} onChange={handleChange}>
              <option value="RPG">RPG</option>
              <option value="Action">Action</option>
              <option value="Adventure">Adventure</option>
              <option value="Simulation">Simulation</option>
              <option value="Strategy">Strategy</option>
              <option value="Indie">Indie</option>
            </select>
            <FieldError id="genre-error">{errors.genre}</FieldError>
          </div>

          <div className="form-group">
            <label htmlFor="game-platform">Платформа *</label>
            <select id="game-platform" name="platform" value={form.platform} onChange={handleChange}>
              <option value="PC">PC</option>
              <option value="PS5">PS5</option>
              <option value="Xbox">Xbox</option>
              <option value="Switch">Switch</option>
            </select>
            <FieldError id="platform-error">{errors.platform}</FieldError>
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
              aria-errormessage={errors.rating ? "rating-error" : undefined}
              aria-describedby={errors.rating ? "rating-error" : undefined}
            />
            <FieldError id="rating-error">{errors.rating}</FieldError>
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
              aria-errormessage={errors.releaseYear ? "year-error" : undefined}
              aria-describedby={errors.releaseYear ? "year-error" : undefined}
            />
            <FieldError id="year-error">{errors.releaseYear}</FieldError>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="game-developer">Разработчик или студия</label>
          <input id="game-developer" name="developer" type="text" value={form.developer} onChange={handleChange} placeholder="Например, Team Cherry" />
        </div>

        <div className="form-group">
          <label htmlFor="game-image">Ссылка на обложку (URL)</label>
          <input
            id="game-image"
            name="image"
            type="url"
            value={form.image}
            onChange={handleChange}
            aria-invalid={Boolean(errors.image)}
            aria-errormessage={errors.image ? "image-error" : undefined}
            aria-describedby={errors.image ? "image-error" : undefined}
            placeholder="https://... (если оставить пустым, подставится обложка по умолчанию)"
          />
          <FieldError id="image-error">{errors.image}</FieldError>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="game-normal-price">Обычная цена (USD)</label>
            <input
              id="game-normal-price"
              name="normalPrice"
              type="number"
              min="0"
              step="0.01"
              value={form.normalPrice}
              onChange={handleChange}
              aria-invalid={Boolean(errors.normalPrice)}
              aria-errormessage={errors.normalPrice ? "normal-price-error" : undefined}
              aria-describedby={errors.normalPrice ? "normal-price-error" : undefined}
            />
            <FieldError id="normal-price-error">{errors.normalPrice}</FieldError>
          </div>

          <div className="form-group">
            <label htmlFor="game-sale-price">Актуальная цена (USD)</label>
            <input
              id="game-sale-price"
              name="salePrice"
              type="number"
              min="0"
              step="0.01"
              value={form.salePrice}
              onChange={handleChange}
              aria-invalid={Boolean(errors.salePrice)}
              aria-errormessage={errors.salePrice ? "sale-price-error" : undefined}
              aria-describedby={errors.salePrice ? "sale-price-error" : undefined}
            />
            <FieldError id="sale-price-error">{errors.salePrice}</FieldError>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="game-description">Описание *</label>
          <textarea
            id="game-description"
            name="description"
            rows={4}
            value={form.description}
            onChange={handleChange}
            aria-invalid={Boolean(errors.description)}
            aria-errormessage={errors.description ? "description-error" : undefined}
            aria-describedby={errors.description ? "description-error" : undefined}
            placeholder="Кратко опишите геймплей, атмосферу или особенности игры..."
          />
          <FieldError id="description-error">{errors.description}</FieldError>
        </div>

        <button type="submit" disabled={hasErrors}>Сохранить игру</button>
      </form>
    </section>
  );
}