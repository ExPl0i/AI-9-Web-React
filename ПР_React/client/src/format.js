// Готовый модуль из занятия Т4.Б2.2 (задание З2): оформление ответа сервера и данных формы.
// Менять его не нужно.

import { FEATURES, SURFACES } from "./features.js";

// Вероятность от 0 до 1 – строка с процентами и десятичной запятой:
//   percent(0.8) -> "80 %",   percent(0.125, 1) -> "12,5 %"
export function percent(p, digits = 0) {
  return `${(p * 100).toFixed(digits).replace(".", ",")} %`;
}

// Код покрытия – название на русском языке. Неизвестный код не ломает страницу:
//   surfaceName("snow") -> "снег и лед",   surfaceName("lava") -> "неизвестное покрытие (lava)"
export function surfaceName(code) {
  return SURFACES[code] ?? `неизвестное покрытие (${code})`;
}

// Строки для столбиков вероятностей, от самой вероятной к самой маловероятной:
//   probabilityRows({ dry: 0.1, snow: 0.9 })
//   -> [{ code: "snow", name: "снег и лед", text: "90 %", width: "90%" },
//       { code: "dry", name: "сухой асфальт", text: "10 %", width: "10%" }]
// Исходный объект не меняется: Object.entries создает новый массив пар, и sort переставляет только его.
export function probabilityRows(probabilities) {
  return Object.entries(probabilities)
    .sort((a, b) => b[1] - a[1])
    .map(([code, p]) => ({ code, name: surfaceName(code), text: percent(p), width: `${Math.round(p * 100)}%` }));
}

// Короткая строка итога по ответу POST /api/predict:
//   summary({ surface: "snow", probabilities: { ..., snow: 0.8 } }) -> "Покрытие: снег и лед (80 %)"
export function summary(response) {
  const { surface, probabilities } = response;
  return `Покрытие: ${surfaceName(surface)} (${percent(probabilities[surface])})`;
}

// Служебная строка о модели. Если полей нет, берутся значения по умолчанию:
//   details({ model_version: "заглушка-1", elapsed_ms: 2.37 }) -> "модель заглушка-1, 2,4 мс"
//   details({}) -> "модель неизвестна, 0 мс"
export function details(response) {
  const { model_version: version = "неизвестна", elapsed_ms: ms = 0 } = response;
  return `модель ${version}, ${String(Math.round(ms * 10) / 10).replace(".", ",")} мс`;
}

// Значения полей формы (все – строки) превращает в объект признаков для сервера.
// Числовые признаки – числа, признаки-выборы – строки как есть. Пустое поле – null:
// Number("") равно 0, и без этой проверки пустое поле молча превратилось бы в ноль.
//   toFeatures({ speed: "54,5", wipers: "вкл", humidity: "" }) -> { speed: 54.5, wipers: "вкл", humidity: null, ... }
export function toFeatures(values) {
  return Object.fromEntries(
    FEATURES.map(({ name, type }) => {
      const text = (values[name] ?? "").trim();
      if (type !== "number") {
        return [name, text === "" ? null : text];
      }
      return [name, text === "" ? null : Number(text.replace(",", "."))];
    }),
  );
}

// Время из ответа сервера в коротком виде для таблицы истории:
//   shortTime("2026-11-02T11:42:00") -> "02.11, 11:42"
export function shortTime(iso) {
  const [date, clock] = iso.split("T");
  const [, month, day] = date.split("-");
  return `${day}.${month}, ${clock.slice(0, 5)}`;
}
