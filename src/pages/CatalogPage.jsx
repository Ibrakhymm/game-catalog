import { useCallback, useEffect, useMemo, useState } from "react";
import { fetchGames } from "../services/gamesApi";
import { useAppContext } from "../context/useAppContext";
import { PageHeader } from "../components/PageHeader";
import { FilterControls } from "../components/FilterControls";
import { LoadingState } from "../components/LoadingState";
import { ErrorState } from "../components/ErrorState";
import { EmptyState } from "../components/EmptyState";
import { GameCard } from "../components/GameCard";

export function CatalogPage() {
  const { toggleFavorite, isFavorite } = useAppContext();

  const [games, setGames] = useState([]);
  const [status, setStatus] = useState("loading");
  const [notice, setNotice] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [selectedPlatform, setSelectedPlatform] = useState("all");
  const [sortBy, setSortBy] = useState("rating-desc");

  useEffect(() => {
    const controller = new AbortController();

    async function loadCatalog() {
      setStatus("loading");
      setNotice("");

      try {
        const result = await fetchGames({ signal: controller.signal });
        if (controller.signal.aborted) return;

        setGames(result.games || []);
        if (result.errorMessage) setNotice(result.errorMessage);
        setStatus("success");
      } catch (error) {
        if (error?.name === "AbortError" || controller.signal.aborted) return;
        setStatus("error");
        setNotice("Не удалось загрузить каталог игр. Попробуйте обновить страницу.");
      }
    }

    loadCatalog();
    return () => controller.abort();
  }, []);

  const genres = useMemo(() => {
    const unique = new Set(games.map((game) => game.genre).filter(Boolean));
    return ["all", ...Array.from(unique)];
  }, [games]);

  const platforms = useMemo(() => {
    const unique = new Set(games.map((game) => game.platform).filter(Boolean));
    return ["all", ...Array.from(unique)];
  }, [games]);

  const filteredGames = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = games.filter((game) => {
      const matchesQuery =
        !query ||
        game.title?.toLowerCase().includes(query) ||
        game.developer?.toLowerCase().includes(query);
      const matchesGenre =
        selectedGenre === "all" || game.genre === selectedGenre;
      const matchesPlatform =
        selectedPlatform === "all" || game.platform === selectedPlatform;

      return matchesQuery && matchesGenre && matchesPlatform;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === "rating-desc") return (b.rating || 0) - (a.rating || 0);
      if (sortBy === "rating-asc") return (a.rating || 0) - (b.rating || 0);
      if (sortBy === "title-asc") return (a.title || "").localeCompare(b.title || "");
      if (sortBy === "year-desc") return (b.releaseYear || 0) - (a.releaseYear || 0);
      return 0;
    });
  }, [games, searchQuery, selectedGenre, selectedPlatform, sortBy]);

  const handleResetFilters = useCallback(() => {
    setSearchQuery("");
    setSelectedGenre("all");
    setSelectedPlatform("all");
    setSortBy("rating-desc");
  }, []);

  const handleSearchChange = useCallback((event) => setSearchQuery(event.target.value), []);
  const handleGenreChange = useCallback((event) => setSelectedGenre(event.target.value), []);
  const handlePlatformChange = useCallback((event) => setSelectedPlatform(event.target.value), []);
  const handleSortChange = useCallback((event) => setSortBy(event.target.value), []);

  return (
    <section className="catalog-page" aria-labelledby="catalog-heading">
      <PageHeader>
        <PageHeader.Title id="catalog-heading">Каталог игр</PageHeader.Title>
        <PageHeader.Description>
          Ищите тайтлы по названию, фильтруйте по жанру и платформе и сохраняйте в избранное.
        </PageHeader.Description>
      </PageHeader>

      {notice && <div role="status" className="notice-banner">{notice}</div>}

      <FilterControls
        searchQuery={searchQuery}
        selectedGenre={selectedGenre}
        selectedPlatform={selectedPlatform}
        sortBy={sortBy}
        genres={genres}
        platforms={platforms}
        onSearchChange={handleSearchChange}
        onGenreChange={handleGenreChange}
        onPlatformChange={handlePlatformChange}
        onSortChange={handleSortChange}
        onReset={handleResetFilters}
      />

      <p className="results-count" aria-live="polite">
        Найдено игр: <strong>{filteredGames.length}</strong>
      </p>

      {status === "loading" && <LoadingState>Загрузка игр...</LoadingState>}
      {status === "error" && <ErrorState>{notice || "Произошла ошибка при загрузке."}</ErrorState>}

      {status === "success" && filteredGames.length === 0 && (
        <EmptyState action={<button type="button" onClick={handleResetFilters}>Сбросить фильтры</button>}>
          <p>По текущим фильтрам игры не найдены.</p>
        </EmptyState>
      )}

      {status === "success" && filteredGames.length > 0 && (
        <div className="games-grid">
          {filteredGames.map((game) => (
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