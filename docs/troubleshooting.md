# Troubleshooting

## `Wallet not detected` in the demo app

- **Freighter**: Ensure the Freighter browser extension is installed and unlocked, and reload the tab so `@stellar/freighter-api` `isConnected()` resolves `true`.
- **Albedo**: `useAlbedo` checks `window.albedo` or dynamically imports `@albedo-link/intent` if installed by the host application.
- **xBull**: `useXBull` checks `window.xBullSDK || window.xbull`.

## `Soroban transaction` polling stops or times out

`submitSorobanTransaction` (`src/lib/soroban.js`) polls `sorobanServer.getTransaction(hash)` up to 15 times at 1,500 ms intervals (~22.5 seconds). If Testnet RPC is congested, check the transaction hash on Stellar Expert or verify `configureSorobanRpc(url)` points to a healthy RPC node.

## `EscrowContract` `InvalidDeadline` (`Error #2`) or `DeadlineNotReached` (`Error #5`)

- `create` requires `release_after > ledger.timestamp()` and `release_after <= ledger.timestamp() + 2_592_000` (30 days in seconds).
- `refund` requires the escrow status to be `Funded` and `ledger.timestamp() >= release_after`.

## `npm test` fails with missing `@testing-library/react` or `npm ci` lockfile mismatch

Run `npm run setup` (or `npm install`) from the repository root so `node_modules/` matches `package.json` and `package-lock.json`.

## Windows: `cargo test` fails with `linker 'link.exe' not found`

Install Visual Studio Build Tools with the **Desktop development with C++** workload so Cargo can compile Rust host proc-macros (`soroban-sdk` derive macros).

## `Cannot connect to insecure horizon server`

The Stellar SDK refuses `http://` Horizon URLs unless `allowHttp` is set. `configureNetwork` sets it for you on `http://` URLs, so this means `allowHttp: false` was passed explicitly, or a `Horizon.Server` was created outside `configureNetwork`. For a local quickstart, call `configureNetwork({ horizonUrl: "http://localhost:8000" })`.
