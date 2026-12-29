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
});
