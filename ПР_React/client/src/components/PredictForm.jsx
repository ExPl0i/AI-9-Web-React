// З2–З3. Форма прогноза: три группы полей, построенные по описаниям признаков, и проверка до отправки.

import { BY_NAME, EXAMPLES, GROUPS, SURFACES } from "../features.js";
import { toFeatures } from "../format.js";
import { fieldError, validateAll } from "../validation.js";
import { FeatureField } from "./FeatureField.jsx";
import { Todo } from "./Todo.jsx";

// Поле ввода всегда хранит текст, поэтому числа примера превращаем в строки: 62 -> "62".
function asText(example) {
  return Object.fromEntries(Object.entries(example).map(([name, value]) => [name, String(value)]));
}

// Порядок полей на экране: сначала первая группа, затем вторая и третья.
const SCREEN_ORDER = GROUPS.flatMap((group) => group.names);

// Свойства:
//   onSubmit – функция (features), ее вызывают с 14 признаками, когда все поля верные
//   initial  – начальные значения полей (по умолчанию пример сухого асфальта)
export function PredictForm({ onSubmit, initial = EXAMPLES.dry }) {
  // З3. Сейчас значения и ошибки – обычные переменные. Попробуйте ввести число в поле:
  //     переменная меняется, а поле – нет, потому что React не знает, что нужно показать компонент заново.
  //     Замените обе переменные состоянием useState (импорт: import { useState } from "react").
  let values = asText(initial);
  let errors = {};

  function handleChange(name, text) {
    // З3. Новый объект значений через setValues({ ...values, [name]: text })
    //     и проверка поля сразу при вводе: fieldError(BY_NAME[name], text) в объект ошибок.
    values = { ...values, [name]: text };
  }

  function fillExample(code) {
    // З3. Все значения из примера EXAMPLES[code] (через asText) и пустой объект ошибок.
    values = asText(EXAMPLES[code]);
  }

  function handleSubmit(event) {
    event.preventDefault(); // без этого браузер отправит форму сам и перезагрузит страницу (Т4.Б2.2)
    // З3. Перед отправкой: validateAll(values) – показать ошибки, а при ошибке перевести фокус
    //     на первое неверное поле в порядке SCREEN_ORDER (event.currentTarget.elements[имя].focus())
    //     и не вызывать onSubmit.
    onSubmit(toFeatures(values));
  }

  return (
    // noValidate: проверку делает наш код, иначе браузер остановит отправку раньше и покажет свои подсказки
    <form id="predict-form" className="panel" aria-labelledby="form-title" noValidate onSubmit={handleSubmit}>
      <h2 id="form-title">Показания датчиков</h2>

      <div className="examples" role="group" aria-label="Заполнить примером">
        <span>Заполнить примером:</span>
        {Object.entries(SURFACES).map(([code, name]) => (
          <button key={code} type="button" onClick={() => fillExample(code)}>{name}</button>
        ))}
      </div>

      {/* З2. Группы полей методом map по GROUPS: <fieldset key=...> с <legend>,
              внутри – FeatureField для каждого имени из group.names
              (feature={BY_NAME[name]}, value={values[name]}, error={errors[name] ?? null}, onChange={handleChange}). */}
      <Todo task="З2">три группы полей из GROUPS</Todo>

      <button type="submit" className="primary">Получить прогноз</button>
    </form>
  );
}
