// Готовый модуль: данные для первого показа страницы. Менять его не нужно.
// Тот же вид, что в ответах сервера: GET /api/predictions и POST /api/predict (описание в Т4.Б2.2, API.md).

// Шесть последних прогнозов журнала, новые сверху (те же, что в таблице Т4.Б2.1).
export const START_HISTORY = [
  { id: 6, created_at: "2026-11-02T11:42:00", surface: "snow", probabilities: { dry: 0.08, wet: 0.07, dirt: 0.05, snow: 0.8 }, feedback: "snow" },
  { id: 5, created_at: "2026-11-02T11:15:00", surface: "wet", probabilities: { dry: 0.1, wet: 0.64, dirt: 0.22, snow: 0.04 }, feedback: "dirt" },
  { id: 4, created_at: "2026-11-02T10:58:00", surface: "dry", probabilities: { dry: 0.91, wet: 0.04, dirt: 0.04, snow: 0.01 }, feedback: "dry" },
  { id: 3, created_at: "2026-11-02T10:31:00", surface: "dirt", probabilities: { dry: 0.2, wet: 0.17, dirt: 0.58, snow: 0.05 }, feedback: null },
  { id: 2, created_at: "2026-11-01T18:07:00", surface: "snow", probabilities: { dry: 0.09, wet: 0.12, dirt: 0.08, snow: 0.71 }, feedback: null },
  { id: 1, created_at: "2026-11-01T17:40:00", surface: "dry", probabilities: { dry: 0.87, wet: 0.06, dirt: 0.05, snow: 0.02 }, feedback: "dry" },
];

// Пример ответа сервера на прогноз (из тестов Т4.Б2.2): для проверки компонентов до сборки экрана.
export const EXAMPLE_RESPONSE = {
  id: 25,
  created_at: "2026-11-05T09:30:00",
  surface: "snow",
  probabilities: { dry: 0.114, wet: 0.072, dirt: 0.082, snow: 0.732 },
  feedback: null,
  model_version: "заглушка-1",
  elapsed_ms: 2.37,
};
