// З1. Компоненты ProbabilityBar и ResultPanel.

import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProbabilityBar } from "../src/components/ProbabilityBar.jsx";
import { ResultPanel } from "../src/components/ResultPanel.jsx";
import { keyWarnings, RESPONSE } from "./fixtures.js";

// Элемент li правильно показывать только внутри списка.
const inList = (ui) => render(<ul>{ui}</ul>);

describe("З1. ProbabilityBar", () => {
  it("пункт списка с подписью покрытия и процентами", () => {
    inList(<ProbabilityBar label="снег и лед" probability={0.732} />);
    const item = screen.getByRole("listitem");
    expect(item).toHaveTextContent("снег и лед");
    expect(item).toHaveTextContent("73 %");
  });

  it("разметка как в Т4.Б2.1: li.bar, подпись, полоса, проценты", () => {
    const { container } = inList(<ProbabilityBar label="грунт" probability={0.082} />);
    const item = container.querySelector("li.bar");
    expect(item).toBeInTheDocument();
    expect(item.querySelector(".bar-label")).toHaveTextContent("грунт");
    expect(item.querySelector(".bar-track .bar-fill")).toBeInTheDocument();
    expect(item.querySelector(".bar-value")).toHaveTextContent("8 %");
  });

  it("ширина полосы пропорциональна вероятности", () => {
    const { container } = inList(<ProbabilityBar label="грунт" probability={0.082} />);
    expect(container.querySelector(".bar-fill").style.width).toBe("8%");
  });

  it("класс bar-top только у самого вероятного покрытия", () => {
    const { container } = inList(
      <>
        <ProbabilityBar label="снег и лед" probability={0.732} top />
        <ProbabilityBar label="сухой асфальт" probability={0.114} />
      </>,
    );
    const fills = container.querySelectorAll(".bar-fill");
    expect(fills[0].classList.contains("bar-top")).toBe(true);
    expect(fills[1].classList.contains("bar-top")).toBe(false);
  });
});

describe("З1. ResultPanel", () => {
  it("раздел «Результат» с заголовком", () => {
    render(<ResultPanel result={null} />);
    expect(screen.getByRole("region", { name: "Результат" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Результат" })).toBeInTheDocument();
  });

  it("без прогноза – сообщение и никаких столбиков", () => {
    render(<ResultPanel result={null} />);
    expect(screen.getByText("Прогноза пока нет")).toBeInTheDocument();
    expect(screen.queryByRole("list")).toBeNull();
  });

  it("итог прогноза одной строкой", () => {
    render(<ResultPanel result={RESPONSE} />);
    expect(screen.getByText("Покрытие: снег и лед (73 %)")).toBeInTheDocument();
  });

  it("четыре столбика от самого вероятного к наименее вероятному", () => {
    render(<ResultPanel result={RESPONSE} />);
    const items = within(screen.getByRole("list")).getAllByRole("listitem");
    expect(items.map((item) => item.querySelector(".bar-label").textContent)).toEqual([
      "снег и лед", "сухой асфальт", "грунт", "мокрый асфальт",
    ]);
    expect(items[0].querySelector(".bar-fill").classList.contains("bar-top")).toBe(true);
  });

  it("строка о модели и времени ответа", () => {
    render(<ResultPanel result={RESPONSE} />);
    expect(screen.getByText("модель заглушка-1, 2,4 мс")).toBeInTheDocument();
  });

  it("у столбиков есть ключи: React не предупреждает о key", () => {
    render(<ResultPanel result={RESPONSE} />);
    expect(keyWarnings()).toEqual([]);
  });
});
