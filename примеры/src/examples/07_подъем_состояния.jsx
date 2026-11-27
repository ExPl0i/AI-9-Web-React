import { useState } from "react";

export const title = "7. Подъем состояния";
export const about = "Два соседних компонента показывают одно и то же: выбранное покрытие. Состояние живет в общем родителе, вниз идут значения, вверх – вызовы функций из свойств.";

const SURFACES = { dry: "сухой асфальт", wet: "мокрый асфальт", dirt: "грунт", snow: "снег и лед" };

function Picker({ value, onChange }) {
  return (
    <div className="box">
      <h2>Выбор (Picker)</h2>
      {Object.entries(SURFACES).map(([code, name]) => (
        <button key={code} type="button" aria-pressed={code === value} onClick={() => onChange(code)}>{name}</button>
      ))}
    </div>
  );
}

function Advice({ surface }) {
  const limit = { dry: 90, wet: 70, dirt: 50, snow: 40 }[surface];
  return (
    <div className="box">
      <h2>Совет (Advice)</h2>
      <p>На покрытии «{SURFACES[surface]}» рекомендуемая скорость не выше {limit} км/ч.</p>
    </div>
  );
}

export default function LiftDemo() {
  const [surface, setSurface] = useState("dry"); // общий родитель хранит состояние
  return (
    <div className="cols">
      <Picker value={surface} onChange={setSurface} />
      <Advice surface={surface} />
    </div>
  );
}
