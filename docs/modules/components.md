# Module 1: Payment UI Components (`module:components`)

## Owned Files

- `src/components/Balance.jsx` — Displays native XLM balance, optional `"Live"` polling indicator, skeleton loading state, and non-native trustline balances using `useStellarAccount`.
- `src/components/ReceiveQR.jsx` — Renders a `QRCodeSVG` (`qrcode.react`) for `publicKey` with copy-to-clipboard action and loading skeleton.
- `src/components/SendPayment.jsx` — Builds a classic Horizon `Operation.payment` transaction (native XLM or `{ code, issuer }` assets, quick preset chips `5`, `25`, `100`, optional `Memo.text`), signs via `signTransaction`, and submits via `getServer().submitTransaction(...)`.
- `src/components/TransactionHistory.jsx` — Queries `getServer().payments().forAccount(publicKey).order("desc").limit(limit)` with cursor-based `"Load More"` pagination (`paging_token`).
- `src/components/ErrorBoundary.jsx` — React class error boundary with customizable `fallback`, `title`, `onError`, and `onReset`.
- `src/components/__tests__/*.test.jsx` — Vitest + `@testing-library/react` unit tests.

## Testing

```bash
npm test
```

`SendPayment` disables the quick-amount chips, the recipient, amount and memo fields and the asset picker while `sending` is true or no `sourcePublicKey` is connected, so nothing can change the transaction while the wallet is signing it.
