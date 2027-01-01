This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Setup

Copy `.env.example` to `.env.local` and fill in the Auth0 values. Generate `AUTH0_SECRET` with
`openssl rand -hex 32`. In Auth0, allow `http://localhost:3000/auth/callback` as a callback URL and
`http://localhost:3000` as a logout URL. Everything except login works without the Auth0 values.

## Structure

- `app/` holds routes, which only compose features.
- `features/<name>/` holds everything a feature owns, in small folders:
  - `api/` for queries, mutations, and their types
  - `components/` for pieces used in more than one part of the feature
  - one folder per part, such as `list/` or `editor/`, holding its components and store together
- `shared/` holds the API client, layout, and UI used by several features. `shared/ui/` holds shadcn components;
  add more with `pnpm dlx shadcn@latest add <name>`.

Imports go `app` to `features` to `shared`, and features do not import each other. ESLint enforces this,
bans React effects, and requires a selector on every Zustand store read.

Server data comes from TanStack Query. Client state lives in Zustand stores, with selectors and actions
exported from the store file.

## API types

`shared/api/generated/stackduel-api.d.ts` is generated from
`../server-minimal/contracts/openapi/stackduel-api.json`. Run `pnpm generate:api` after the API
changes and commit the result, because the server lives in a separate repository.

## Tests

| Command | Covers | Lives in |
| --- | --- | --- |
| `pnpm test` | Stores and helpers, such as pane resizing | Next to the code, as `*.test.ts` |
| `pnpm test:integration` | Happy and sad paths, with mocked API results | `integrations/` |
| `pnpm test:coverage` | Unit and integration together, with a report in `coverage/` | |
| `pnpm test:e2e` | Happy path workflows in a real browser | `e2e/` |
| `pnpm test:accessibility` | WCAG A and AA checks on every page with axe | `e2e/accessibility.spec.ts` |

The browser tests build the app, start it on port 3100, and run it against the real API. They need Docker,
the .NET SDK, Node, Python, and OpenSSL, plus `server-minimal` checked out next to this folder. Set
`SERVER_PATH` if it is somewhere else. CI clones its `master` branch.

Every run gets a new Postgres with the sample problems, and its own RabbitMQ. Nothing touches your local
database, or dev servers on ports 3000 and 5262. Only services outside Stack Duel are replaced, in
`e2e/support/external-services.mjs`: Auth0 is a local issuer whose tokens the API checks as usual, and
Judge0 is a small server that runs the code on your machine.

Mock the API only in `integrations/`.

Browser tests are tagged. Run a subset with `pnpm exec playwright test --grep @smoke`:

- `@smoke` is the quickest check that the site works
- `@critical` is a workflow that must never break
- `@accessibility` is an axe check. Add new pages to the list in its spec

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
