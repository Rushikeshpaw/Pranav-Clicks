# Pranav Clicks - Wedding Videography Site Specification

## Project Overview

**Project Name:** Pranav Clicks
**Type:** Wedding Videography Portfolio & Booking Website
**Core Functionality:** Showcase wedding videos, handle client bookings, provide private client upload area, generate QR codes for client asset access
**Target Users:** Couples planning weddings, event planners, existing clients

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** CSS Modules + CSS Variables
- **Database:** SQLite with better-sqlite3 (file-based, no external DB needed)
- **QR Generation:** qrcode library
- **Image/Video Handling:** Local storage with presigned URLs
- **CMS:** Custom headless CMS with SQLite backend
- **Authentication:** JWT-based with client access codes

---

## UI/UX Specification

### Color Palette (Pastel Theme)

```css
--color-primary: #E8D5C4        /* Warm beige - main background */
--color-secondary: #F5EDE6       /* Soft cream - cards */
--color-accent: #C9A87C         /* Gold/champagne - accents */
--color-accent-light: #E8C9A0   /* Light gold */
--color-text-primary: #4A4039   /* Warm brown - main text */
--color-text-secondary: #7A6F65 /* Muted brown - secondary */
--color-text-light: #A99B8D     /* Light brown */
--color-white: #FEFEFE          /* Off-white */
--color-pastel-pink: #F2D7D9   /* Soft pink */
--color-pastel-peach: #FADCD9   /* Soft peach */
--color-pastel-lavender: #E8DFE8 /* Soft lavender */
--color-pastel-mint: #D9E8DF   /* Soft mint */
--color-overlay: rgba(74, 64, 57, 0.85)
--color-success: #7CB99E        /* Sage green */
--color-error: #D98E8E         /* Soft red */
```

### Typography

- **Headings:** "Playfair Display" (serif, elegant)
- **Body:** "Raleway" (clean, modern)
- **Accent/Logo:** "Great Vibes" (script, for brand name)
- **Sizes:**
  - Hero title: 4rem (64px)
  - H1: 2.5rem (40px)
  - H2: 2rem (32px)
  - H3: 1.5rem (24px)
  - Body: 1rem (16px)
  - Small: 0.875rem (14px)

### Spacing System

```css
--space-xs: 0.25rem   /* 4px */
--space-sm: 0.5rem    /* 8px */
--space-md: 1rem      /* 16px */
--space-lg: 1.5rem    /* 24px */
--space-xl: 2rem      /* 32px */
--space-2xl: 3rem     /* 48px */
--space-3xl: 4rem     /* 64px */
--space-4xl: 6rem     /* 96px */
```

### Layout

- **Max container width:** 1400px
- **Grid columns:** 12-column system
- **Responsive breakpoints:**
  - Mobile: < 640px
  - Tablet: 640px - 1024px
  - Desktop: > 1024px

### Visual Effects

- **Border radius:** 8px (cards), 4px (buttons), 50% (avatars)
- **Shadows:**
  - Card: 0 4px 20px rgba(74, 64, 57, 0.08)
  - Hover: 0 8px 30px rgba(74, 64, 57, 0.15)
  - Modal: 0 20px 60px rgba(74, 64, 57, 0.25)
- **Transitions:** 0.3s ease for all interactions
- **Animations:**
  - Fade-in on scroll
  - Slide-up on page load
  - Scale on hover for cards

---

## Page Structure

### 1. Home Page (/)
- Hero section with video background
- Logo (fetched from IG)
- Tagline and CTA
- Featured work carousel
- Services preview
- Testimonials
- Instagram feed integration
- Contact CTA

### 2. Portfolio (/portfolio)
- Filterable video grid
- Categories: Pre-wedding, Wedding, Reception, Other
- Video thumbnails with hover preview
- Lightbox video player

### 3. Services (/services)
- Pricing packages
- Service breakdown
- Add-ons
- FAQ section

### 4. About (/about)
- Creator bio
- Team section
- Equipment/specialties
- Awards & recognition

### 5. Contact (/contact)
- Location map
- Contact form
- Social links (from IG bio)
- Response time info

### 6. Booking (/booking)
- Calendar-based appointment booking
- Service selection
- Quote request
- Payment initiation

### 7. Client Portal (/client-portal)
- Login with client code
- Upload area for clients
- Download QR codes for assets
- View uploaded content

### 8. Client Assets (/assets/[clientId])
- QR-accessible page
- Image/video gallery
- Download options
- Share functionality

---

## Database Schema

### Tables

```sql
-- Clients
CREATE TABLE clients (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  phone TEXT,
  client_code TEXT UNIQUE NOT NULL,
  event_date TEXT,
  event_type TEXT,
  package_type TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Videos
CREATE TABLE videos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL,
  thumbnail_url TEXT,
  video_url TEXT NOT NULL,
  embed_id TEXT,
  is_featured INTEGER DEFAULT 0,
  view_count INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Testimonials
CREATE TABLE testimonials (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  client_name TEXT NOT NULL,
  client_avatar TEXT,
  content TEXT NOT NULL,
  rating INTEGER DEFAULT 5,
  video_id INTEGER,
  is_featured INTEGER DEFAULT 0,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Bookings
CREATE TABLE bookings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  client_name TEXT NOT NULL,
  client_email TEXT NOT NULL,
  client_phone TEXT,
  event_date TEXT NOT NULL,
  event_type TEXT NOT NULL,
  package_type TEXT NOT NULL,
  message TEXT,
  status TEXT DEFAULT 'pending',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Client Uploads
CREATE TABLE client_uploads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  client_id INTEGER NOT NULL,
  file_name TEXT NOT NULL,
  file_type TEXT NOT NULL,
  file_url TEXT NOT NULL,
  uploaded_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (client_id) REFERENCES clients(id)
);

-- QR Codes
CREATE TABLE qr_codes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  client_id INTEGER NOT NULL,
  token TEXT UNIQUE NOT NULL,
  qr_url TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (client_id) REFERENCES clients(id)
);

-- Site Settings
CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
```

---

## API Endpoints

### Public API

- `GET /api/videos` - List all videos
- `GET /api/videos/[id]` - Get video details
- `GET /api/testimonials` - List testimonials
- `GET /api/portfolio` - Get portfolio data
- `GET /api/settings` - Get site settings
- `POST /api/bookings` - Create booking
- `GET /api/instagram` - Fetch IG data

### Client API (Authenticated)

- `POST /api/client/login` - Client login
- `GET /api/client/uploads` - List client uploads
- `POST /api/client/upload` - Upload file
- `GET /api/client/qr` - Generate QR code
- `GET /api/assets/[token]` - Access client assets (public via QR)

### Admin API

- `POST /api/admin/videos` - Add video
- `POST /api/admin/testimonials` - Add testimonial
- `POST /api/admin/settings` - Update settings

---

## Key Components

### Layout Components
- `Header` - Navigation with logo
- `Footer` - Social links, copyright
- `Layout` - Main wrapper

### UI Components
- `Button` - Primary, secondary, ghost variants
- `Card` - Content card with hover effects
- `Modal` - Overlay modal
- `Input` - Form inputs
- `TextArea` - Multi-line input
- `Select` - Dropdown selector
- `Calendar` - Date picker for booking
- `VideoPlayer` - Video embed wrapper
- `Lightbox` - Image/video lightbox
- `QRCode` - QR code generator
- `Loader` - Loading spinner
- `Toast` - Notification toasts

### Feature Components
- `HeroSection` - Home page hero
- `VideoGrid` - Portfolio grid
- `TestimonialCarousel` - Client reviews
- `PricingCard` - Service pricing
- `BookingForm` - Appointment form
- `ClientUpload` - File upload area
- `AssetGallery` - Client asset display
- `SocialLinks` - Social media icons

---

## Acceptance Criteria

1. ✓ Home page loads with hero video background
2. ✓ Logo displays from fetched or fallback source
3. ✓ Portfolio videos filterable by category
4. ✓ Booking form submits and stores bookings
5. ✓ Client portal accessible via client code
6. ✓ QR codes generate for client assets
7. ✓ Responsive on mobile, tablet, desktop
8. ✓ Pastel theme applied consistently
9. ✓ Animations smooth and performant
10. ✓ All pages accessible and navigable