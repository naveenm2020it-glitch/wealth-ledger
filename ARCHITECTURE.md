# Wealth Ledger architecture

## Runtime

- React 18 renders the single-page application.
- TypeScript provides the application types.
- Vite builds the static production site.
- `src/App.tsx` owns page navigation, modal flows and top-level state.
- `src/data.ts` provides demonstration seed data.
- `src/utils.ts` contains financial formatting and calculation helpers.
- `src/styles.css` implements the HyperOS-inspired responsive design.

## Persistence

The app stores accounts, transactions, budgets, goals and bills in browser `localStorage` using versioned keys. Theme and currency are stored separately. Data is scoped to a browser profile and origin; it is not shared between devices and is not protected by a server-side account system.

## Account model

Each bank account, cash wallet, other asset and credit card is an independent `Account`. Each account has its own opening balance. A transaction refers to a source account; transfers additionally refer to a destination account. `accountBalances` applies income, expense and transfer effects to the individual accounts.

## Deployment

The project builds to `dist/` using Vite. `vite.config.ts` derives the GitHub Pages base path from `GITHUB_REPOSITORY` when running in GitHub Actions. `.github/workflows/deploy.yml` builds pushes to `main`, validates pull requests targeting `main`, and deploys successful non-PR builds with GitHub Pages Actions.

## Security and product boundaries

There is no backend, authentication, bank connectivity, multi-user support or cloud sync. Financial records are held in browser storage and can be lost when browser data is cleared. This project is a personal finance prototype and must not be represented as a regulated banking or accounting system.
