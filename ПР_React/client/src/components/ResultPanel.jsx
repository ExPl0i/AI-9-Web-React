// З1. Раздел «Результат»: итог прогноза, четыре столбика вероятностей и строка о модели.

import { details, probabilityRows, summary } from "../format.js";
import { ProbabilityBar } from "./ProbabilityBar.jsx";
import { Todo } from "./Todo.jsx";

// Свойство result – ответ сервера на прогноз (вид – в src/data.js, EXAMPLE_RESPONSE) или null, пока прогноза нет.
export function ResultPanel({ result }) {
  return (
    <section id="result" className="panel" aria-labelledby="result-title">
      <h2 id="result-title">Результат</h2>
      {/* З1. Абзац <p id="summary" aria-live="polite">: «Прогноза пока нет», если result равен null,
              иначе summary(result).
          З1. Если прогноз есть: список <ul id="bars" className="bars"> из ProbabilityBar
              (probabilityRows(result.probabilities).map, ключ – код покрытия, top у первого)
              и абзац <p id="details" className="details"> с details(result). */}
      <Todo task="З1">итог, столбики ProbabilityBar и строка о модели</Todo>
    </section>
  );
}
