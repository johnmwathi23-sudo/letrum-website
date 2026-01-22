# Letrum Agency Website

This is a complete, production-ready website for Letrum Agency Limited, built with Next.js, Tailwind CSS, and TypeScript.

## Features

- **Mobile-First Design**: Fully responsive layout.
- **One-Page Frontend**: Smooth scrolling sections for Hero, Services, Tours, Booking, etc.
- **Admin Dashboard**: Secure area to manage bookings, tours, cars, and posts.
- **Unified Booking System**: Single form for all service types.
- **SEO Friendly**: Server-side rendered with Next.js.

## Getting Started

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Run the development server:
    ```bash
    npm run dev
    ```

3.  Open [http://localhost:3000](http://localhost:3000) with your browser.

## Admin Access

-   **URL**: `/admin/login`
-   **Email**: `admin@letrum.com`
-   **Password**: `admin123`

## Deployment

This project is ready for deployment on Vercel or Netlify.

1.  Push to GitHub.
2.  Import project in Vercel.
3.  Deploy.

Note: The current data storage uses a mock implementation/file system. For persistent data in production, integrate a database like MongoDB or Supabase in `lib/db.ts`.
