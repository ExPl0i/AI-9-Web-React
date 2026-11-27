// З4. Компонент HistoryTable: таблица истории из массива в свойствах.

import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HistoryTable } from "../src/components/HistoryTable.jsx";
import { HISTORY, keyWarnings } from "./fixtures.js";

const HEADERS = ["Время", "Покрытие", "Уверенность", "Ответ водителя"];

describe("З4. HistoryTable", () => {
  it("таблица с подписью caption", () => {
    render(<HistoryTable items={HISTORY} />);
    expect(screen.getByRole("table", { name: "Последние прогнозы сервиса и ответы водителей" })).toBeInTheDocument();
  });

  it("заголовки столбцов со scope=\"col\"", () => {
    render(<HistoryTable items={HISTORY} />);
    const headers = screen.getAllByRole("columnheader");
    expect(headers.map((th) => th.textContent)).toEqual(HEADERS);
    for (const th of headers) {
      expect(th).toHaveAttribute("scope", "col");
    }
  });

  it("строка на каждый прогноз и строка заголовков", () => {
    render(<HistoryTable items={HISTORY} />);
    expect(screen.getAllByRole("row")).toHaveLength(HISTORY.length + 1);
  });

  it("первая ячейка строки – заголовок строки со временем", () => {
    render(<HistoryTable items={HISTORY} />);
    const rowHeaders = screen.getAllByRole("rowheader");
    expect(rowHeaders).toHaveLength(6);
    expect(rowHeaders[0]).toHaveAttribute("scope", "row");
    const time = rowHeaders[0].querySelector("time");
    expect(time).toHaveAttribute("datetime", "2026-11-02T11:42:00");
    expect(time.textContent).toBe("02.11, 11:42");
  });

  it("покрытие, уверенность выбранного покрытия и ответ водителя", () => {
    render(<HistoryTable items={HISTORY} />);
    const rows = screen.getAllByRole("row").slice(1);
    const texts = (row) => within(row).getAllByRole("cell").map((td) => td.textContent);
    expect(texts(rows[0])).toEqual(["снег и лед", "80 %", "снег и лед"]);
    expect(texts(rows[1])).toEqual(["мокрый асфальт", "64 %", "грунт"]);
  });

  it("нет обратной связи – «нет ответа»", () => {
    render(<HistoryTable items={HISTORY} />);
    const row = screen.getAllByRole("row")[4]; // прогноз номер 3 без ответа водителя
    expect(within(row).getAllByRole("cell")[2].textContent).toBe("нет ответа");
  });

  it("у ячейки уверенности класс num", () => {
    render(<HistoryTable items={HISTORY} />);
    const cell = within(screen.getAllByRole("row")[1]).getAllByRole("cell")[1];
    expect(cell.classList.contains("num")).toBe(true);
  });

  it("пустой список – сообщение вместо таблицы", () => {
    render(<HistoryTable items={[]} />);
    expect(screen.getByText("Прогнозов пока нет")).toBeInTheDocument();
    expect(screen.queryByRole("table")).toBeNull();
  });

  it("новый массив в свойствах – новая строка сверху", () => {
    const { rerender } = render(<HistoryTable items={HISTORY} />);
    const fresh = { ...HISTORY[1], id: 7, created_at: "2026-11-05T09:30:00", feedback: null };
    rerender(<HistoryTable items={[fresh, ...HISTORY]} />);
    expect(screen.getAllByRole("row")).toHaveLength(8);
    expect(screen.getAllByRole("rowheader")[0]).toHaveTextContent("05.11, 09:30");
  });

  it("у строк есть ключи: React не предупреждает о key", () => {
    render(<HistoryTable items={HISTORY} />);
    expect(keyWarnings()).toEqual([]);
  });

  it("обертка прокрутки доступна с клавиатуры", () => {
    const { container } = render(<HistoryTable items={HISTORY} />);
    expect(container.querySelector(".table-wrap")).toHaveAttribute("tabindex", "0");
  });
});
