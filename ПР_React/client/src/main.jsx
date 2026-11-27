// Точка входа: React рисует компонент App внутри элемента <div id="root"> из index.html.
// Файл готовый, менять его не нужно.

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.jsx";
import "./style.css"; // стили из Т4.Б2.1: Vite подключит их к странице сам

// StrictMode в режиме разработки дважды вызывает компоненты и находит в них побочные действия.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
