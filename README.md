# PowerCoat Engineering

Premium industrial services website and administration dashboard built with Next.js 16, React 19, TypeScript and Tailwind CSS.

## Features

- Responsive marketing website
- Powder coating, laser cutting and fabrication service pages
- Dynamic reviews carousel
- Contact enquiry management
- Protected admin dashboard
- Visitor analytics and conversion charts
- Profile and password management
- Local SQLite database

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. On the first run, create the admin account at `http://localhost:3000/admin/setup`.

## Validation

```bash
npm run lint
npm run build
```

## Vercel deployment

Import this GitHub repository into Vercel and use the default Next.js build settings.

The public website can run on Vercel, but the included SQLite database uses local filesystem storage. Vercel serverless filesystems are not persistent for runtime writes. For permanent production reviews, submissions, admin accounts and analytics, replace the local SQLite connection with a hosted database such as Turso/libSQL, Neon or Vercel Postgres before relying on dashboard data in production.
