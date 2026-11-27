// Общая подготовка тестов. Файл готовый, менять его не нужно.

import "@testing-library/jest-dom/vitest"; // проверки вида expect(элемент).toBeInTheDocument()
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// После каждого теста убираем нарисованные компоненты и следы переключателя темы.
afterEach(() => {
  cleanup();
  localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
});
