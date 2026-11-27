export const title = "2. Компоненты и свойства";
export const about = "Компонент – функция с именем с большой буквы. Свойства (props) – объект аргументов, который передает родитель. Свойство children – то, что написано между открывающим и закрывающим тегом.";

// Компонент получает свойства объектом; деструктуризация из Т4.Б2.2 сразу достает нужные.
function SurfaceBadge({ name, probability, top = false }) {
  return <span className={top ? "badge top" : "badge"}>{name}: {Math.round(probability * 100)} %</span>;
}

// children – содержимое между тегами <Card>...</Card>.
function Card({ title, children }) {
  return (
    <div className="box">
      <h2>{title}</h2>
      {children}
    </div>
  );
}

export default function PropsDemo() {
  return (
    <Card title="Прогноз для участка 14">
      <SurfaceBadge name="снег и лед" probability={0.732} top />
      <SurfaceBadge name="сухой асфальт" probability={0.114} />
      <SurfaceBadge name="грунт" probability={0.082} />
      <p className="muted">Один компонент SurfaceBadge, три разных набора свойств. Свойства только читаются: компонент их не меняет.</p>
    </Card>
  );
}
