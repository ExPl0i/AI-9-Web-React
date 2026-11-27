import { useEffect, useRef, useState } from "react";

export const title = "8. Было в Т4.Б2.2 – стало в React";
export const about = "Один и тот же список столбиков. Слева – дерево документа вручную, как в Т4.Б2.2: создать, заполнить, удалить старое. Справа – описание экрана по состоянию.";

const RUNS = [{ snow: 0.73, dry: 0.11, dirt: 0.09, wet: 0.07 }, { dry: 0.81, wet: 0.12, dirt: 0.05, snow: 0.02 }];
const NAMES = { dry: "сухой асфальт", wet: "мокрый асфальт", dirt: "грунт", snow: "снег и лед" };

// Вручную: так выглядел showResult в page.js. (useRef и useEffect здесь только чтобы встроить старый код в пример.)
function ManualBars({ run }) {
  const list = useRef(null);
  useEffect(() => {
    list.current.replaceChildren();                       // убрать старые элементы
    for (const [code, p] of Object.entries(RUNS[run]).sort((a, b) => b[1] - a[1])) {
      const li = document.createElement("li");            // создать
      li.textContent = `${NAMES[code]}: ${Math.round(p * 100)} %`; // заполнить
      list.current.append(li);                            // вставить
    }
  }, [run]);
  return <ul ref={list} />;
}

// React: описание того, что должно быть на экране.
function ReactBars({ run }) {
  const rows = Object.entries(RUNS[run]).sort((a, b) => b[1] - a[1]);
  return <ul>{rows.map(([code, p]) => <li key={code}>{NAMES[code]}: {Math.round(p * 100)} %</li>)}</ul>;
}

export default function BeforeAfterDemo() {
  const [run, setRun] = useState(0);
  return (
    <>
      <button type="button" onClick={() => setRun(run === 0 ? 1 : 0)}>другой прогноз</button>
      <div className="cols">
        <div className="box"><h2>Вручную</h2><ManualBars run={run} /></div>
        <div className="box"><h2>React</h2><ReactBars run={run} /></div>
      </div>
    </>
  );
}
