# Marketplace Dashboard

An internal web dashboard for operating and monitoring the marketplace application. It is built with React, TypeScript, and Vite.

The dashboard is currently English-only. Arabic localization and RTL layout support are intentionally out of scope.

## Stack

- React 19 and TypeScript
- Vite
- React Router
- TanStack React Query and Axios
- React Hook Form and Zod
- Recharts and Lucide React

## Prerequisites

- Node.js 20.19+ (or a newer compatible release)
- npm

## Getting started

```bash
npm install
cp .env.example .env
npm run dev
```

Set `VITE_API_BASE_URL` in `.env` to the base URL of the marketplace API. Do not commit `.env` files or secrets.

## Available commands

```bash
npm run dev          # Start the Vite development server
npm run build        # Type-check and create a production build
npm run preview      # Preview the production build locally
npm run lint         # Lint the project
npm run typecheck    # Run TypeScript checks without building assets
npm run format       # Format supported files with Prettier
npm run format:check # Verify formatting without changing files
```

## Code-quality workflow

Husky installs a pre-commit hook when dependencies are installed. The hook runs lint-staged, which applies ESLint and Prettier only to staged files.

Use the `@/` import alias for modules under `src/` when it improves readability. For example:

```ts
import RouterProvider from '@/app/router'
```

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_API_BASE_URL` | Yes | Base URL used by the dashboard to reach the marketplace API. |
