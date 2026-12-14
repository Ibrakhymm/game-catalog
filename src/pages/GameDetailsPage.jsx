import { useParams, Link } from "react-router-dom";

export function GameDetailsPage() {
  const { id } = useParams();

  return (
    <section>
      <h1>Детали игры #{id}</h1>
      <p>Подробная информация об игре и добавление в избранное.</p>
      <Link to="/games">Назад в каталог</Link>
    </section>
  );
}