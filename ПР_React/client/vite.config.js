// Настройки Vite (сервер разработки и сборка) и Vitest (тесты). Файл готовый.

import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],             // разметка JSX и быстрое обновление компонентов без перезагрузки страницы
  server: {
    host: "127.0.0.1",
    port: 5173,                   // адрес сервера разработки: http://127.0.0.1:5173/
    strictPort: true,             // если порт занят, сообщить об этом, а не брать соседний
    proxy: {
      // Пригодится в Т4.Б2.4: запросы /api/... уйдут на сервис FastAPI на порту 8000
      "/api": "http://127.0.0.1:8000",
    },
  },
  test: {
    environment: "jsdom",         // дерево документа без браузера
    setupFiles: ["./tests/setup.js"],
    include: ["tests/z*.test.jsx"],
  },
});
