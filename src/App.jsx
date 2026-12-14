import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { CatalogPage } from "./pages/CatalogPage";
import { GameDetailsPage } from "./pages/GameDetailsPage";
import { FavoritesPage } from "./pages/FavoritesPage";
import { SubmitGamePage } from "./pages/SubmitGamePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import "./App.css";

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/games" element={<CatalogPage />} />
            <Route path="/games/:id" element={<GameDetailsPage />} />
            <Route path="/favorites" element={<FavoritesPage />} />
            <Route path="/submit" element={<SubmitGamePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}