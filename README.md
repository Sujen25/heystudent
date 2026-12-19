# HeyStudent

HeyStudent is a clean, responsive student directory for adding and viewing student profiles and guardian details.

The current interface includes a sample directory, an add-student dialog, and quick removal of records. Clerk provides sign-in and account UI, while the student list is currently maintained in client state for demonstration purposes.

## Features

- Create student profiles with a name and optional guardian name
- Automatically generate initials for directory avatars
- View all active student records in a single list
- Remove records from the directory
- Sign in or sign up through Clerk
- Responsive layout built with shadcn/ui and Tailwind CSS

## Tech Stack

- Next.js 16 with the App Router
- React 19
- TypeScript
- Tailwind CSS 4
- shadcn/ui
- Clerk for authentication
- Drizzle ORM and Neon/Postgres dependencies
- Lucide React icons

## Prerequisites

- Node.js 20 or newer
- npm
- A Clerk application
- A Postgres or Neon database connection if using the database configuration

## Environment Setup

Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
DATABASE_URL=your_postgres_connection_string
```

- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` enable Clerk authentication.
- `DATABASE_URL` is used by the existing Drizzle configuration and database setup.
- Never commit real environment variables or secrets.

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |

## Project Structure

```text
app/
  layout.tsx       # Root layout, metadata, and Clerk provider
  page.tsx         # Student directory interface
  globals.css      # Global styles and Tailwind setup
components/
  ui/              # shadcn/ui components
drizzle.config.ts  # Drizzle Kit configuration
index.ts           # Drizzle database client
public/            # Static assets
```

## Current Data Behavior

The student directory currently uses React state in `app/page.tsx`. Added and removed records remain in memory and reset when the page reloads. Persistent storage through Drizzle is configured at the tooling level but is not yet connected to the directory UI.

## Production Deployment

Create a production build and verify it locally:

```bash
npm run build
npm run start
```

Configure the same Clerk and database environment variables in your hosting provider. When deploying to Vercel or another Node.js host, select the repository root and use `npm run build` as the build command.
