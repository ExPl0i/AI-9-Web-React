// З5. Экран сервиса целиком: компоненты на сетке из Т4.Б2.1 и состояние приложения.
// Сейчас App просто показывает компоненты друг под другом, чтобы было видно, как идут задания З1–З4.

import { HistoryTable } from "./components/HistoryTable.jsx";
import { PredictForm } from "./components/PredictForm.jsx";
import { ResultPanel } from "./components/ResultPanel.jsx";
import { Todo } from "./components/Todo.jsx";
import { EXAMPLE_RESPONSE, START_HISTORY } from "./data.js";

export function App() {
  // З5. Состояние приложения: result (сначала null) и history (сначала START_HISTORY).
  // З5. handlePredict(features): номер нового прогноза – наибольший id плюс 1,
  //     прогноз – demoPredict(features, nextId) из demo.js; setResult и новая история с прогнозом сверху.
  // З5. Разметка – как в решении Т4.Б2.1: ссылка перехода, header с логотипом /logo.svg и меню,
  //     main id="main" с h1 и абзацем lead, div.layout с PredictForm, ResultPanel и разделом
  //     section#history (заголовок h2 «История прогнозов» и HistoryTable), footer.
  return (
    <main>
      <Todo task="З5">экран целиком: шапка, меню, сетка .layout, подвал и состояние приложения</Todo>
      <PredictForm onSubmit={(features) => console.log("Признаки формы:", features)} />
      <ResultPanel result={EXAMPLE_RESPONSE} />
      <section className="panel">
        <h2>История прогнозов</h2>
        <HistoryTable items={START_HISTORY} />
      </section>
    </main>
  );
}
