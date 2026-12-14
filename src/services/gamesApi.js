const CUSTOM_GAMES_STORAGE_KEY = "gamevault_custom_games";

const FALLBACK_GAMES = [
  {
    id: "elden-ring",
    title: "Elden Ring",
    genre: "RPG",
    platform: "PC",
    rating: 4.9,
    releaseYear: 2022,
    developer: "FromSoftware",
    image:
      "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=800&q=80",
    description:
      "Масштабная ролевая игра в открытом мире Междуземья с напряжёнными боями, исследованием подземелий и свободой сборки персонажа.",
  },
  {
    id: "hades-ii",
    title: "Hades II",
    genre: "Action",
    platform: "PC",
    rating: 4.8,
    releaseYear: 2024,
    developer: "Supergiant Games",
    image:
      "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80",
    description:
      "Динамичный рогалик по мотивам древнегреческой мифологии с магией луны, быстрыми схватками и глубокой прогрессией.",
  },
  {
    id: "zelda-totk",
    title: "The Legend of Zelda: Tears of the Kingdom",
    genre: "Adventure",
    platform: "Switch",
    rating: 4.9,
    releaseYear: 2023,
    developer: "Nintendo EPD",
    image:
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80",
    description:
      "Приключение по небесным островам, поверхности Хайрула и подземным глубинам с физикой и конструированием механизмов.",
  },
  {
    id: "baldurs-gate-3",
    title: "Baldur's Gate 3",
    genre: "RPG",
    platform: "PC",
    rating: 4.9,
    releaseYear: 2023,
    developer: "Larian Studios",
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
    description:
      "Тактическая RPG по правилам D&D с вариативным сюжетом, живыми спутниками и пошаговыми сражениями.",
  },
  {
    id: "cyberpunk-2077",
    title: "Cyberpunk 2077: Phantom Liberty",
    genre: "Action",
    platform: "PS5",
    rating: 4.6,
    releaseYear: 2023,
    developer: "CD PROJEKT RED",
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80",
    description:
      "Сюжетный экшен-RPG в неоновом Найт-Сити со шпионским триллером, переработанной прокачкой и динамичной перестрелкой.",
  },
  {
    id: "stardew-valley",
    title: "Stardew Valley",
    genre: "Simulation",
    platform: "Switch",
    rating: 4.8,
    releaseYear: 2016,
    developer: "ConcernedApe",
    image:
      "https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?auto=format&fit=crop&w=800&q=80",
    description:
      "Уютный симулятор фермерской жизни и восстановления долины с рыбалкой, шахтами, крафтом и дружбой с жителями городка.",
  },
];

export function getCustomGames() {
  try {
    const raw = window.localStorage.getItem(CUSTOM_GAMES_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function normalizeCheapSharkDeal(deal, index) {
  const numericRating = Number(deal.metacriticScore)
    ? Number((Number(deal.metacriticScore) / 20).toFixed(1))
    : Number((4.1 + ((index * 7) % 9) * 0.1).toFixed(1));

  return {
    id: String(deal.gameID || deal.dealID || `game-${index}`),
    title: deal.title || "Без названия",
    genre: index % 2 === 0 ? "Action" : "RPG",
    platform: index % 3 === 0 ? "PS5" : "PC",
    rating: Math.min(5, Math.max(1, numericRating)),
    releaseYear: 2023,
    developer: "Каталог партнёра",
    image: deal.thumb || FALLBACK_GAMES[index % FALLBACK_GAMES.length].image,
    description:
      deal.normalPrice && deal.salePrice
        ? `Специальное предложение: текущая цена $${deal.salePrice} (обычная $${deal.normalPrice}).`
        : "Игра из каталога с подробной информацией, рейтингом и возможностью добавить в избранное.",
  };
}

export async function fetchGames({ signal } = {}) {
  const customGames = getCustomGames();

  try {
    const response = await fetch(
      "https://www.cheapshark.com/api/1.0/deals?pageSize=12&sortBy=Metacritic",
      { signal }
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) {
      return {
        games: [...customGames, ...FALLBACK_GAMES],
        source: "fallback",
      };
    }

    const apiGames = data.slice(0, 8).map(normalizeCheapSharkDeal);
    return {
      games: [...customGames, ...FALLBACK_GAMES, ...apiGames],
      source: "api+fallback",
    };
  } catch (error) {
    if (error?.name === "AbortError") {
      throw error;
    }

    return {
      games: [...customGames, ...FALLBACK_GAMES],
      source: "fallback",
      errorMessage: "Внешний API недоступен — загружен локальный каталог.",
    };
  }
}

export async function fetchGameById(id, { signal } = {}) {
  const { games } = await fetchGames({ signal });
  return games.find((game) => String(game.id) === String(id)) || null;
}