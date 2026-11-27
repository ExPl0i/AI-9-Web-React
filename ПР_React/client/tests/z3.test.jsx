// З3. Управляемая форма: состояние useState, проверка при вводе и перед отправкой.

import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PredictForm } from "../src/components/PredictForm.jsx";
import { EXAMPLES } from "../src/features.js";
import { toFeatures } from "../src/format.js";

const field = (label) => screen.getByLabelText(label);
const type = (label, value) => fireEvent.change(field(label), { target: { value } });
const submit = () => fireEvent.click(screen.getByRole("button", { name: "Получить прогноз" }));
const errorOf = (name) => document.getElementById(`error-${name}`);

describe("З3. Состояние формы", () => {
  it("начальные значения – пример сухого асфальта", () => {
    render(<PredictForm onSubmit={vi.fn()} />);
    expect(field("Скорость, км/ч").value).toBe("62");
    expect(field("Стеклоочистители").value).toBe("выкл");
  });

  it("введенное значение остается в поле", () => {
    render(<PredictForm onSubmit={vi.fn()} />);
    type("Скорость, км/ч", "75");
    expect(field("Скорость, км/ч").value).toBe("75");
  });

  it("выбор в списке остается выбранным", () => {
    render(<PredictForm onSubmit={vi.fn()} />);
    type("Шины", "зимние");
    expect(field("Шины").value).toBe("зимние");
  });

  it("кнопка примера заполняет все поля", () => {
    render(<PredictForm onSubmit={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: "снег и лед" }));
    expect(field("Скорость, км/ч").value).toBe("42");
    expect(field("Температура дороги, °C").value).toBe("-3");
    expect(field("Шины").value).toBe("зимние");
  });
});

describe("З3. Проверка при вводе", () => {
  it("значение вне диапазона – сообщение рядом с полем сразу", () => {
    render(<PredictForm onSubmit={vi.fn()} />);
    type("Скорость, км/ч", "300");
    expect(errorOf("speed")).toHaveTextContent("значение вне диапазона: от 0 до 200");
    expect(field("Скорость, км/ч")).toHaveAttribute("aria-invalid", "true");
  });

  it("исправленное значение убирает сообщение", () => {
    render(<PredictForm onSubmit={vi.fn()} />);
    type("Скорость, км/ч", "300");
    type("Скорость, км/ч", "90");
    expect(errorOf("speed").textContent).toBe("");
    expect(field("Скорость, км/ч").hasAttribute("aria-invalid")).toBe(false);
  });

  it("пустое поле – «поле обязательно»", () => {
    render(<PredictForm onSubmit={vi.fn()} />);
    type("Влажность воздуха, %", "");
    expect(errorOf("humidity")).toHaveTextContent("поле обязательно");
  });

  it("ошибка одного поля не появляется у других", () => {
    render(<PredictForm onSubmit={vi.fn()} />);
    type("Скорость, км/ч", "300");
    expect(errorOf("slip").textContent).toBe("");
  });
});

describe("З3. Отправка", () => {
  it("форма с ошибками не отправляется", () => {
    const onSubmit = vi.fn();
    render(<PredictForm onSubmit={onSubmit} />);
    type("Скорость, км/ч", "300");
    submit();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("при отправке фокус переходит на первое неверное поле", () => {
    render(<PredictForm onSubmit={vi.fn()} />);
    type("Влажность воздуха, %", "");
    type("Скорость, км/ч", "300");
    field("Шины").focus();
    submit();
    expect(field("Скорость, км/ч")).toHaveFocus();
    expect(errorOf("humidity")).toHaveTextContent("поле обязательно");
  });

  it("верная форма передает 14 признаков в onSubmit один раз", () => {
    const onSubmit = vi.fn();
    render(<PredictForm onSubmit={onSubmit} />);
    fireEvent.click(screen.getByRole("button", { name: "грунт" }));
    submit();
    expect(onSubmit).toHaveBeenCalledTimes(1);
    const textValues = Object.fromEntries(Object.entries(EXAMPLES.dirt).map(([k, v]) => [k, String(v)]));
    expect(onSubmit).toHaveBeenCalledWith(toFeatures(textValues));
  });

  it("числовые признаки уходят числами, а не строками", () => {
    const onSubmit = vi.fn();
    render(<PredictForm onSubmit={onSubmit} />);
    type("Скорость, км/ч", "54.5");
    submit();
    const features = onSubmit.mock.calls[0][0];
    expect(features.speed).toBe(54.5);
    expect(features.tires).toBe("летние");
    expect(Object.keys(features)).toHaveLength(14);
  });
});
