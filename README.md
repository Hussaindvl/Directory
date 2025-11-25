This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

Project Structure

src/app/
- layout.js — root layout; wraps with `UserProvider`.
- page.js — root route; renders SearchBar, CompanyFilter, and UserCard using Suspense + dynamic imports.
- UserProvider.jsx — React Context; fetches users, exposes `users`, `filteredUsers`, , `filterQuery`, `companyFilter`, `companies`, `page`, `pageSize`, `loading`, `error`, and `refresh`.

src/app/_components/
- UserCard.jsx — renders paginated list of user cards; built for responsiveness; shows fallback messages per user field; wrapped with `ClientErrorBoundary`.
- SearchBar.jsx — updates `filterQuery` within context; shows Clear button; handles disabled state when loading/error.
- CompanyFilter.jsx — Dropdown with `All` option and Reset button; uses `companies` from provider.
- Pagination.jsx — UI controls for paging (prev/next/first/last, page number, page size).
- ClientErrorBoundary.jsx — client-side error boundary class component; resets on retry.
- ErrorFallback.jsx — fallback UI used by `ClientErrorBoundary` with retry/discard actions.
- (Optional) Skeleton/Loading components for Suspense fallbacks.
