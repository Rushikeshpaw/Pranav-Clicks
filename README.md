# Pranav Clicks - Wedding Videography Website

A premium wedding videography portfolio and booking website built with Next.js.

## Features

- **Portfolio Showcase** - Filterable video gallery with lightbox player
- **Booking System** - Calendar-based appointment booking with package selection
- **Client Portal** - Private access for clients to view uploads
- **QR Code Generator** - Shareable QR codes for client asset access
- **Responsive Design** - Pastel theme optimized for all devices
- **SEO Optimized** - Meta tags and Open Graph support

## Quick Start

```bash
# Install dependencies
npm install

# Initialize database
npm run db:init

# Start development server
npm run dev
```

## Project Structure

```
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── api/          # API routes
│   │   ├── portfolio/    # Portfolio page
│   │   ├── services/     # Services & pricing
│   │   ├── booking/      # Booking form
│   │   ├── contact/      # Contact page
│   │   ├── about/       # About page
│   │   └── client-portal/ # Client login
│   ├── components/       # React components
│   ├── lib/              # Database utilities
│   ├── styles/           # Global styles
│   └── types/            # TypeScript types
├── scripts/              # Database initialization
└── public/               # Static assets
```

## Database Schema

- **clients** - Client information and access codes
- **videos** - Portfolio video entries
- **testimonials** - Client reviews
- **bookings** - Appointment bookings
- **client_uploads** - Client file uploads
- **qr_codes** - Generated QR tokens
- **settings** - Site configuration

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/videos` | GET | List videos (filterable) |
| `/api/testimonials` | GET | List testimonials |
| `/api/bookings` | POST | Create booking |
| `/api/settings` | GET | Get site settings |
| `/api/client` | POST | Client login |
| `/api/assets` | GET | Access via QR token |

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in Vercel
3. Configure environment variables:
   - `NEXT_PUBLIC_BASE_URL` - Your production URL
4. Deploy

### Custom Server

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Configuration

Edit site settings in the database or via the settings API:

- `site_name` - Website title
- `tagline` - Hero tagline
- `phone`, `email`, `address` - Contact info
- `instagram`, `facebook`, `youtube` - Social links
- `logo_url` - Custom logo URL

## Client Code Generation

To create client codes, insert directly into the database:

```sql
INSERT INTO clients (name, email, client_code, event_date, event_type)
VALUES ('Client Name', 'client@email.com', 'CODE123', '2024-12-25', 'wedding');
```

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: SQLite (better-sqlite3)
- **Styling**: CSS Modules + CSS Variables
- **QR Generation**: qrcode
- **Authentication**: JWT-based with client codes

## License

All rights reserved © Pranav Clicks