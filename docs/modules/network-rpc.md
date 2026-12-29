# Module 3: Horizon, RPC & Types (`module:network-rpc`)

## Owned Files

- `src/lib/horizon.js` — `configureNetwork({ horizonUrl, passphrase, allowHttp })`, `getServer()`, `getNetworkPassphrase()` (defaults to Testnet Horizon and `Networks.TESTNET`).
- `src/lib/soroban.js` — `configureSorobanRpc(url)`, `getSorobanServer()`, `buildContractCall({ contractId, method, args, sourcePublicKey })`, `submitSorobanTransaction(signedXdr)`.
- `src/hooks/useStellarAccount.js` — `useStellarAccount(publicKey, { pollMs = 0 })` returning `{ account, balances, nativeBalance, loading, error, refresh }`.
- `src/index.js` — Public package entry point.
- `src/index.d.ts` — TypeScript declaration surface shipped in `package.json` (`"types": "./src/index.d.ts"`).

## Soroban Transaction Flow (`src/lib/soroban.js`)

1. `buildContractCall` loads the source account from Horizon, encodes arguments, builds a `TransactionBuilder` with `Contract(contractId).call(method, ...scArgs)`, and calls `sorobanServer.prepareTransaction(tx)`.
2. After the active wallet signs the XDR, `submitSorobanTransaction` submits via `sendTransaction` and polls `getTransaction` up to 15 times (1,500 ms interval), decoding `returnValue` via `scValToNative`.
