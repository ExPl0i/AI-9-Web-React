// З2. Одно поле формы: подпись, поле ввода или список и место для ошибки.
// Разметка повторяет Т4.Б2.1:
//   <div class="field">
//     <label for="speed">Скорость, км/ч</label>
//     <input id="speed" name="speed" type="number" min="0" max="200" step="0.1" required
//            aria-describedby="error-speed">
//     <p class="field-error" id="error-speed"></p>
//   </div>

import { Todo } from "./Todo.jsx";

// Свойства:
//   feature  – описание признака из features.js: { name, label, type, min, max, step } или { ..., options }
//   value    – текущий текст поля (строка): поле управляемое, его значение хранит состояние формы
//   error    – текст ошибки или null
//   onChange – функция (name, text), ее вызывают при каждом изменении поля
export function FeatureField({ feature, value, error = null, onChange }) {
  // З2. for -> htmlFor; у поля value={value} и onChange={(event) => onChange(feature.name, event.target.value)}.
  // З2. type "number" – <input type="number"> с min, max, step, required;
  //     type "choice" – <select> с вариантами из feature.options (Object.entries(...).map, ключ – значение).
  // З2. aria-invalid="true" только при ошибке (иначе undefined), текст ошибки – в p.field-error.
  return <Todo task="З2">FeatureField «{feature.label}»</Todo>;
}
