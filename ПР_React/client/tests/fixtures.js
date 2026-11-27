// Данные для тестов. Те же, что в src/data.js: ответ сервера на прогноз и шесть прогнозов истории.

export { EXAMPLE_RESPONSE as RESPONSE, START_HISTORY as HISTORY } from "../src/data.js";

// Сообщения React об ошибках в режиме разработки. React сообщает о списке без ключей
// ('Each child in a list should have a unique "key" prop.') только один раз для каждого компонента,
// поэтому записываем все сообщения с самого начала файла тестов, до первого показа компонентов.
const logged = [];
const original = console.error;
console.error = (...args) => {
  logged.push(args.map(String).join(" "));
  original.apply(console, args);
};

// Предупреждения о ключах, которые React выдал с начала файла тестов.
export function keyWarnings() {
  return logged.filter((text) => text.includes('unique "key"'));
}
