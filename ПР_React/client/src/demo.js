// Готовый модуль: учебная модель-заглушка прямо в браузере. Менять его не нужно.
// Правила те же, что в учебном сервере Т4.Б2.2 (server/stub_server.py), поэтому прогнозы совпадают.
// На следующем занятии Т4.Б2.4 вместо demoPredict страница будет вызывать predict из api.js,
// то есть настоящий сервис на FastAPI.

const SOFTNESS = 3.0;
const SURFACE_CODES = ["dry", "wet", "dirt", "snow"];

// Вероятности четырех покрытий по признакам: ручные правила и функция softmax.
export function demoProbabilities(f) {
  const t = f.road_temp;
  const wipers = f.wipers === "вкл" ? 1 : 0;
  const winter = f.tires === "зимние" ? 1 : 0;
  const scores = {
    dry: 1.2 + 0.03 * (f.speed - 50) - 0.06 * (f.humidity - 65) - 1.5 * wipers
      + 0.04 * (t - 10) - 3 * (f.vib_front - 0.45) - 0.4 * (f.slip - 2.5),
    wet: 0.3 + 0.08 * (f.humidity - 65) + 1.8 * wipers - 12 * (f.lidar_intensity - 0.48)
      - 0.25 * Math.abs(t - 8) + 0.2 * (f.slip - 2.5),
    dirt: -0.5 + 7 * (f.vib_front - 0.45) + 10 * (f.vib_hf - 0.25)
      - 0.03 * (f.speed - 50) + 0.3 * (f.cabin_noise - 64),
    snow: -1.0 - 0.6 * t + 15 * (f.lidar_intensity - 0.5) + 0.02 * (f.camera_brightness - 140)
      + 0.8 * winter + 0.3 * (f.slip - 2.5),
  };
  const soft = SURFACE_CODES.map((code) => scores[code] / SOFTNESS);
  const top = Math.max(...soft);
  const exps = soft.map((s) => Math.exp(s - top));
  const sum = exps.reduce((a, b) => a + b, 0);
  return Object.fromEntries(SURFACE_CODES.map((code, i) => [code, Math.round((exps[i] / sum) * 1000) / 1000]));
}

// Время в формате ответов сервера: "2026-11-05T14:07:31" (местное время, без часового пояса).
function localIso(date) {
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
    + `T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

// Прогноз в том же виде, в каком его вернет сервер на POST /api/predict:
//   { id, created_at, surface, probabilities, feedback, model_version, elapsed_ms }
export function demoPredict(features, id, date = new Date()) {
  const probabilities = demoProbabilities(features);
  const surface = Object.entries(probabilities).reduce((best, pair) => (pair[1] > best[1] ? pair : best))[0];
  return {
    id,
    created_at: localIso(date),
    surface,
    probabilities,
    feedback: null,
    model_version: "заглушка-1",
    elapsed_ms: 0.1,
  };
}
