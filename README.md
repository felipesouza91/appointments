# Appointments – Service Scheduling

A web application for managing service stores and scheduled appointments. Users can sign up and sign in, create and edit stores with their available periods, and view and book appointments for each store from a public store page. The frontend consumes a backend API (appointment-api) and can be run together with PostgreSQL using Docker.

The Api for this project can be access in [Appointment Api](https://github.com/felipesouza91/appointment-api)

## 🚀 Getting Started

These instructions will get a copy of the project running on your local machine for development and testing.

### 📋 Prerequisites

What is needed to run the project:

- **Node.js** (version 24 recommended — the same version used in the `Dockerfile`)
- **pnpm** (version pinned in `package.json`: `pnpm@10.18.0`; enable it with `corepack enable` if necessary)
- **Docker** (to run the backend API and PostgreSQL via `docker-compose.yml`)

Optionally, the frontend needs the URL of the backend API, provided through the `NEXT_PUBLIC_API_URL` environment variable (for example, `http://localhost:3333`).

### 🔧 Installation

A series of steps to have a development environment running:

1. Clone the repository.
2. Install the dependencies: `pnpm install`.
3. (Optional, recommended for the full functionality) Start the backend API and PostgreSQL:

```bash
docker compose up -d
```

4. Start the development server: `pnpm dev`.
5. Open [http://localhost:3000](http://localhost:3000) in your browser.

If the API is not running via Docker, set `NEXT_PUBLIC_API_URL` in `.env.local` (for example, `NEXT_PUBLIC_API_URL=http://localhost:3333`) and make sure the API is reachable.

## 🛠️ Technologies Used

- [Next.js](https://nextjs.org) (16) - React framework used for the App Router, routing and server features.
- [React](https://react.dev) (19) - UI library.
- [TypeScript](https://www.typescriptlang.org) - static typing.
- [Tailwind CSS](https://tailwindcss.com) (v4) - utility-first CSS framework.
- [shadcn/ui](https://ui.shadcn.com) - component library (built with `@base-ui/react`, `class-variance-authority`, `clsx`, `tailwind-merge` and `tw-animate-css`).
- [react-hook-form](https://react-hook-form.com) and [zod](https://zod.dev) - form handling and schema validation.
- [axios](https://axios-http.com) - HTTP client used to consume the backend API.
- [lucide-react](https://lucide.dev) - icon library.
- [date-fns](https://date-fns.org) and [react-datepicker](https://react-datepicker.js.org) - date utilities and date pickers.
- [react-toastify](https://react-toastify.com) - toast notifications.
- [pnpm](https://pnpm.io) - package manager.

## 📦 Deployment

The project can be containerized with its `Dockerfile` (Next.js standalone output). Build the image, providing the API URL as a build argument:

```bash
docker build --build-arg NEXT_PUBLIC_API_URL=http://localhost:3333 -t appointments .
```

Or use the provided `docker-compose.yml` to run the backend API and PostgreSQL:

```bash
docker compose up -d
```
