// З2. Компонент FeatureField и форма из 14 полей, построенная методом map.

import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FeatureField } from "../src/components/FeatureField.jsx";
import { PredictForm } from "../src/components/PredictForm.jsx";
import { BY_NAME, FEATURES, GROUPS } from "../src/features.js";

const noop = () => {};

describe("З2. FeatureField: числовое поле", () => {
  it("подпись связана с полем", () => {
    render(<FeatureField feature={BY_NAME.speed} value="62" onChange={noop} />);
    const input = screen.getByLabelText("Скорость, км/ч");
    expect(input.tagName).toBe("INPUT");
    expect(input).toHaveAttribute("id", "speed");
    expect(input).toHaveAttribute("name", "speed");
  });

  it("тип number, min, max, step и required из описания признака", () => {
    render(<FeatureField feature={BY_NAME.speed} value="62" onChange={noop} />);
    const input = screen.getByLabelText("Скорость, км/ч");
    expect(input).toHaveAttribute("type", "number");
    expect(input).toHaveAttribute("min", "0");
    expect(input).toHaveAttribute("max", "200");
    expect(input).toHaveAttribute("step", "0.1");
    expect(input).toHaveAttribute("required");
  });

  it("значение поля берется из свойства value", () => {
    render(<FeatureField feature={BY_NAME.speed} value="62" onChange={noop} />);
    expect(screen.getByLabelText("Скорость, км/ч").value).toBe("62");
  });

  it("место для ошибки связано атрибутом aria-describedby", () => {
    const { container } = render(<FeatureField feature={BY_NAME.speed} value="62" onChange={noop} />);
    expect(screen.getByLabelText("Скорость, км/ч")).toHaveAttribute("aria-describedby", "error-speed");
    expect(container.querySelector("p.field-error#error-speed")).toBeInTheDocument();
  });

  it("без ошибки нет атрибута aria-invalid", () => {
    render(<FeatureField feature={BY_NAME.speed} value="62" onChange={noop} />);
    expect(screen.getByLabelText("Скорость, км/ч").hasAttribute("aria-invalid")).toBe(false);
  });

  it("с ошибкой: текст под полем и aria-invalid", () => {
    const message = "значение вне диапазона: от 0 до 200";
    const { container } = render(<FeatureField feature={BY_NAME.speed} value="300" error={message} onChange={noop} />);
    expect(container.querySelector("#error-speed")).toHaveTextContent(message);
    expect(screen.getByLabelText("Скорость, км/ч")).toHaveAttribute("aria-invalid", "true");
  });

  it("при изменении вызывает onChange(имя, текст)", () => {
    const onChange = vi.fn();
    render(<FeatureField feature={BY_NAME.speed} value="62" onChange={onChange} />);
    fireEvent.change(screen.getByLabelText("Скорость, км/ч"), { target: { value: "70" } });
    expect(onChange).toHaveBeenCalledWith("speed", "70");
  });
});

describe("З2. FeatureField: выбор из списка", () => {
  it("select с вариантами из описания признака", () => {
    render(<FeatureField feature={BY_NAME.wipers} value="выкл" onChange={noop} />);
    const select = screen.getByLabelText("Стеклоочистители");
    expect(select.tagName).toBe("SELECT");
    expect([...select.options].map((option) => option.value)).toEqual(["выкл", "вкл"]);
    expect([...select.options].map((option) => option.textContent)).toEqual(["выключены", "включены"]);
    expect(select.value).toBe("выкл");
  });
});

describe("З2. PredictForm: поля из описаний признаков", () => {
  it("все 14 полей с подписями, именами и диапазонами", () => {
    render(<PredictForm onSubmit={noop} />);
    for (const feature of FEATURES) {
      const control = screen.getByLabelText(feature.label);
      expect(control).toHaveAttribute("name", feature.name);
      if (feature.type === "number") {
        expect(control).toHaveAttribute("min", String(feature.min));
        expect(control).toHaveAttribute("max", String(feature.max));
      }
    }
  });

  it("три группы fieldset с подписями legend и своими полями", () => {
    render(<PredictForm onSubmit={noop} />);
    for (const group of GROUPS) {
      const fieldset = screen.getByRole("group", { name: group.legend });
      const names = [...fieldset.querySelectorAll("input, select")].map((control) => control.name);
      expect(names).toEqual(group.names);
    }
  });

  it("заголовок формы и кнопка отправки", () => {
    render(<PredictForm onSubmit={noop} />);
    expect(screen.getByRole("heading", { name: "Показания датчиков" })).toBeInTheDocument();
    const button = screen.getByRole("button", { name: "Получить прогноз" });
    expect(button).toHaveAttribute("type", "submit");
  });

  it("кнопки примеров – в своей группе", () => {
    render(<PredictForm onSubmit={noop} />);
    const examples = screen.getByRole("group", { name: "Заполнить примером" });
    expect(within(examples).getAllByRole("button")).toHaveLength(4);
  });
});
