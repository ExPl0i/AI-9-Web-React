// Готовый модуль: описание признаков модели и покрытий. Менять его не нужно.
// Те же имена и диапазоны использует учебный сервер (Т4.Б2.2) и сервис на FastAPI (Т4.Б1.5).

// Четыре класса из итоговой работы Темы 1: код в программном интерфейсе -> название.
export const SURFACES = {
  dry: "сухой асфальт",
  wet: "мокрый асфальт",
  dirt: "грунт",
  snow: "снег и лед",
};

// 14 признаков модели. Номер поездки и рекомендованная скорость из набора данных итоговой работы
// в модель не входят: первый – служебный номер, второй известен только после прогноза.
export const FEATURES = [
  { name: "speed", label: "Скорость, км/ч", type: "number", min: 0, max: 200, step: 0.1 },
  { name: "vib_front", label: "Вибрация передней подвески", type: "number", min: 0, max: 3, step: 0.001 },
  { name: "vib_rear", label: "Вибрация задней подвески", type: "number", min: 0, max: 3, step: 0.001 },
  { name: "vib_hf", label: "Высокочастотная вибрация", type: "number", min: 0, max: 2, step: 0.001 },
  { name: "slip", label: "Проскальзывание колес, %", type: "number", min: 0, max: 100, step: 0.01 },
  { name: "air_temp", label: "Температура воздуха, °C", type: "number", min: -50, max: 50, step: 0.1 },
  { name: "road_temp", label: "Температура дороги, °C", type: "number", min: -50, max: 70, step: 0.1 },
  { name: "humidity", label: "Влажность воздуха, %", type: "number", min: 0, max: 100, step: 1 },
  { name: "lidar_intensity", label: "Интенсивность отражения лидара, от 0 до 1", type: "number", min: 0, max: 1, step: 0.001 },
  { name: "camera_brightness", label: "Яркость кадра камеры, от 0 до 255", type: "number", min: 0, max: 255, step: 1 },
  { name: "cabin_noise", label: "Шум в салоне, децибел", type: "number", min: 30, max: 120, step: 0.1 },
  { name: "wipers", label: "Стеклоочистители", type: "choice", options: { "выкл": "выключены", "вкл": "включены" } },
  { name: "time_of_day", label: "Время суток", type: "choice", options: { "день": "день", "сумерки": "сумерки", "ночь": "ночь" } },
  { name: "tires", label: "Шины", type: "choice", options: { "летние": "летние", "зимние": "зимние" } },
];

// Готовые наборы показаний для кнопок «Заполнить примером» (типичные значения каждого покрытия).
export const EXAMPLES = {
  dry: { speed: 62, vib_front: 0.4, vib_rear: 0.36, vib_hf: 0.22, slip: 1.8, air_temp: 15, road_temp: 19, humidity: 60, lidar_intensity: 0.51, camera_brightness: 137, cabin_noise: 63, wipers: "выкл", time_of_day: "день", tires: "летние" },
  wet: { speed: 51, vib_front: 0.41, vib_rear: 0.37, vib_hf: 0.23, slip: 3.0, air_temp: 6, road_temp: 8, humidity: 88, lidar_intensity: 0.4, camera_brightness: 120, cabin_noise: 65, wipers: "вкл", time_of_day: "сумерки", tires: "летние" },
  dirt: { speed: 39, vib_front: 0.81, vib_rear: 0.74, vib_hf: 0.41, slip: 3.5, air_temp: 13, road_temp: 17, humidity: 64, lidar_intensity: 0.47, camera_brightness: 139, cabin_noise: 68, wipers: "выкл", time_of_day: "день", tires: "летние" },
  snow: { speed: 42, vib_front: 0.47, vib_rear: 0.42, vib_hf: 0.25, slip: 4.7, air_temp: -2, road_temp: -3, humidity: 76, lidar_intensity: 0.6, camera_brightness: 168, cabin_noise: 61, wipers: "выкл", time_of_day: "ночь", tires: "зимние" },
};

// Группы полей формы в порядке показа на экране (как в Т4.Б2.1).
export const GROUPS = [
  { legend: "Движение и подвеска", names: ["speed", "slip", "vib_front", "vib_rear", "vib_hf"] },
  { legend: "Погода и дорога", names: ["air_temp", "road_temp", "humidity", "wipers", "time_of_day"] },
  { legend: "Датчики и автомобиль", names: ["lidar_intensity", "camera_brightness", "cabin_noise", "tires"] },
];

// Описание признака по имени: BY_NAME.speed -> { name: "speed", label: "Скорость, км/ч", ... }
export const BY_NAME = Object.fromEntries(FEATURES.map((feature) => [feature.name, feature]));
