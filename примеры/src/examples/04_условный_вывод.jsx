import { useState } from "react";

export const title = "4. Условный вывод";
export const about = "Три частых состояния данных: загрузка, ошибка, пустой список. Ранний return, оператор && и условный оператор ? : внутри разметки.";

const ITEMS = [{ id: 1, name: "сухой асфальт" }, { id: 2, name: "снег и лед" }];

function History({ status, items }) {
  if (status === "loading") return <p>Загрузка…</p>;                       // ранний return
  if (status === "error") return <p className="error">Ошибка: нет связи с сервером</p>;
  return (
    <>
      {items.length === 0 ? <p className="muted">Прогнозов пока нет</p> : (
        <ul>{items.map((it) => <li key={it.id}>{it.name}</li>)}</ul>
      )}
      {items.length > 1 && <p className="muted">Прогнозов: {items.length}</p>}
    </>
  );
}

export default function ConditionalDemo() {
  const [status, setStatus] = useState("ready");
  const [items, setItems] = useState(ITEMS);
  return (
    <>
      <button type="button" onClick={() => setStatus("loading")}>загрузка</button>
      <button type="button" onClick={() => setStatus("error")}>ошибка</button>
      <button type="button" onClick={() => { setStatus("ready"); setItems([]); }}>пустой список</button>
      <button type="button" onClick={() => { setStatus("ready"); setItems(ITEMS); }}>данные</button>
      <div className="box"><History status={status} items={items} /></div>
      <p className="muted">Ловушка: {"{items.length && ...}"} при пустом массиве выведет на экран 0. Условие пишем явно: items.length &gt; 0.</p>
    </>
  );
}
