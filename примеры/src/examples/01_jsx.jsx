export const title = "1. Разметка JSX";
export const about = "Фигурные скобки – выражение JavaScript внутри разметки. Атрибуты className и htmlFor вместо class и for. Один корневой элемент или фрагмент.";

const surface = { code: "snow", name: "снег и лед", probability: 0.732 };

export default function JsxDemo() {
  const percent = Math.round(surface.probability * 100);
  return (
    // Фрагмент <>...</>: два элемента рядом без лишней обертки в документе
    <>
      <p className="badge top">Покрытие: {surface.name}</p>
      <p>
        Вероятность: {percent} %. Выражение в скобках вычисляется: 2 + 2 = {2 + 2}.
        {" "}Условие: {percent > 50 ? "уверенный прогноз" : "неуверенный прогноз"}.
      </p>
      <label htmlFor="demo-speed">Скорость, км/ч </label>
      <input id="demo-speed" type="number" defaultValue={62} />
      <p className="muted">
        Попробуйте в консоли (F12): строка {"<b>жирный</b>"} выводится буквами, а не тегом. React вставляет текст
        как textContent, поэтому вывод в фигурных скобках безопасен.
      </p>
    </>
  );
}
