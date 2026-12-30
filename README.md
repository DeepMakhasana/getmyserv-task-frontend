# GetMyServ demo

The frontend lets customers post requirements and service providers browse and submit quotes. This is a shared demo: there are no accounts or ownership checks, and anyone can edit or delete any requirement or quote. Deleting a requirement also deletes its quotes. Amounts are displayed in AED; the API stores the numeric amount only.

## Local setup

### Prerequisites

- Node.js 20.9 or later.
- pnpm 10.28.1 (the frontend's configured package manager).
- A running backend API accessible to the frontend.

### 1. Install dependencies

Open a terminal in the `frontend` directory and run:

```sh
pnpm install
```

### 2. Configure the backend URL (optional)

The frontend proxies `/api/backend/*` to `http://localhost:3000` by default. If the backend uses a different origin, create `frontend/.env.local` with its URL:

```dotenv
BACKEND_URL=http://localhost:YOUR_BACKEND_PORT
```

Restart the frontend after changing this value.

### 3. Start the frontend

```sh
pnpm dev
```

Open http://localhost:3001. Press `Ctrl+C` in the terminal to stop the server.

### Checks

Run these commands from `frontend` to lint and build the frontend:

```sh
pnpm lint
pnpm build
```
