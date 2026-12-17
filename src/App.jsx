import { useEffect, useState } from "react";
import ProductList from "./ProductList.jsx";
import ProductSearch from "./ProductSearch.jsx";
import Catalog from "./Catalog.jsx";
import CorsProbe from "./CorsProbe.jsx";

const VIEWS = [
  { id: "list", label: "Список" },
  { id: "search", label: "Пошук" },
  { id: "form", label: "Форма" },
  { id: "cors", label: "CORS" },
];

const HINTS = {
  list:
    "Сервер: npm run server:race. Поки йде запит – «Loading…». Зупиніть сервер і оновіть сторінку: з'явиться помилка. У Network перший запит скасований через StrictMode.",
  search:
    "Швидко наберіть lamp. Коротший запит сервер затримує довше, тож стара відповідь приходить пізніше і не затирає результат. Зупиніть сервер – з'явиться повідомлення про помилку.",
  form:
    "Додайте товар. Кнопка блокується на час POST, список доповнюється без нового завантаження. Порожня ціна стане 0: так Number(\"\") працює в коді з конспекту.",
  cors:
    "Кнопка б'є прямо в http://localhost:3000, повз проксі. У консолі – CORS, на екрані Failed to fetch. Список на попередній вкладці читає той самий API через /api.",
};

function readView() {
  const id = window.location.hash.replace("#", "");
  return VIEWS.some((view) => view.id === id) ? id : "list";
}

export default function App() {
  const [view, setView] = useState(readView);
  useEffect(() => {
fetch("http://localhost:3000/api/products")
  .then(response => response.json())
  .then(data => console.log(data))
  }, []);

  useEffect(() => {
    const onHash = () => setView(readView());
    window.addEventListener("hashchange", onHash);
    if (!window.location.hash) window.location.hash = "list";
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <>
      <header>
        <p className="kicker">Спринт 9</p>
        <h1>Node.js і AJAX</h1>
        <nav>
          {VIEWS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={view === item.id ? "page" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <p className="hint">{HINTS[view]}</p>
        <div className="stage">
          {view === "list" && <ProductList />}
          {view === "search" && <ProductSearch />}
          {view === "form" && <Catalog />}
          {view === "cors" && <CorsProbe />}
        </div>
      </main>
    </>
  );
}
