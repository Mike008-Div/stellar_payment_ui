# Changelog

All notable changes to Stellar Payment UI are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Five-module repository layout (`module:components`, `module:wallets`, `module:network-rpc`, `module:escrow`, `module:theming-dx`) with GitHub issue/PR auto-labeling.
- `configureNetwork` accepts `allowHttp` and turns it on for `http://` Horizon URLs, so `configureNetwork({ horizonUrl: "http://localhost:8000" })` works against a local quickstart instead of throwing `Cannot connect to insecure horizon server`.
- Contributor tooling: `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `.github/ISSUE_TEMPLATE/`, `.github/PULL_REQUEST_TEMPLATE.md`, `.devcontainer/devcontainer.json`, and `.env.example`.
- Documentation suite under `docs/` (install, configuration, architecture, troubleshooting, and per-module guides) validated by `scripts/check-doc-links.mjs`.
- `ThemeProvider` unit tests covering `data-stellar-theme` for `light`, `dark` (default) and `auto`, `customTheme` CSS variables injected inline, `className` forwarding, theme prop changes, and `useTheme()` inside and outside a provider.
- CI enhancements: `npm test` (Vitest + `@testing-library/react`), `demo/` build, `lint`, `docs.yml`, `security.yml` (CodeQL, `npm audit`, `cargo-audit`), `dependabot.yml`, and `malware-guard.yml`.
- Scoped Stellar Wave issue catalog in `ISSUES.md` synced with GitHub issues.

### Fixed
- Added missing `@testing-library/react` devDependency and synced `package-lock.json` so `npm ci` and `npm test` pass cleanly.
- `SendPayment` disables its `5`/`25`/`100` quick-amount chips, inputs and asset picker while a payment is submitting (and when no account is connected), so the amount can't change mid-submission.
- Formatted `contracts/escrow/src/lib.rs` to pass `cargo fmt --all -- --check`.

## [0.1.0] - 2026-10-22

### Added
- React payment components (`Balance`, `ReceiveQR`, `SendPayment`, `TransactionHistory`, `ErrorBoundary`, `ThemeProvider`).
- Wallet adapter hooks (`useFreighter`, `useAlbedo`, `useXBull`, `useWallet`) and account polling hook (`useStellarAccount`).
- Soroban RPC helpers (`src/lib/soroban.js`), `useEscrowContract` hook, and `EscrowContract` under `contracts/escrow/`.
- Interactive Testnet demo application in `demo/`.
