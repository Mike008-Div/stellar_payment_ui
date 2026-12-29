import { describe, it, expect, afterEach } from "vitest";
import { Networks } from "@stellar/stellar-sdk";
import { configureNetwork, getServer, getNetworkPassphrase } from "../horizon.js";

describe("configureNetwork", () => {
  afterEach(() => {
    // The server is module state, so put Testnet back for the next test.
    configureNetwork({ horizonUrl: "https://horizon-testnet.stellar.org", passphrase: Networks.TESTNET });
  });

  it("accepts a local quickstart Horizon over plain HTTP", () => {
    expect(() => configureNetwork({ horizonUrl: "http://localhost:8000" })).not.toThrow();
    expect(getServer().serverURL.toString()).toBe("http://localhost:8000/");
  });

  it("accepts other plain-HTTP hosts and an uppercase scheme", () => {
    for (const horizonUrl of ["http://127.0.0.1:8000", "http://horizon.local:8000", "HTTP://localhost:8000"]) {
      expect(() => configureNetwork({ horizonUrl })).not.toThrow();
    }
  });

  it("refuses plain HTTP when allowHttp is explicitly false", () => {
    expect(() => configureNetwork({ horizonUrl: "http://localhost:8000", allowHttp: false })).toThrow(/insecure/i);
  });
});
