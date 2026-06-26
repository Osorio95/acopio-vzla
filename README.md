# Acopio Venezuela

Next.js scaffold for locating collection points on a provider-neutral map UI. The app currently includes the frontend shell, a Prisma/PostgreSQL setup, and local development tooling. Map provider logic and domain database models are intentionally not implemented yet.

## Requirements

- Node.js 24 or compatible with the versions in `package-lock.json`
- npm
- Docker Desktop or another Docker Compose-compatible runtime

## Local Setup

Install dependencies:

```bash
npm install
```

Create your local environment file:

```bash
cp .env.example .env
```

The default local database URL is:

```bash
postgresql://acopio:acopio@localhost:5432/acopio_venezuela?schema=public
```

Start PostgreSQL:

```bash
npm run db:up
```

Validate the Prisma schema and generate the Prisma Client:

```bash
npm run db:validate
npm run db:generate
```

Start the Next.js dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Useful Commands

```bash
npm run dev
```

Starts the local Next.js development server.

```bash
npm run build
```

Creates a production build.

```bash
npm run start
```

Starts the production server after a successful build.

```bash
npm run lint
```

Runs ESLint.

```bash
npm run db:up
```

Starts the local PostgreSQL service with Docker Compose.

```bash
npm run db:validate
```

Validates `prisma/schema.prisma`.

```bash
npm run db:generate
```

Generates Prisma Client.

```bash
npm run db:migrate
```

Runs Prisma migrations in development. There are no domain models or migrations yet.

```bash
npm run db:studio
```

Opens Prisma Studio.

## Database

The local PostgreSQL service is defined in `docker-compose.yml`:

- Host: `localhost`
- Port: `5432`
- Database: `acopio_venezuela`
- User: `acopio`
- Password: `acopio`

Stop the database:

```bash
docker compose down
```

Stop the database and remove the local volume:

```bash
docker compose down -v
```

## Project Notes

- Dependencies are pinned in `package.json`.
- `.env` is ignored by git; `.env.example` is committed.
- Prisma is configured for PostgreSQL, but no application models have been added yet.
- The map UI uses static placeholder points and does not depend on Leaflet, MapLibre, Google Maps, Mapbox, or any other map provider.
