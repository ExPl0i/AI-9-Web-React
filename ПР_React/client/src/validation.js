// Готовый модуль: проверка значений полей формы до отправки. Менять его не нужно.
// Тексты ошибок совпадают с ответами сервера (код 422), поэтому пользователь видит одинаковые сообщения,
// кто бы ни нашел ошибку: страница или сервер.

import { FEATURES } from "./features.js";

// Ошибка одного поля или null, если значение верное. raw – текст из поля формы.
//   fieldError(BY_NAME.speed, "300") -> "значение вне диапазона: от 0 до 200"
//   fieldError(BY_NAME.speed, "")    -> "поле обязательно"
//   fieldError(BY_NAME.speed, "62")  -> null
export function fieldError(feature, raw) {
  const text = String(raw ?? "").trim();
  if (text === "") {
    return "поле обязательно";
  }
  if (feature.type !== "number") {
    const allowed = Object.keys(feature.options);
    return allowed.includes(text) ? null : `допустимые значения: ${allowed.join(", ")}`;
  }
  const value = Number(text.replace(",", "."));
  if (!Number.isFinite(value)) {
    return "значение должно быть числом";
  }
  if (value < feature.min || value > feature.max) {
    return `значение вне диапазона: от ${feature.min} до ${feature.max}`;
  }
  return null;
}

// Ошибки всех полей: объект { имя: текст ошибки } только для неверных полей. Пустой объект – ошибок нет.
//   validateAll({ speed: "300", ... }) -> { speed: "значение вне диапазона: от 0 до 200" }
export function validateAll(values, features = FEATURES) {
  const errors = {};
  for (const feature of features) {
    const message = fieldError(feature, values[feature.name]);
    if (message !== null) {
      errors[feature.name] = message;
    }
  }
  return errors;
}
