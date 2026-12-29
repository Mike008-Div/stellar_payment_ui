import { Horizon, Networks } from "@stellar/stellar-sdk";

let server = new Horizon.Server("https://horizon-testnet.stellar.org");
let networkPassphrase = Networks.TESTNET;

/**
 * Point the library at a different Horizon instance / network.
 * Call this once, before rendering any components, if you're not
 * targeting Testnet.
 */
export function configureNetwork({ horizonUrl, passphrase, allowHttp }) {
  if (horizonUrl) server = new Horizon.Server(horizonUrl, { allowHttp: Boolean(allowHttp) });
  if (passphrase) networkPassphrase = passphrase;
}

export function getServer() {
  return server;
}

export function getNetworkPassphrase() {
  return networkPassphrase;
}

/** Build a Stellar.Expert transaction URL matching the active network passphrase. */
export function getExplorerTxUrl(txHash, passphrase = networkPassphrase) {
  const network = passphrase === Networks.PUBLIC ? "public" : "testnet";
  return `https://stellar.expert/explorer/${network}/tx/${txHash}`;
}
