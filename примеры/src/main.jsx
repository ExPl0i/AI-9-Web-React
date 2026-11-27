// Витрина примеров: слева список, справа выбранный пример и что в нем смотреть.
// Запуск: npm install (один раз), затем npm run dev и адрес http://127.0.0.1:5174/
import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import * as e01 from "./examples/01_jsx.jsx";
import * as e02 from "./examples/02_компоненты_и_свойства.jsx";
import * as e03 from "./examples/03_списки_и_ключи.jsx";
import * as e04 from "./examples/04_условный_вывод.jsx";
import * as e05 from "./examples/05_состояние.jsx";
import * as e06 from "./examples/06_управляемое_поле.jsx";
import * as e07 from "./examples/07_подъем_состояния.jsx";
import * as e08 from "./examples/08_было_и_стало.jsx";
import "./style.css";

const EXAMPLES = [e01, e02, e03, e04, e05, e06, e07, e08];

function Showcase() {
  const [index, setIndex] = useState(0);
  const { default: Example, title, about } = EXAMPLES[index];
  return (
    <>
      <header className="top"><p>Примеры React · Т4.Б2.3</p></header>
      <div className="frame">
        <nav aria-label="Примеры">
          <ol>
            {EXAMPLES.map((example, i) => (
              <li key={example.title}>
                <button type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>{example.title}</button>
              </li>
            ))}
          </ol>
        </nav>
        <main>
          <h1>{title}</h1>
          <p className="about">{about}</p>
          {/* key: при смене примера React создает компонент заново, и его состояние начинается с нуля */}
          <section className="stage" aria-label="Пример"><Example key={index} /></section>
        </main>
      </div>
    </>
  );
}

createRoot(document.getElementById("root")).render(<StrictMode><Showcase /></StrictMode>);
