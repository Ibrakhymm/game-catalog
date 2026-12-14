import { Link } from "react-router-dom";

export function HomePage() {
  return (
    <section>
      <h1>Каталог видеоигр и подборок</h1>
      <p>Находите игры по жанрам, платформам и рейтингам, сохраняйте избранное и предлагайте новые тайтлы.</p>
      <Link to="/games">Перейти в каталог</Link>
    </section>
  );
}