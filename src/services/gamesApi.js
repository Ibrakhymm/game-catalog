const CUSTOM_GAMES_STORAGE_KEY = "gamevault_custom_games";

export const FALLBACK_GAMES = [
  {
    id: "elden-ring",
    title: "Elden Ring",
    genre: "RPG",
    platform: "PC",
    rating: 4.9,
    releaseYear: 2022,
    developer: "FromSoftware",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg",
    normalPrice: 59.99,
    salePrice: 29.99,
    description:
      "Большое ролевое приключение в открытом мире Междуземья с сложными боями, тайными подземельями и широкой свободой для сборки персонажа.",
  },
  {
    id: "baldurs-gate-3",
    title: "Baldur's Gate 3",
    genre: "RPG",
    platform: "PC",
    rating: 4.9,
    releaseYear: 2023,
    developer: "Larian Studios",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/header.jpg",
    normalPrice: 59.99,
    salePrice: 44.99,
    description:
      "Тактическая ролевая игра по правилам D&D с разветвленным сюжетом, живыми спутниками и пошаговыми сражениями на изометрической карте.",
  },
  {
    id: "hades",
    title: "Hades",
    genre: "Roguelike",
    platform: "Switch",
    rating: 4.8,
    releaseYear: 2020,
    developer: "Supergiant Games",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1145360/header.jpg",
    normalPrice: 24.99,
    salePrice: 14.99,
    description:
      "Быстрый рогалик о побеге из царства Аида с яростными битвами, дарами олимпийских богов и постоянно развивающейся историей.",
  },
  {
    id: "cyberpunk-2077",
    title: "Cyberpunk 2077",
    genre: "Action RPG",
    platform: "PS5",
    rating: 4.6,
    releaseYear: 2020,
    developer: "CD PROJEKT RED",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg",
    normalPrice: 59.99,
    salePrice: 29.99,
    description:
      "Ролевая история в неоновом Найт-Сити с боевыми улучшениями, свободой выбора и кинематографичным сюжетом о судьбе Ви.",
  },
  {
    id: "stardew-valley",
    title: "Stardew Valley",
    genre: "Simulation",
    platform: "PC",
    rating: 4.8,
    releaseYear: 2016,
    developer: "ConcernedApe",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/413150/header.jpg",
    normalPrice: 14.99,
    salePrice: 9.99,
    description:
      "Уютный фермерский симулятор о восстановлении долины с рыбалкой, шахтами, крафтом, дружбой и сезонными праздниками.",
  },
  {
    id: "disco-elysium",
    title: "Disco Elysium – The Final Cut",
    genre: "Adventure RPG",
    platform: "PC",
    rating: 4.7,
    releaseYear: 2019,
    developer: "ZA/UM",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/632470/header.jpg",
    normalPrice: 39.99,
    salePrice: 19.99,
    description:
      "Нарративная ролевая детективная история с нестандартными навыками персонажа, насыщенными диалогами и выбором идеологии.",
  },
  {
    id: "hollow-knight",
    title: "Hollow Knight",
    genre: "Metroidvania",
    platform: "Xbox",
    rating: 4.8,
    releaseYear: 2017,
    developer: "Team Cherry",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/367520/header.jpg",
    normalPrice: 14.99,
    salePrice: 7.49,
    description:
      "Трогательное двухмерное приключение по мрачному подземному королевству с точным управлением, исследованиями и сложными босами.",
  },
  {
    id: "red-dead-redemption-2",
    title: "Red Dead Redemption 2",
    genre: "Action Adventure",
    platform: "PC",
    rating: 4.9,
    releaseYear: 2018,
    developer: "Rockstar Games",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg",
    normalPrice: 59.99,
    salePrice: 19.99,
    description:
      "Эпическое приключение о банде Дикого Запада с живой открытой местностью, сюжетными квестами и продуманным миром.",
  },
  {
    id: "celeste",
    title: "Celeste",
    genre: "Platformer",
    platform: "Switch",
    rating: 4.7,
    releaseYear: 2018,
    developer: "Maddy Makes Games",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/504230/header.jpg",
    normalPrice: 19.99,
    salePrice: 4.99,
    description:
      "Точная платформенная история о восхождении на гору Селеста с сложными испытаниями и бережным сюжетом о преодолении тревоги.",
  },
  {
    id: "god-of-war",
    title: "God of War",
    genre: "Action Adventure",
    platform: "PC",
    rating: 4.8,
    releaseYear: 2018,
    developer: "Santa Monica Studio",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1593500/header.jpg",
    normalPrice: 49.99,
    salePrice: 19.99,
    description:
      "Крупномасштабное приключение Кратоса и Атрея по мирам скандинавской мифологии с тесным боем и запоминающимся сюжетом.",
  },
  {
    id: "mass-effect-legendary-edition",
    title: "Mass Effect Legendary Edition",
    genre: "Sci-Fi RPG",
    platform: "Xbox",
    rating: 4.8,
    releaseYear: 2021,
    developer: "BioWare",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1328670/header.jpg",
    normalPrice: 59.99,
    salePrice: 5.99,
    description:
      "Обновленная трилогия коммандера Шепарда о спасении галактики с кинематографичным сюжетом и выбором союзников.",
  },
  {
    id: "the-witcher-3",
    title: "The Witcher 3: Wild Hunt",
    genre: "Open World RPG",
    platform: "PS5",
    rating: 4.9,
    releaseYear: 2015,
    developer: "CD PROJEKT RED",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg",
    normalPrice: 39.99,
    salePrice: 9.99,
    description:
      "Ролевая эпопея о ведьмаке Геральте: охота на чудовищ, сложные выборы и масштабный мир Северных королевств.",
  },
  {
    id: "portal-2",
    title: "Portal 2",
    genre: "Puzzle Platformer",
    platform: "PC",
    rating: 4.9,
    releaseYear: 2011,
    developer: "Valve",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/620/header.jpg",
    normalPrice: 9.99,
    salePrice: 1.99,
    description:
      "Головоломки с портальной пушкой, остроумные реплики и совместное прохождение в лаборатории Aperture.",
  },
  {
    id: "hades-ii",
    title: "Hades II",
    genre: "Action Roguelike",
    platform: "PC",
    rating: 4.7,
    releaseYear: 2024,
    developer: "Supergiant Games",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1145350/header.jpg",
    normalPrice: 29.99,
    salePrice: 29.99,
    description:
      "Рогалик о Мелиной и магии мифологической ночи с динамичными боями и новым набором способностей.",
  },
  {
    id: "sekiro",
    title: "Sekiro: Shadows Die Twice",
    genre: "Action",
    platform: "PC",
    rating: 4.8,
    releaseYear: 2019,
    developer: "FromSoftware",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/814380/header.jpg",
    normalPrice: 59.99,
    salePrice: 29.99,
    description:
      "Высокоточный экшен о воине-синоби в феодальной Японии с парированиями, вертикальным перемещением и жесткими дуэлями.",
  },
  {
    id: "terraria",
    title: "Terraria",
    genre: "Sandbox Adventure",
    platform: "PC",
    rating: 4.8,
    releaseYear: 2011,
    developer: "Re-Logic",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/105600/header.jpg",
    normalPrice: 9.99,
    salePrice: 4.99,
    description:
      "Двухмерный песочница-приключение с строительством, исследованием подземелий и сотнями вариантов снаряжения.",
  },
  {
    id: "minecraft",
    title: "Minecraft",
    genre: "Sandbox",
    platform: "PC",
    rating: 4.9,
    releaseYear: 2011,
    developer: "Mojang Studios",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1226490/header.jpg",
    normalPrice: 29.99,
    salePrice: 29.99,
    description:
      "Блоковый мир для строительства, выживания и исследований в одиночку или вместе с друзьями.",
  },
  {
    id: "the-forest",
    title: "The Forest",
    genre: "Survival Horror",
    platform: "PC",
    rating: 4.6,
    releaseYear: 2018,
    developer: "Endnight Games",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/242760/header.jpg",
    normalPrice: 19.99,
    salePrice: 7.99,
    description:
      "Выживание на загадочном острове с строительством убежища, исследованием пещер и столкновениями с мутантами.",
  },
  {
    id: "sons-of-the-forest",
    title: "Sons of the Forest",
    genre: "Survival",
    platform: "PC",
    rating: 4.5,
    releaseYear: 2024,
    developer: "Endnight Games",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1326470/header.jpg",
    normalPrice: 29.99,
    salePrice: 24.99,
    description:
      "Современный симулятор выживания в опасной глуши с сезонной погодой, напарником-компаньоном и продуманным строительством.",
  },
  {
    id: "factorio",
    title: "Factorio",
    genre: "Strategy",
    platform: "PC",
    rating: 4.9,
    releaseYear: 2020,
    developer: "Wube Software",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/427520/header.jpg",
    normalPrice: 35.0,
    salePrice: 31.49,
    description:
      "Стратегия автоматизации производства с конвейерами, логистикой, исследованием технологий и обороной заводской базы.",
  },
  {
    id: "civilization-vi",
    title: "Sid Meier's Civilization VI",
    genre: "Turn-Based Strategy",
    platform: "Switch",
    rating: 4.6,
    releaseYear: 2016,
    developer: "Firaxis Games",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/289070/header.jpg",
    normalPrice: 59.99,
    salePrice: 5.99,
    description:
      "Пошаговая стратегия развития цивилизации от древности до космической эры с дипломатией, наукой и культурой.",
  },
  {
    id: "total-war-warhammer-iii",
    title: "Total War: WARHAMMER III",
    genre: "Grand Strategy",
    platform: "PC",
    rating: 4.4,
    releaseYear: 2022,
    developer: "Creative Assembly",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1142710/header.jpg",
    normalPrice: 59.99,
    salePrice: 29.99,
    description:
      "Масштабная пошагово-релевантная стратегия с фэнтезийными армиями, магией и огромными сражениями в реальном времени.",
  },
  {
    id: "forza-horizon-5",
    title: "Forza Horizon 5",
    genre: "Racing",
    platform: "Xbox",
    rating: 4.8,
    releaseYear: 2021,
    developer: "Playground Games",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1551360/header.jpg",
    normalPrice: 59.99,
    salePrice: 29.99,
    description:
      "Открытый гоночный фестиваль в Мексике с сотнями автомобилей, динамической погодой и разнообразными событиями.",
  },
  {
    id: "dirt-rally-2",
    title: "Dirt Rally 2.0",
    genre: "Rally Racing",
    platform: "PS5",
    rating: 4.5,
    releaseYear: 2019,
    developer: "Codemasters",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/690790/header.jpg",
    normalPrice: 59.99,
    salePrice: 5.99,
    description:
      "Точный раллийный симулятор по сложным трассам и разным покрытиям с реалистичной управляемостью и настройкой машин.",
  },
  {
    id: "rocket-league",
    title: "Rocket League",
    genre: "Sports",
    platform: "PC",
    rating: 4.7,
    releaseYear: 2015,
    developer: "Psyonix",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/252950/header.jpg",
    normalPrice: 0.0,
    salePrice: 0.0,
    description:
      "Командный футбольный матч с реактивными автомобилями, динамичными трюками и соревновательными режимами.",
  },
  {
    id: "fifa-23",
    title: "EA SPORTS FC 24",
    genre: "Sports",
    platform: "PS5",
    rating: 4.3,
    releaseYear: 2023,
    developer: "EA Vancouver",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2195250/header.jpg",
    normalPrice: 69.99,
    salePrice: 13.99,
    description:
      "Современный футбольный симулятор с клубами со всего мира, карьерами игроков и онлайн-матчами.",
  },
  {
    id: "control-ultimate-edition",
    title: "Control Ultimate Edition",
    genre: "Action Adventure",
    platform: "Xbox",
    rating: 4.6,
    releaseYear: 2020,
    developer: "Remedy Entertainment",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/870780/header.jpg",
    normalPrice: 39.99,
    salePrice: 11.99,
    description:
      "Сверхъестественный экшен о загадочном бюро и телекинетических способностях Джесси Фейден.",
  },
  {
    id: "alan-wake-2",
    title: "Alan Wake 2",
    genre: "Psychological Horror",
    platform: "PC",
    rating: 4.7,
    releaseYear: 2023,
    developer: "Remedy Entertainment",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1894530/header.jpg",
    normalPrice: 59.99,
    salePrice: 35.99,
    description:
      "Психологический хоррор о переплетенных историях писателя и агента ФБР в таинственном городке Брайт-Фоллс.",
  },
  {
    id: "resident-evil-4",
    title: "Resident Evil 4",
    genre: "Survival Horror",
    platform: "PC",
    rating: 4.8,
    releaseYear: 2023,
    developer: "CAPCOM",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/2050650/header.jpg",
    normalPrice: 39.99,
    salePrice: 19.99,
    description:
      "Современная переосмысленная история спасения Эшли в испанской глубинке с напряженным боем и атмосферой угрозы.",
  },
  {
    id: "dead-cells",
    title: "Dead Cells",
    genre: "Roguelite",
    platform: "Switch",
    rating: 4.7,
    releaseYear: 2018,
    developer: "Motion Twin",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/588650/header.jpg",
    normalPrice: 24.99,
    salePrice: 12.49,
    description:
      "Быстрый рогалайт-платформер с меняющимися замковыми уровнями и плавной системой ближнего боя.",
  },
  {
    id: "ori-will-of-the-wisps",
    title: "Ori and the Will of the Wisps",
    genre: "Metroidvania",
    platform: "Xbox",
    rating: 4.8,
    releaseYear: 2020,
    developer: "Moon Studios",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1057090/header.jpg",
    normalPrice: 29.99,
    salePrice: 7.49,
    description:
      "Эмоциональное платформенное приключение в красочном лесу с плавным движением, музыкой и запоминающимися сражениями.",
  },
  {
    id: "cuphead",
    title: "Cuphead",
    genre: "Run & Gun",
    platform: "PC",
    rating: 4.6,
    releaseYear: 2017,
    developer: "Studio MDHR",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/268910/header.jpg",
    normalPrice: 19.99,
    salePrice: 3.99,
    description:
      "Рукописный платформенный экшен в стиле 1930-х с сложными боссами, стрельбой и кооперативным прохождением.",
  },
  {
    id: "undertale",
    title: "Undertale",
    genre: "Indie RPG",
    platform: "PC",
    rating: 4.8,
    releaseYear: 2015,
    developer: "tobyfox",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/391540/header.jpg",
    normalPrice: 9.99,
    salePrice: 2.49,
    description:
      "Необычная инди-RPG с юмором, нестандартным боем и решениями о том, как общаться с чудовищами Подземья.",
  },
  {
    id: "hollow-knight-silksong",
    title: "Hollow Knight: Silksong",
    genre: "Metroidvania",
    platform: "PC",
    rating: 4.6,
    releaseYear: 2025,
    developer: "Team Cherry",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1030300/header.jpg",
    normalPrice: 19.99,
    salePrice: 19.99,
    description:
      "Продолжение приключений в мире насекомых о Хорнет с быстрыми квестами, мастерством и исследованием нового королевства.",
  },
  {
    id: "hogwarts-legacy",
    title: "Hogwarts Legacy",
    genre: "Fantasy RPG",
    platform: "PS5",
    rating: 4.5,
    releaseYear: 2023,
    developer: "Avalanche Software",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/990080/header.jpg",
    normalPrice: 69.99,
    salePrice: 20.99,
    description:
      "Ролевое приключение в волшебном мире XIX века с заклинаниями, исследованием замка и собственным героем.",
  },
  {
    id: "starfield",
    title: "Starfield",
    genre: "Space RPG",
    platform: "Xbox",
    rating: 4.2,
    releaseYear: 2023,
    developer: "Bethesda Game Studios",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1716740/header.jpg",
    normalPrice: 69.99,
    salePrice: 34.99,
    description:
      "Космическая ролевая игра о исследовании систем, постройке корабля и создании собственного отрядного сюжета.",
  },
  {
    id: "outer-wilds",
    title: "Outer Wilds",
    genre: "Space Adventure",
    platform: "PC",
    rating: 4.8,
    releaseYear: 2019,
    developer: "Mobius Digital",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/753640/header.jpg",
    normalPrice: 24.99,
    salePrice: 8.74,
    description:
      "Исследовательское приключение в миниатюрной солнечной системе со временным циклом и загадками древней цивилизации.",
  },
  {
    id: "subnautica",
    title: "Subnautica",
    genre: "Ocean Survival",
    platform: "Xbox",
    rating: 4.8,
    releaseYear: 2018,
    developer: "Unknown Worlds",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/264710/header.jpg",
    normalPrice: 29.99,
    salePrice: 9.99,
    description:
      "Выживание под водой на чужой планете с исследованием экосистем, постройкой техники и глубоководными пещерами.",
  },
  {
    id: "cities-skylines-ii",
    title: "Cities: Skylines II",
    genre: "City Builder",
    platform: "PC",
    rating: 4.2,
    releaseYear: 2023,
    developer: "Colossal Order",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/949230/header.jpg",
    normalPrice: 49.99,
    salePrice: 24.99,
    description:
      "Глубокий градостроительный симулятор с городской транспортной сетью, экономикой и изменяющимся по сезонам ландшафтом.",
  },
  {
    id: "frostpunk-2",
    title: "Frostpunk 2",
    genre: "Survival Strategy",
    platform: "PC",
    rating: 4.5,
    releaseYear: 2024,
    developer: "11 bit studios",
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/1601580/header.jpg",
    normalPrice: 44.99,
    salePrice: 35.99,
    description:
      "Стратегия выживания большого города в вечной зиме с политическими фракциями, дефицитом ресурсов и тяжелыми решениями.",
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
  const title = (deal.title || "Без названия").trim();
  const normalizedTitle = title.toLowerCase();
  const knownGame = FALLBACK_GAMES.find((game) => {
    const fallbackTitle = game.title.toLowerCase();
    return normalizedTitle === fallbackTitle;
  });

  const numericRating = Number(deal.metacriticScore)
    ? Number((Number(deal.metacriticScore) / 20).toFixed(1))
    : Number((4.1 + ((index * 7) % 9) * 0.1).toFixed(1));

  const normalPrice = Number.parseFloat(deal.normalPrice);
  const salePrice = Number.parseFloat(deal.salePrice);
  const formattedNormal = Number.isFinite(normalPrice) ? normalPrice : 29.99;
  const formattedSale = Number.isFinite(salePrice) ? salePrice : formattedNormal;

  return {
    id: String(deal.gameID || deal.dealID || `partner-game-${index}`),
    title: knownGame?.title || title,
    genre: knownGame?.genre || (index % 2 === 0 ? "Action" : "RPG"),
    platform: knownGame?.platform || (index % 3 === 0 ? "PS5" : "PC"),
    rating: knownGame?.rating || Math.min(5, Math.max(1, numericRating)),
    releaseYear: knownGame?.releaseYear || null,
    developer: knownGame?.developer || "Каталог партнёра",
    image: knownGame?.image || deal.thumb || "/game-fallback.svg",
    normalPrice: knownGame?.normalPrice || formattedNormal,
    salePrice: knownGame?.salePrice || formattedSale,
    description: knownGame?.description ||
      (formattedNormal > formattedSale
        ? `Специальное предложение: актуальная цена $${formattedSale.toFixed(2)}, обычная цена $${formattedNormal.toFixed(2)}.`
        : `Игра из каталога партнёра с актуальной ценой $${formattedSale.toFixed(2)} и возможностью добавить в избранное.`),
  };
}

function uniqueGames(games) {
  const seen = new Set();

  return games.filter((game) => {
    const normalizedTitle = game.title?.trim().toLowerCase();
    if (!normalizedTitle || seen.has(normalizedTitle)) return false;
    seen.add(normalizedTitle);
    return true;
  });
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
        games: uniqueGames([...customGames, ...FALLBACK_GAMES]),
        source: "fallback",
      };
    }

    const apiGames = data.slice(0, 12).map(normalizeCheapSharkDeal);
    return {
      games: uniqueGames([...customGames, ...FALLBACK_GAMES, ...apiGames]),
      source: "api+fallback",
    };
  } catch (error) {
    if (error?.name === "AbortError") {
      throw error;
    }

    return {
      games: uniqueGames([...customGames, ...FALLBACK_GAMES]),
      source: "fallback",
      errorMessage: "Внешний API недоступен — загружен локальный каталог.",
    };
  }
}

export async function fetchGameById(id, { signal } = {}) {
  const { games } = await fetchGames({ signal });
  return games.find((game) => String(game.id) === String(id)) || null;
}