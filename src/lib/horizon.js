import { Horizon, Networks } from "@stellar/stellar-sdk";

let server = new Horizon.Server("https://horizon-testnet.stellar.org");
let networkPassphrase = Networks.TESTNET;

/**
 * Point the library at a different Horizon instance / network.
 * Call this once, before rendering any components, if you're not
 * targeting Testnet.
 *
 * @param {object} config
 * @param {string} [config.horizonUrl] - Horizon base URL
 * @param {string} [config.passphrase] - network passphrase
 * @param {boolean} [config.allowHttp] - allow a plain-HTTP Horizon URL. Defaults
 *   to true for `http://` URLs (such as a local quickstart on
 *   `http://localhost:8000`) and false otherwise; pass `false` to refuse them.
 */
export function configureNetwork({ horizonUrl, passphrase, allowHttp }) {
  if (horizonUrl) {
    // A plain-HTTP URL is almost always a local quickstart node, which the
    // SDK refuses unless allowHttp is set, so turn it on for http:// URLs.
    const insecure = /^http:\/\//i.test(horizonUrl);
    server = new Horizon.Server(horizonUrl, { allowHttp: allowHttp ?? insecure });
  }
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
