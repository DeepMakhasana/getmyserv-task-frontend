# GetMyServ demo

The frontend lets customers post requirements and service providers browse and submit quotes. This is a shared demo: there are no accounts or ownership checks, and anyone can edit or delete any requirement or quote. Deleting a requirement also deletes its quotes. Amounts are displayed in AED; the API stores the numeric amount only.

## Run locally

1. Configure PostgreSQL and `DATABASE_URL` in `backend/.env`. From `backend`, install dependencies with `pnpm install`, apply migrations with `pnpm exec prisma migrate deploy --config prisma7.config.ts`, and seed categories with `pnpm exec prisma db seed --config prisma7.config.ts`.
2. Start the backend on its default port 3000: run `pnpm run start:dev` from `backend`.
3. From `frontend`, run `pnpm install` and `pnpm dev`, then open http://localhost:3001.

The frontend proxies `/api/backend/*` to `http://localhost:3000` by default. Set `BACKEND_URL` in `frontend/.env.local` to use a different backend origin, and restart the frontend after changing it. The backend API documentation is available at `/api` on the backend origin.

Run `pnpm lint` and `pnpm build` in `frontend` to check the frontend, and `pnpm test` in `backend` for backend unit tests.
