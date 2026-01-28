# Catering Booking System

A reusable, modern booking system for catering businesses. Built with Next.js 14, TypeScript, Tailwind CSS, Clerk (authentication), Supabase (database), Stripe (payments), and Resend (email).

## Features

- **Landing Page** - Beautiful responsive design with services, menu, gallery, and contact sections
- **Online Booking** - Multi-step booking form with date/time selection, package selection, and customization
- **Payment Integration** - Stripe checkout for secure deposit payments
- **Email Notifications** - Automated confirmation emails to customers and owner notifications
- **Customer Dashboard** - View and track booking history (requires sign-in)
- **Admin Dashboard** - Manage all bookings, view today's events, track revenue
- **Capacity Management** - Automatic limiting to prevent overbooking (configurable max events per day)
- **Fully Configurable** - Easy rebranding via configuration files

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Auth | Clerk |
| Database | Supabase |
| Payments | Stripe |
| Email | Resend |

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Copy `.env.example` to `.env.local` and fill in your credentials:

```bash
cp .env.example .env.local
```

Required services:
- **Clerk** - https://dashboard.clerk.com (authentication)
- **Supabase** - https://supabase.com (database)
- **Stripe** - https://dashboard.stripe.com (payments)
- **Resend** - https://resend.com (email)

### 3. Set Up Database

Run the SQL schema in your Supabase project:

1. Go to Supabase Dashboard → SQL Editor
2. Copy contents of `supabase/schema.sql`
3. Run the query

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

## Configuration

### Rebranding for a New Client

Simply update these configuration files:

#### `src/config/site.config.ts`
- Business name, tagline, description
- Contact information (phones, email)
- Service area and years in business
- Brand colors
- SEO metadata

#### `src/config/menu.config.ts`
- Service packages and pricing tiers
- Menu items (meats, seafood, vegetarian options)
- Extras and à la carte items
- Included items with each package

#### `src/config/booking.config.ts`
- Maximum events per day
- Advance booking requirements
- Operating hours and days
- Blocked dates (holidays)
- Deposit settings (percentage/fixed, minimum)
- Cancellation policy

### Images

Replace images in `/public/images/`:
- `tacos-hero.jpg` - Hero section background
- `spread.jpg`, `tacos.jpg` - Gallery images
- Add your own gallery images

## Project Structure

```
catering-booking/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── admin/              # Admin dashboard
│   │   ├── api/                # API routes (checkout, webhook, availability)
│   │   ├── booking/            # Booking form and result pages
│   │   ├── dashboard/          # Customer dashboard
│   │   ├── sign-in/            # Clerk sign-in page
│   │   └── sign-up/            # Clerk sign-up page
│   ├── components/             # React components
│   │   ├── booking/            # Booking form components
│   │   └── *.tsx               # Landing page components
│   ├── config/                 # Configuration files
│   ├── lib/                    # Utility functions and clients
│   └── types/                  # TypeScript type definitions
├── public/images/              # Static images
├── supabase/                   # Database schema
└── .env.example                # Environment variables template
```

## Stripe Webhooks

For production, set up a Stripe webhook endpoint:

1. Go to Stripe Dashboard → Developers → Webhooks
2. Add endpoint: `https://yourdomain.com/api/webhook`
3. Select events: `checkout.session.completed`, `checkout.session.expired`, `payment_intent.payment_failed`
4. Copy the webhook secret to `STRIPE_WEBHOOK_SECRET` in `.env.local`

For local development, use Stripe CLI:

```bash
stripe listen --forward-to localhost:3000/api/webhook
```

## Admin Access

To grant admin access:

1. Create an account and note the Clerk user ID
2. Add the user ID to `ADMIN_USER_IDS` in `.env.local` (comma-separated for multiple admins)

```
ADMIN_USER_IDS=user_2abc123,user_2xyz789
```

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms

Build the production bundle:

```bash
npm run build
npm start
```

## License

MIT
