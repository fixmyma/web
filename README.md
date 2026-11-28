![FixMyMA web app](docs/fixmyma-web-banner.webp)

# FixMyMA Web

Describe damage in Mannheim, check the reporting route, and prepare a message to share. Built with React, TypeScript, Vite, and Tailwind CSS.

**Browser-only MVP:** no backend, persistent storage, or automatic delivery. Reloading clears your draft.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

On Windows, use `npm.cmd` if PowerShell blocks `npm`.

## Checks

```sh
npm test
npm run lint
npm run build
```

Use `npm run test:watch` for development. GitHub Actions runs the checks; Dependabot manages dependency updates.

## Reporting flow

Choose a category, enter the location and description, then review and copy your message. Editing preserves your draft; clipboard failures allow manual copying.

The verified pilot covers the Waldhof Nord stop. The [official rnv contact page](https://www.rnv-online.de/unternehmen/kontakt/schreiben-sie-uns/) was checked on 22 November 2026. This does not confirm responsibility for the damaged shelter; other reporting routes remain unconfirmed.

[Design notes and verification](docs/website-design.md) · [Earlier design review](docs/design-review.md) · [Organization](https://github.com/fixmyma)
