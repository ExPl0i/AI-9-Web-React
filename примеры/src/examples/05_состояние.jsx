import { useState } from "react";

export const title = "5. Состояние useState";
export const about = "Слева обычная переменная: она меняется (смотрите консоль), а экран нет. Справа состояние: функция изменения просит React показать компонент заново. Кнопка «+3» показывает, что состояние – снимок.";

export default function StateDemo() {
  let plain = 0;                         // обычная переменная: при каждом показе снова 0
  const [count, setCount] = useState(0); // состояние: React помнит значение между показами

  function addPlain() {
    plain = plain + 1;
    console.log("обычная переменная:", plain); // 1, но экран не изменится
  }

  function addThree() {
    // Все три вызова видят один снимок count, поэтому результат +1, а не +3.
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }

  function addThreeRight() {
    // Функция-обновление получает самое свежее значение: результат +3.
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  }

  return (
    <div className="cols">
      <div className="box">
        <h2>Обычная переменная</h2>
        <p>Прогнозов: {plain}</p>
        <button type="button" onClick={addPlain}>+1</button>
      </div>
      <div className="box">
        <h2>Состояние</h2>
        <p>Прогнозов: {count}</p>
        <button type="button" onClick={() => setCount(count + 1)}>+1</button>
        <button type="button" onClick={addThree}>+3 (снимок)</button>
        <button type="button" onClick={addThreeRight}>+3 (функция-обновление)</button>
      </div>
    </div>
  );
}
