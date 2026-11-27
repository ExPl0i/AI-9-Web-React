import { useState } from "react";

export const title = "6. Управляемое поле";
export const about = "Значение поля хранит состояние, поле только показывает его. Ошибка вычисляется из состояния при каждом показе, поэтому появляется сразу при вводе.";

export default function ControlledDemo() {
  const [speed, setSpeed] = useState("62");

  // Ошибку не храним отдельно: она полностью определяется значением.
  const value = Number(speed);
  const error = speed.trim() === "" ? "поле обязательно"
    : value < 0 || value > 200 ? "значение вне диапазона: от 0 до 200" : null;

  return (
    <form onSubmit={(event) => event.preventDefault()} noValidate>
      <label htmlFor="c-speed">Скорость, км/ч </label>
      <input
        id="c-speed"
        type="number"
        value={speed}
        onChange={(event) => setSpeed(event.target.value)}
        aria-invalid={error ? "true" : undefined}
        aria-describedby="c-speed-error"
      />
      <p id="c-speed-error" className="error">{error}</p>
      <p>В состоянии сейчас: «{speed}» (строка). В километрах в секунду: {error ? "–" : (value / 3600).toFixed(4)}.</p>
      <button type="button" onClick={() => setSpeed("90")}>поставить 90</button>
      <p className="muted">Кнопка меняет состояние, и поле показывает новое значение само: никакого document.querySelector.</p>
    </form>
  );
}
