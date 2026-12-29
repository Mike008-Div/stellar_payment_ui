import { describe, it, expect, vi } from "vitest";
import React from "react";
import { render, fireEvent } from "@testing-library/react";
import * as horizon from "../../lib/horizon.js";
import { SendPayment } from "../SendPayment.jsx";

const SOURCE = "GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5";

describe("SendPayment Component", () => {
  it("renders form fields for recipient, amount, and memo", () => {
    const { container } = render(
      <SendPayment
        sourcePublicKey="GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5"
        signTransaction={vi.fn()}
      />
    );

    expect(container.querySelector("#stellar-dest")).toBeTruthy();
    expect(container.querySelector("#stellar-amount")).toBeTruthy();
    expect(container.querySelector("#stellar-memo")).toBeTruthy();
    expect(container.textContent).toContain("Send Payment");
  });

  it("shows wallet-agnostic confirmation text while submitting", () => {
    vi.spyOn(horizon, "getServer").mockReturnValue({
      loadAccount: () => new Promise(() => {}),
    });
    const { container } = render(
      <SendPayment
        sourcePublicKey="GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5"
        signTransaction={vi.fn()}
      />
    );
    fireEvent.change(container.querySelector("#stellar-dest"), {
      target: { value: "GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5" },
    });
    fireEvent.change(container.querySelector("#stellar-amount"), { target: { value: "5" } });
    fireEvent.submit(container.querySelector("form"));
    expect(container.textContent).toContain("Confirming with wallet...");
    expect(container.textContent).not.toContain("Freighter");
    vi.restoreAllMocks();
  });

  it("renders multi-asset dropdown when assets array is provided", () => {
    const assets = [
      { type: "native", code: "XLM" },
      { code: "USDC", issuer: "GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5" },
    ];

    const { container } = render(
      <SendPayment
        sourcePublicKey="GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5"
        signTransaction={vi.fn()}
        assets={assets}
      />
    );

    const select = container.querySelector(".stellar-ui-addon-select");
    expect(select).toBeTruthy();
    expect(select.children.length).toBe(2);
  });

  it("disables the quick-amount chips during submission so they can't change the amount", () => {
    vi.spyOn(horizon, "getServer").mockReturnValue({
      loadAccount: () => new Promise(() => {}),
    });
    const { container, getByText } = render(
      <SendPayment sourcePublicKey={SOURCE} signTransaction={vi.fn()} />
    );
    fireEvent.change(container.querySelector("#stellar-dest"), { target: { value: SOURCE } });
    fireEvent.click(getByText("25 XLM"));
    expect(container.querySelector("#stellar-amount").value).toBe("25");

    fireEvent.submit(container.querySelector("form"));
    const chips = container.querySelectorAll(".stellar-ui-chip");
    expect(chips.length).toBe(3);
    chips.forEach((chip) => expect(chip.disabled).toBe(true));
    fireEvent.click(getByText("100 XLM"));
    expect(container.querySelector("#stellar-amount").value).toBe("25");
    vi.restoreAllMocks();
  });

  it("disables every input and the asset picker during submission", () => {
    vi.spyOn(horizon, "getServer").mockReturnValue({
      loadAccount: () => new Promise(() => {}),
    });
    const assets = [{ type: "native", code: "XLM" }, { code: "USDC", issuer: SOURCE }];
    const { container } = render(
      <SendPayment sourcePublicKey={SOURCE} signTransaction={vi.fn()} assets={assets} />
    );
    const fields = ["#stellar-dest", "#stellar-amount", "#stellar-memo", ".stellar-ui-addon-select"].map((s) =>
      container.querySelector(s)
    );
    fields.forEach((field) => expect(field.disabled).toBe(false));
    fireEvent.change(fields[0], { target: { value: SOURCE } });
    fireEvent.change(fields[1], { target: { value: "5" } });
    fireEvent.submit(container.querySelector("form"));
    fields.forEach((field) => expect(field.disabled).toBe(true));
    vi.restoreAllMocks();
  });

  it("re-enables the chips and inputs after a failed submission", async () => {
    vi.spyOn(horizon, "getServer").mockReturnValue({
      loadAccount: () => Promise.reject(new Error("account not found")),
    });
    const { container, findByText } = render(
      <SendPayment sourcePublicKey={SOURCE} signTransaction={vi.fn()} />
    );
    fireEvent.change(container.querySelector("#stellar-dest"), { target: { value: SOURCE } });
    fireEvent.change(container.querySelector("#stellar-amount"), { target: { value: "5" } });
    fireEvent.submit(container.querySelector("form"));
    await findByText("account not found");
    container.querySelectorAll(".stellar-ui-chip").forEach((chip) => expect(chip.disabled).toBe(false));
    expect(container.querySelector("#stellar-amount").disabled).toBe(false);
    vi.restoreAllMocks();
  });

  it("disables the chips and inputs when no account is connected", () => {
    const { container } = render(<SendPayment signTransaction={vi.fn()} />);
    container.querySelectorAll(".stellar-ui-chip").forEach((chip) => expect(chip.disabled).toBe(true));
    expect(container.querySelector("#stellar-amount").disabled).toBe(true);
  });
});
