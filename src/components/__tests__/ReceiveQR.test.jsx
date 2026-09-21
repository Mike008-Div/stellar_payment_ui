import { describe, it, expect, vi, afterEach } from "vitest";
import React from "react";
import { fireEvent, render, waitFor, cleanup } from "@testing-library/react";
import { ReceiveQR } from "../ReceiveQR.jsx";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  delete navigator.clipboard;
  delete document.execCommand;
});

describe("ReceiveQR Component", () => {
  it("renders empty disconnected state when no publicKey provided", () => {
    const { container } = render(<ReceiveQR publicKey={null} />);
    expect(container.textContent).toContain("No account connected");
  });

  it("renders loading skeleton when loading prop is true", () => {
    const { container } = render(<ReceiveQR publicKey="GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5" loading={true} />);
    expect(container.querySelector(".stellar-ui-skeleton-qr")).toBeTruthy();
  });

  it("renders QR and copy address button when publicKey is provided", () => {
    const testKey = "GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5";
    const { container } = render(<ReceiveQR publicKey={testKey} />);
    expect(container.textContent).toContain("Your Stellar Address");
    expect(container.textContent).toContain(testKey);
    expect(container.querySelector("svg")).toBeTruthy();
  });

  it("reports successful address copy accessibly", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    const { getByRole } = render(<ReceiveQR publicKey="GTEST" />);

    fireEvent.click(getByRole("button", { name: "Copy Address" }));

    await waitFor(() => expect(getByRole("status").textContent).toBe("Address copied to clipboard."));
    expect(writeText).toHaveBeenCalledWith("GTEST");
  });

  it("uses the legacy clipboard API when the async API is unavailable", async () => {
    const execCommand = vi.fn().mockReturnValue(true);
    Object.defineProperty(document, "execCommand", { configurable: true, value: execCommand });
    const { getByRole } = render(<ReceiveQR publicKey="GTEST" />);

    fireEvent.click(getByRole("button", { name: "Copy Address" }));

    await waitFor(() => expect(getByRole("status").textContent).toBe("Address copied to clipboard."));
    expect(execCommand).toHaveBeenCalledWith("copy");
  });

  it("reports clipboard failures and offers a manual fallback", async () => {
    const writeText = vi.fn().mockRejectedValue(new Error("permission denied"));
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
    const { getByRole } = render(<ReceiveQR publicKey="GTEST" />);

    fireEvent.click(getByRole("button", { name: "Copy Address" }));

    await waitFor(() => expect(getByRole("status").textContent).toContain("Could not copy address"));
  });
});
