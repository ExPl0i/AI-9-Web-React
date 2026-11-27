// Повышенная сложность: переключатель темной темы и собственный хук useFormFields.

import { act, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ThemeToggle } from "../src/components/ThemeToggle.jsx";
import { EXAMPLES } from "../src/features.js";
import { useFormFields } from "../src/hooks/useFormFields.js";

describe("Повышенная сложность 1. ThemeToggle", () => {
  it("кнопка с состоянием aria-pressed", () => {
    render(<ThemeToggle />);
    const button = screen.getByRole("button", { name: "Темная тема" });
    expect(button).toHaveAttribute("aria-pressed", "false");
  });

  it("нажатие включает темную тему у корневого элемента", () => {
    render(<ThemeToggle />);
    fireEvent.click(screen.getByRole("button", { name: "Темная тема" }));
    expect(document.documentElement.dataset.theme).toBe("dark");
    expect(screen.getByRole("button", { name: "Темная тема" })).toHaveAttribute("aria-pressed", "true");
  });

  it("второе нажатие возвращает светлую тему", () => {
    render(<ThemeToggle />);
    const button = screen.getByRole("button", { name: "Темная тема" });
    fireEvent.click(button);
    fireEvent.click(button);
    expect(document.documentElement.dataset.theme).toBe("light");
  });

  it("выбор запоминается в localStorage и восстанавливается", () => {
    const first = render(<ThemeToggle />);
    fireEvent.click(screen.getByRole("button", { name: "Темная тема" }));
    first.unmount();
    render(<ThemeToggle />);
    expect(screen.getByRole("button", { name: "Темная тема" })).toHaveAttribute("aria-pressed", "true");
  });
});

describe("Повышенная сложность 2. useFormFields", () => {
  it("начальные значения – тексты примера", () => {
    const { result } = renderHook(() => useFormFields(EXAMPLES.dry));
    expect(result.current.values.speed).toBe("62");
    expect(result.current.errors).toEqual({});
  });

  it("setValue меняет значение и сразу проверяет поле", () => {
    const { result } = renderHook(() => useFormFields(EXAMPLES.dry));
    act(() => result.current.setValue("speed", "300"));
    expect(result.current.values.speed).toBe("300");
    expect(result.current.errors.speed).toBe("значение вне диапазона: от 0 до 200");
  });

  it("два setValue подряд не теряют друг друга", () => {
    const { result } = renderHook(() => useFormFields(EXAMPLES.dry));
    act(() => {
      result.current.setValue("speed", "70");
      result.current.setValue("humidity", "80");
    });
    expect(result.current.values.speed).toBe("70");
    expect(result.current.values.humidity).toBe("80");
  });

  it("fill заменяет значения и сбрасывает ошибки", () => {
    const { result } = renderHook(() => useFormFields(EXAMPLES.dry));
    act(() => result.current.setValue("speed", "300"));
    act(() => result.current.fill(EXAMPLES.snow));
    expect(result.current.values.tires).toBe("зимние");
    expect(result.current.errors).toEqual({});
  });

  it("validate возвращает и показывает ошибки всех полей", () => {
    const { result } = renderHook(() => useFormFields(EXAMPLES.dry));
    act(() => result.current.setValue("humidity", ""));
    let found;
    act(() => {
      found = result.current.validate();
    });
    expect(found).toEqual({ humidity: "поле обязательно" });
    expect(result.current.errors).toEqual({ humidity: "поле обязательно" });
  });
});
