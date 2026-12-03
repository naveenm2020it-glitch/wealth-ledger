# Wealth Ledger — GitHub-ready personal finance workspace

A mobile-first, HyperOS-inspired personal finance app built with React, TypeScript and Vite. It uses a clear account-first model: every bank account and every cash wallet is an independent record with its own starting balance and running balance.

## Deploy to GitHub Pages

This repository includes `.github/workflows/deploy.yml`. After the project is pushed to the `main` branch, GitHub Actions installs dependencies, runs the TypeScript/Vite production build, and deploys the generated `dist/` folder to GitHub Pages. Pull requests targeting `main` are build-checked but are not deployed.

1. Extract the ZIP file.
2. Upload the **contents** of the `wealth-ledger-github-ready` folder to the root of a GitHub repository. `package.json` and `index.html` must be at the repository root.
3. Commit the files to the `main` branch.
4. Open **Settings → Pages** in the GitHub repository.
5. Set **Build and deployment → Source** to **GitHub Actions**.
6. Open **Actions** and wait for **Build and deploy Wealth Ledger** to finish.
7. Open the GitHub Pages URL shown in the successful deployment job.

The Vite configuration automatically uses the repository name as the GitHub Pages path for normal project repositories. For a user site (`username.github.io`) it uses `/`. To override the path for a custom domain, set `VITE_BASE_PATH=/` in the workflow build environment.

## Run locally

Requires Node.js 22 and npm.

```bash
npm install
npm run dev
```

For a local production build:

```bash
npm run build
npm run preview
```

## Included features

- **Overview** — net worth, available bank-plus-cash money, monthly income/expenses, net cash flow, recent activity, budget health, goals and six-month cash-flow bars.
- **Accounts** — independent cards for each bank account, cash wallet, other asset and credit card; per-group totals; quick account activity.
- **Transactions** — search and filter by transaction type or account; add, edit and delete records; internal transfers are shown separately.
- **Budgets** — monthly category limits and live spend utilisation.
- **Savings goals** — targets, progress and contributions.
- **Bills** — scheduled payments; marking a bill paid creates an expense against the chosen account.
- **Reports** — six-month income and expense trend, category breakdown, monthly cash flow and current estimated net worth.
- **Settings** — light/dark theme, display currency, local JSON backup and sample-data restore.

## Multiple bank accounts and cash

Add each financial source individually. For example, HDFC Savings, ICICI Savings, Axis Current and separate cash wallets. Every account has its own opening balance and current calculated balance.

- Bank account → choose savings/current, institution, label, opening amount and optional last four digits.
- Cash wallet → name a pocket or location (Daily Cash, Home Cash, Travel Cash) and enter its starting amount.
- Credit card → enter its outstanding amount as the opening balance.
- Other assets → track fixed deposits or other manually tracked assets.

The Overview's **Available to you** amount is bank balances plus cash wallets. Fixed deposits and other assets are included in total assets/net worth but excluded from that liquid-money figure. Credit-card debt is shown separately and deducted when calculating net worth.

## Financial calculation rules

- Income increases an asset balance. Income recorded against a liability reduces that liability (for example, a card refund).
- Expenses reduce an asset balance. Expenses recorded against a liability increase that liability (for example, a credit-card purchase).
- Transfers reduce the source account and increase the destination account. Transfers are excluded from income and expense totals.
- Net worth = all asset balances − all liability balances.
- Available money = bank account balances + cash wallet balances.
- Budget utilisation includes expense transactions only; internal transfers are excluded.
- Goal contributions update goal progress only. They do not automatically move money between bank accounts.

## Storage and limitations

- Account, transaction, budget, goal and bill records are stored in this browser's `localStorage`. They are not synced across devices or users.
- Bank balances are manual estimates, not connected or reconciled with live bank feeds.
- There is no backend, authentication, cloud database or automatic synchronisation.
- Recurring entries and bill schedules are tracked, but future transactions are not generated automatically.
- Goal contributions are tracked separately from account balances.
- Use **Settings → Export JSON** to back up data before clearing browser storage or moving devices.
- Never store bank passwords, PINs, CVVs, OTPs or other credentials in this app.
- This is a personal finance prototype, not a production accounting, tax or banking application. Verify real financial records independently.

## Project structure

- `src/App.tsx` — app shell, account and transaction dialogs, page composition and local state.
- `src/data.ts` — sample accounts, transactions, budgets, goals and bills.
- `src/types.ts` — typed financial records.
- `src/utils.ts` — currency/date formatting and account-balance, cash-flow, net-worth and CSV calculations.
- `src/styles.css` — responsive UI, account views, dark theme, modals and mobile navigation.
- `public/wealth-ledger-preview.html` — standalone HTML demo, also available from the deployed site at `wealth-ledger-preview.html`.
- `.github/workflows/deploy.yml` — GitHub Actions build and GitHub Pages deployment.


## Android APK

The repository includes a Capacitor Android wrapper configuration and a GitHub Actions workflow at `.github/workflows/android-apk.yml`.

- Every push to `main` or a `setup/**` branch builds a debug APK.
- Pull requests targeting `main` are also build-checked.
- The workflow builds the Vite app with `VITE_BASE_PATH=/`, generates the Android project, syncs the web bundle, and runs Gradle `assembleDebug`.
- Download the APK from the successful run: **Actions → Android APK → build-apk → Artifacts → wealth-ledger-android-debug**.
- The debug APK is signed with the standard debug certificate and is intended for phone testing. It is not a Play Store release build.

### Build an APK locally

Requires Node.js 22+, JDK 21 and Android SDK API 36.

```bash
npm install
npm run build
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

The generated APK is at `android/app/build/outputs/apk/debug/app-debug.apk`.

Capacitor documentation: [Android](https://capacitorjs.com/docs/v8/android) · [Environment setup](https://capacitorjs.com/docs/v8/getting-started/environment-setup).

