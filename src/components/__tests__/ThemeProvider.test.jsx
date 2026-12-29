import { describe, it, expect } from "vitest";
import React from "react";
import { render, fireEvent } from "@testing-library/react";
import { ThemeProvider, useTheme } from "../ThemeProvider.jsx";

function ThemeProbe() {
  const { theme, setTheme } = useTheme();
  return (
    <button type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
      current:{theme}
    </button>
  );
}

describe("ThemeProvider", () => {
  it("exposes theme and working setTheme via useTheme()", () => {
    const { container, getByRole } = render(
      <ThemeProvider theme="dark" customTheme={{ "--stellar-accent": "#8b5cf6" }}>
        <ThemeProbe />
      </ThemeProvider>
    );
    const root = container.querySelector(".stellar-ui-theme-root");
    expect(root.getAttribute("data-stellar-theme")).toBe("dark");
    expect(getByRole("button").textContent).toBe("current:dark");

    fireEvent.click(getByRole("button"));
    expect(root.getAttribute("data-stellar-theme")).toBe("light");
    expect(getByRole("button").textContent).toBe("current:light");
  });

  it("sets data-stellar-theme to light when theme=\"light\"", () => {
    const { container } = render(<ThemeProvider theme="light">x</ThemeProvider>);
    expect(container.firstChild.getAttribute("data-stellar-theme")).toBe("light");
  });

  it("defaults to the dark theme when no theme is given", () => {
    const { container } = render(<ThemeProvider>x</ThemeProvider>);
    expect(container.firstChild.getAttribute("data-stellar-theme")).toBe("dark");
  });

  it("passes theme=\"auto\" through unchanged", () => {
    const { container } = render(<ThemeProvider theme="auto">x</ThemeProvider>);
    expect(container.firstChild.getAttribute("data-stellar-theme")).toBe("auto");
  });

  it("injects customTheme as inline CSS custom properties", () => {
    const { container } = render(
      <ThemeProvider customTheme={{ "--stellar-accent": "#8b5cf6", "--stellar-radius": "4px" }}>x</ThemeProvider>
    );
    const root = container.firstChild;
    expect(root.style.getPropertyValue("--stellar-accent")).toBe("#8b5cf6");
    expect(root.style.getPropertyValue("--stellar-radius")).toBe("4px");
  });

  it("sets no inline style when customTheme is left out", () => {
    const { container } = render(<ThemeProvider>x</ThemeProvider>);
    expect(container.firstChild.getAttribute("style")).toBeNull();
  });

  it("forwards className next to the root class", () => {
    const { container } = render(<ThemeProvider className="my-app wide">x</ThemeProvider>);
    expect(container.firstChild.className).toBe("stellar-ui-theme-root my-app wide");
    const bare = render(<ThemeProvider>x</ThemeProvider>).container.firstChild;
    expect(bare.className).toBe("stellar-ui-theme-root");
  });

  it("follows a changed theme prop", () => {
    const { container, rerender } = render(<ThemeProvider theme="dark"><ThemeProbe /></ThemeProvider>);
    rerender(<ThemeProvider theme="light"><ThemeProbe /></ThemeProvider>);
    expect(container.firstChild.getAttribute("data-stellar-theme")).toBe("light");
    expect(container.textContent).toBe("current:light");
  });

  it("useTheme() outside a provider returns the dark default and a no-op setTheme", () => {
    const { getByRole } = render(<ThemeProbe />);
    expect(getByRole("button").textContent).toBe("current:dark");
    fireEvent.click(getByRole("button"));
    expect(getByRole("button").textContent).toBe("current:dark");
  });

  it("renders its children inside the theme root", () => {
    const { container, getByText } = render(
      <ThemeProvider theme="light">
        <span>payment form</span>
      </ThemeProvider>
    );
    expect(container.firstChild.contains(getByText("payment form"))).toBe(true);
  });
});
