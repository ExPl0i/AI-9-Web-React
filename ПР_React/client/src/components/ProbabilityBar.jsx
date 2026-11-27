// З1. Столбик вероятности одного покрытия: подпись, полоса и проценты.
// Разметка та же, что в Т4.Б2.1 и в функции showResult из Т4.Б2.2, поэтому стили из style.css подходят без изменений:
//   <li class="bar">
//     <span class="bar-label">снег и лед</span>
//     <span class="bar-track"><span class="bar-fill bar-top" style="width: 73%"></span></span>
//     <span class="bar-value">73 %</span>
//   </li>

import { percent } from "../format.js";
import { Todo } from "./Todo.jsx";

// Свойства:
//   label       – название покрытия: "снег и лед"
//   probability – вероятность от 0 до 1: 0.732
//   top         – true у самого вероятного покрытия (класс bar-top делает полосу темнее)
export function ProbabilityBar({ label, probability, top = false }) {
  // З1. Ширина полосы – строка с процентами: 0.732 -> "73%". Подсказка: Math.round.
  // З1. Верните разметку JSX: class -> className, style – объект { width }, проценты – percent(probability).
  return <Todo as="li" task="З1">ProbabilityBar «{label}»</Todo>;
}
