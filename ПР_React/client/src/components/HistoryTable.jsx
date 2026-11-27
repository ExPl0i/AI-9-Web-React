// З4. Таблица истории прогнозов из массива в свойствах. Разметка – как в задании З3 занятия Т4.Б2.1:
//   <div class="table-wrap" tabindex="0" role="region" aria-label="Таблица истории прогнозов">
//     <table>
//       <caption>Последние прогнозы сервиса и ответы водителей</caption>
//       <thead><tr><th scope="col">Время</th> ... <th scope="col" class="num">Уверенность</th> ...</tr></thead>
//       <tbody>
//         <tr>
//           <th scope="row"><time datetime="2026-11-02T11:42:00">02.11, 11:42</time></th>
//           <td>снег и лед</td><td class="num">80 %</td><td>снег и лед</td>
//         </tr>
//       </tbody>
//     </table>
//   </div>

import { percent, shortTime, surfaceName } from "../format.js";
import { Todo } from "./Todo.jsx";

const HEADERS = ["Время", "Покрытие", "Уверенность", "Ответ водителя"];

// Свойство items – массив прогнозов в виде ответа сервера, новые сверху (пример – START_HISTORY в src/data.js).
export function HistoryTable({ items }) {
  // З4. Пустой массив – абзац <p className="details">Прогнозов пока нет</p> вместо таблицы.
  // З4. Заголовки – HEADERS.map, строки – items.map. Ключ строки – item.id, а не номер в массиве.
  //     Время: <time dateTime={item.created_at}>{shortTime(item.created_at)}</time>.
  //     Уверенность – вероятность выбранного покрытия: percent(item.probabilities[item.surface]).
  //     Ответ водителя: surfaceName(item.feedback) или «нет ответа», если feedback равен null.
  //     Атрибуты в JSX: tabIndex={0}, dateTime, className.
  //     Строку удобно вынести в отдельный компонент HistoryRow({ item }).
  return <Todo task="З4">таблица истории из {items.length} прогнозов</Todo>;
}
