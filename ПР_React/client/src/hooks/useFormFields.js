// Повышенная сложность 2. Собственный хук: состояние и проверка полей формы в одной функции.
// Хук – обычная функция, имя которой начинается с use, и внутри нее вызываются другие хуки.

import { FEATURES } from "../features.js";
import { todo } from "../todo.js";

// Возвращает { values, errors, setValue, fill, validate }:
//   setValue("speed", "300") – новое значение поля и его проверка
//   fill(EXAMPLES.snow)      – все значения из примера, ошибки сбрасываются
//   validate()               – проверка всех полей; возвращает объект ошибок и показывает их
// Два вызова setValue подряд не должны терять друг друга: используйте функцию-обновление
//   setValues((current) => ({ ...current, [name]: text })).
export function useFormFields(initial, features = FEATURES) {
  todo("useFormFields: useState для values и errors, функции setValue, fill, validate");
}
