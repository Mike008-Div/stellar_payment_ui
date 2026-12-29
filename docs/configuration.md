# Configuration Reference

## Network & RPC Helpers

Call `configureNetwork` (`src/lib/horizon.js`) and `configureSorobanRpc` (`src/lib/soroban.js`) once at application startup when targeting a network other than Stellar Testnet.

| Function | Parameters | Default |
|---|---|---|
| `configureNetwork({ horizonUrl, passphrase, allowHttp })` | `horizonUrl?: string`, `passphrase?: string`, `allowHttp?: boolean` | `https://horizon-testnet.stellar.org`, `Networks.TESTNET`; `allowHttp` is true for `http://` URLs |
| `configureSorobanRpc(url)` | `url: string` | `https://soroban-testnet.stellar.org` |

Example for Stellar Mainnet:

```js
import { configureNetwork, configureSorobanRpc } from "stellar-payment-ui";
import { Networks } from "@stellar/stellar-sdk";

configureNetwork({
  horizonUrl: "https://horizon.stellar.org",
  passphrase: Networks.PUBLIC,
});
configureSorobanRpc("https://soroban-rpc.mainnet.stellar.org");
```

Example for a local `stellar/quickstart` node, which serves Horizon over plain HTTP:

```js
configureNetwork({
  horizonUrl: "http://localhost:8000",
  passphrase: "Standalone Network ; February 2017",
});
```

`http://` URLs turn on `allowHttp` automatically. Pass `allowHttp: false` to refuse them, for example in a production build that must only talk to HTTPS.

## Component & Hook Options

| Symbol | Option / Prop | Default | Notes |
|---|---|---|---|
| `<Balance />` | `publicKey`, `pollMs` | `pollMs = 0` | Displays native XLM and non-native trustlines |
| `<ReceiveQR />` | `publicKey`, `size`, `loading` | `size = 160` | Renders SVG QR code and clipboard copy button |
| `<SendPayment />` | `sourcePublicKey`, `signTransaction`, `asset`, `assets`, `onSuccess`, `onError` | Native `XLM` | Accepts `"native"`, `Asset`, or `{ code, issuer }` |
| `<TransactionHistory />` | `publicKey`, `limit` | `limit = 10` | Cursor-paginated Horizon payment feed |
| `<ErrorBoundary />` | `fallback`, `title`, `onError`, `onReset` | Default retry card | Catches render/lifecycle errors in child components |
| `<ThemeProvider />` | `theme`, `customTheme`, `className` | `theme = "dark"` | Sets `data-stellar-theme` and inline `--stellar-*` overrides |
| `useWallet(initialWallet)` | `initialWallet` | `"freighter"` | Supports `"freighter"`, `"albedo"`, `"xbull"` |
| `useEscrowContract(contractId, wallet)` | `contractId`, `{ publicKey, signTransaction }` | — | Simulates, signs, and submits `EscrowContract` calls |

## Demo App Environment Variables (`.env.example`)

See [`.env.example`](../.env.example) for optional Vite configuration values (`VITE_HORIZON_URL`, `VITE_SOROBAN_RPC_URL`, `VITE_NETWORK_PASSPHRASE`, `VITE_ESCROW_CONTRACT_ID`, `VITE_NATIVE_ASSET_CONTRACT_ID`).
