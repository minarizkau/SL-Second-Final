# Soul Alignment DJ Duo Website - Product Requirements Document

## Original Problem Statement
Create a comprehensive website for Soul Alignment, the DJ duo of Chelsea Banno and Joey Jackson. The website features artist pages, venue information for Serum Melbourne, events/appearances pages, SoundCloud integration, and a working booking form.

## Architecture & Technology Stack
- **Frontend**: React 19 with React Router DOM
- **Styling**: Tailwind CSS with custom design system (black & silver metallic theme)
- **UI Components**: shadcn/ui components
- **Icons**: lucide-react
- **Backend**: FastAPI with Python
- **Database**: MongoDB with Motor async driver
- **Fonts**: Audiowide, Electrolize, Orbitron (Google Fonts)

## User Personas
- **Primary**: Event-goers and electronic music fans looking to discover DJ performances
- **Secondary**: Venue bookers and event organizers seeking to book Soul Alignment
- **Tertiary**: Existing fans wanting to stay updated on upcoming shows

## Core Requirements (Static)
### Pages
- Homepage with hero section, video, social links
- Individual artist pages (Chelsea Banno, Joey Jackson)
- Serum Melbourne venue page
- Events page
- Past Appearances page

### Features
- Responsive navigation with dropdown menus
- YouTube video embeds with video context management
- SoundCloud track integration
- Image lightbox for galleries
- Booking form with backend API

## What's Been Implemented

### Phase 1: Initial Setup (February 11, 2026) ✓
- ✅ Homepage with hero section, Soul Alignment logo, social media buttons
- ✅ Navigation component with artists/serum submenus
- ✅ About section with Meet the Artists CTAs
- ✅ Upcoming Appearances section with event cards
- ✅ SoundCloud tracks integration
- ✅ Chelsea Banno artist page (/artist/chelsea)
- ✅ Joey Jackson artist page (/artist/joey)
- ✅ Serum Melbourne venue page (/serum)
- ✅ Events page (/events)
- ✅ Past Appearances page (/appearances)
- ✅ Footer with social links
- ✅ Image lightbox component
- ✅ YouTube video component with context
- ✅ Scroll to top functionality

### Backend API (February 11, 2026) ✓
- ✅ Health check endpoint (/api/health)
- ✅ Booking form API (/api/bookings) - POST/GET
- ✅ Contact form API (/api/contact) - POST
- ✅ Status check API (/api/status)
- ✅ MongoDB integration for data persistence

### Design System ✓
- Black & silver metallic color scheme
- Psytrance-themed fonts (Audiowide, Electrolize, Orbitron)
- Custom CSS variables for consistency
- Gradient buttons and hover effects
- Dark backgrounds with light text

## Prioritized Backlog

### P0 Features (Next Phase)
- Email notification system for bookings
- Admin panel for booking management
- Newsletter signup

### P1 Features
- Real-time social media feed integration
- Event calendar view
- Music player widget
- SEO optimization

### P2 Features
- Blog/news section
- Fan testimonials
- Press kit download
- Multi-language support

## Next Tasks
1. Add email notifications for new bookings
2. Create admin dashboard for booking management
3. Implement newsletter signup
4. Add more interactivity to events section
5. Optimize images for faster loading

## Technical Notes
- All backend API routes prefixed with /api
- MongoDB used for bookings, contacts, and status checks
- YouTube autoplay restricted by browser policies (muted by default)
- All external links open in new tabs
- Booking form integrated with real backend API (not mocked)
