// З5. Компонент App: экран из компонентов на сетке Т4.Б2.1 и состояние приложения.

import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { App } from "../src/App.jsx";

const historyRows = () => within(screen.getByRole("region", { name: "История прогнозов" })).getAllByRole("row");
const submit = () => fireEvent.click(screen.getByRole("button", { name: "Получить прогноз" }));

describe("З5. Части экрана", () => {
  it("смысловые области страницы", () => {
    render(<App />);
    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("navigation", { name: "Разделы" })).toBeInTheDocument();
    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();
  });

  it("один заголовок первого уровня", () => {
    render(<App />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1, name: "Прогноз типа покрытия по датчикам" })).toBeInTheDocument();
  });

  it("первая ссылка – переход к содержимому", () => {
    render(<App />);
    const first = screen.getAllByRole("link")[0];
    expect(first).toHaveTextContent("Перейти к содержимому");
    expect(first).toHaveAttribute("href", "#main");
    expect(screen.getByRole("main")).toHaveAttribute("id", "main");
  });

  it("форма, результат и история на сетке .layout по порядку", () => {
    const { container } = render(<App />);
    const layout = container.querySelector(".layout");
    expect(layout).toBeInTheDocument();
    expect([...layout.children].map((child) => child.id)).toEqual(["predict-form", "result", "history"]);
  });

  it("раздел истории с заголовком и шестью прогнозами", () => {
    render(<App />);
    expect(screen.getByRole("heading", { level: 2, name: "История прогнозов" })).toBeInTheDocument();
    expect(historyRows()).toHaveLength(7);
  });
});

describe("З5. Состояние приложения", () => {
  it("до отправки прогноза нет", () => {
    render(<App />);
    expect(screen.getByText("Прогноза пока нет")).toBeInTheDocument();
  });

  it("отправка формы показывает результат", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "снег и лед" }));
    submit();
    expect(screen.getByText("Покрытие: снег и лед (70 %)")).toBeInTheDocument();
    expect(within(screen.getByRole("region", { name: "Результат" })).getAllByRole("listitem")).toHaveLength(4);
  });

  it("новый прогноз появляется первой строкой истории", () => {
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "грунт" }));
    submit();
    const rows = historyRows();
    expect(rows).toHaveLength(8);
    expect(within(rows[1]).getAllByRole("cell").map((td) => td.textContent)).toEqual(["грунт", "79 %", "нет ответа"]);
  });

  it("два прогноза подряд – две новые строки", () => {
    render(<App />);
    submit();
    submit();
    expect(historyRows()).toHaveLength(9);
  });

  it("неверная форма не меняет ни результат, ни историю", () => {
    render(<App />);
    fireEvent.change(screen.getByLabelText("Скорость, км/ч"), { target: { value: "300" } });
    submit();
    expect(screen.getByText("Прогноза пока нет")).toBeInTheDocument();
    expect(historyRows()).toHaveLength(7);
  });
});
