// Повышенная сложность 1. Переключатель темной темы с запоминанием выбора.
// Цвета темной темы уже есть в style.css: правило :root[data-theme="dark"].

import { Todo } from "./Todo.jsx";

// Подсказки (подробно – в ЗАДАНИЯ.md):
//   – кнопка <button type="button" className="theme-toggle" aria-pressed={...}>Темная тема</button>;
//   – состояние theme: "light" или "dark", начальное – из localStorage (ключ "pokrytie-theme"),
//     иначе из системной настройки window.matchMedia("(prefers-color-scheme: dark)");
//   – после изменения темы: document.documentElement.dataset.theme = theme и запись в localStorage.
//     Для этого есть хук useEffect(() => { ... }, [theme]) – он вызывается после показа компонента.
export function ThemeToggle() {
  return <Todo task="повышенная сложность 1">ThemeToggle</Todo>;
}
