import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import React from "react";
import { render, act, fireEvent } from "@testing-library/react";
import { ReceiveQR } from "../ReceiveQR.jsx";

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

  describe("copy button", () => {
    const testKey = "GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5";
    let writeText;

    beforeEach(() => {
      vi.useFakeTimers();
      writeText = vi.fn().mockResolvedValue(undefined);
      vi.stubGlobal("navigator", { clipboard: { writeText } });
    });

    afterEach(() => {
      vi.unstubAllGlobals();
      vi.useRealTimers();
    });

    async function renderAndCopy() {
      const view = render(<ReceiveQR publicKey={testKey} />);
      const button = view.container.querySelector("button");
      const liveRegion = view.container.querySelector('[aria-live="polite"]');
      expect(liveRegion.textContent).toBe("");
      await act(async () => {
        fireEvent.click(button);
      });
      return { ...view, button, liveRegion };
    }

    it("announces the copy, then resets after 1.5 seconds", async () => {
      const { button, liveRegion } = await renderAndCopy();
      expect(writeText).toHaveBeenCalledWith(testKey);
      expect(liveRegion.textContent).toBe("Copied!");
      expect(button.textContent).toBe("Address Copied!");

      act(() => vi.advanceTimersByTime(1499));
      expect(liveRegion.textContent).toBe("Copied!");

      act(() => vi.advanceTimersByTime(1));
      expect(liveRegion.textContent).toBe("");
      expect(button.textContent).toBe("Copy Address");
    });

    it("clears the reset timer on unmount", async () => {
      const { unmount } = await renderAndCopy();
      expect(vi.getTimerCount()).toBe(1);
      unmount();
      expect(vi.getTimerCount()).toBe(0);
    });

    it("announces nothing when the clipboard write fails", async () => {
      writeText.mockRejectedValue(new Error("denied"));
      const { button, liveRegion } = await renderAndCopy();
      expect(liveRegion.textContent).toBe("");
      expect(button.textContent).toBe("Copy Address");
    });
  });
});
