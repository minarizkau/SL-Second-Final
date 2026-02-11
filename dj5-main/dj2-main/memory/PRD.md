# Soul Alignment Homepage - Product Requirements Document

## Original Problem Statement
Create a homepage for Soul Alignment, featuring a large hero image of the two DJs and an autoplay YouTube video [https://m.youtube.com/watch?v=JUy-ahauKak]. Include a prominent "Book Now" button linked to the booking page. Below, add a brief introduction about Soul Alignment with photos and links to their Instagram and SoundCloud. Also, display upcoming events and a section about Serum nightclub with a link to purchase tickets.

**Phase 2 Addition (December 6, 2025):**
Create dedicated artist pages for Chelsea and Joey that include detailed biography, photos from Instagram, embedded SoundCloud tracks, YouTube videos, past performances list, and booking form.

**Phase 3 Addition (December 6, 2025):**
Create a dedicated page for Serum nightclub featuring club information, history, ambiance details, embedded Eventbrite ticket link, and prominent "Buy Tickets" CTAs.

**Phase 4 Addition (December 6, 2025):**
Implement cohesive design system with moody club vibe aesthetic, including unified navigation component, purple-to-pink gradient color scheme, consistent button styles, and seamless multimedia integration across all pages.

**Phase 5 - Complete Redesign (December 6, 2025):**
Major website overhaul including Serum Brisbane → Melbourne migration, real social media links integration, persistent music player that plays throughout entire site, and updated artist bios reflecting Melbourne scene.

## User Personas
- **Primary**: Event-goers and electronic music fans looking to discover DJ performances
- **Secondary**: Venue bookers and event organizers seeking to book Soul Alignment or individual artists
- **Tertiary**: Existing fans wanting to stay updated on upcoming shows and learn more about the artists

## Core Requirements (Static)

### Homepage Sections
- Full-screen hero with YouTube video background
- About Soul Alignment with artist navigation
- Upcoming events showcase
- Serum nightclub information
- Footer with social links

### Artist Pages (Chelsea & Joey)
- Individual hero section with professional images
- Detailed biography and background
- Photo gallery (4 images per artist)
- Music section with SoundCloud and YouTube embeds
- Past performances list (6+ major events)
- Specialties and achievements
- Interactive booking form
- Social media links (Instagram, SoundCloud, YouTube)

## Architecture & Technology Stack
- **Frontend**: React with shadcn/ui components
- **Styling**: Tailwind CSS with custom design system
- **Icons**: lucide-react
- **Router**: React Router DOM
- **Mock Data**: Local mock.js file for content
- **Forms**: Controlled components with state management

## What's Been Implemented

### Phase 1: Homepage (December 6, 2025) ✓
- ✅ Hero section with YouTube video background and autoplay
- ✅ About section with DJ bio and social links
- ✅ Events section with 3 upcoming events
- ✅ Serum nightclub section with features
- ✅ Footer with social links
- ✅ Professional DJ and nightclub images sourced
- ✅ Responsive design (mobile-first approach)

### Phase 4: Cohesive Design System & Navigation (December 6, 2025) ✓
- ✅ **Moody Club Vibe Color Scheme:**
  - Purple-to-pink gradients (#8B5CF6 to #EC4899)
  - Deep black backgrounds (#0a0a0a, #151515)
  - Accent colors: Electric blue, gold/amber
  - Custom CSS variables for consistency
- ✅ **Unified Navigation Component:**
  - Fixed/sticky header with transparent-to-solid transition
  - Gradient logo (purple to pink)
  - Desktop menu with hover effects
  - Mobile responsive hamburger menu
  - Artists dropdown submenu
  - Prominent "Get Tickets" CTA button
- ✅ **Consistent Button Styles:**
  - All primary CTAs use purple-to-pink gradient
  - Rounded-full (pill shape) for all buttons
  - Monospace uppercase text
  - Scale and glow hover effects
  - Consistent across all pages
- ✅ **Enhanced Visual Effects:**
  - Custom gradient scrollbar
  - Smooth transitions (0.3s cubic-bezier)
  - Card hover lift effects
  - Image hover zoom and brightness
  - Neon glow effects on interactive elements
- ✅ **Typography System:**
  - Consistent font hierarchy
  - Display font for headings (800 weight)
  - Monospace for labels and buttons
  - Proper line heights and letter spacing
- ✅ **Multimedia Integration:**
  - YouTube embeds with consistent aspect ratios
  - Eventbrite iframe styling
  - Loading states and placeholders
  - Smooth image transitions
- ✅ **Accessibility:**
  - Focus states with purple outline
  - WCAG AA color contrast
  - Keyboard navigation support
  - Touch-friendly targets (44x44px minimum)
- ✅ **Updated All Pages:**
  - Home page with navigation
  - Chelsea artist page with new colors
  - Joey artist page with new colors
  - Serum page with new colors
  - Booking form with gradient buttons
- ✅ **Design System Documentation:**
  - Created /app/memory/DESIGN_SYSTEM.md
  - Complete color palette reference
  - Component style guidelines
  - Usage do's and don'ts
  - Brand voice guidelines

### Phase 5: Complete Redesign - Melbourne Migration & Persistent Music Player (December 6, 2025) ✓

**1. Serum Brisbane → Melbourne Migration:**
- ✅ Replaced all "Serum Brisbane" references with "Serum Melbourne"
- ✅ Updated location: Melbourne, Victoria, Australia
- ✅ Added real social media links:
  - Instagram: https://www.instagram.com/serum.melbourne
  - Facebook: https://www.facebook.com/share/16sGgbyFFZ
  - Eventbrite: https://www.eventbrite.com.au/e/serum-presents-klab-ger-laura-king-aus-tickets-1978042312805
- ✅ Updated venue description for Melbourne scene
- ✅ Revised history and milestones
- ✅ Facebook button integration in hero and sections

**2. Real Social Media Links Integration:**
- ✅ Soul Alignment official:
  - Instagram: https://www.instagram.com/soulalignment_official
  - SoundCloud: https://m.soundcloud.com/soulalignmentdj
  - YouTube: https://m.youtube.com/@SoulAlignment_official
- ✅ Chelsea Banno: https://www.instagram.com/chelseabanno
- ✅ Joey Jackson: https://www.instagram.com/joey_jackson__
- ✅ All links updated in navigation, footers, and artist pages

**3. Revolutionary Persistent Music Player:**
- ✅ Created MusicPlayerContext for global audio state
- ✅ Built PersistentMusicPlayer floating component
- ✅ Features:
  - Autoplays featured Soul Alignment video on site load
  - Continues playing during navigation between all pages
  - Floating player in bottom-right corner (z-index 100)
  - Play/Pause control
  - Volume slider (0-100)
  - Mute/Unmute button
  - "Now Playing: Soul Alignment" indicator
  - Expands on hover to show full controls
  - Pulsing animation when playing
  - Auto-loops video
  - Uses YouTube IFrame API
  - Hidden video player (audio-only experience)
  - No page reload or audio interruption during navigation

**4. Content Updates:**
- ✅ Chelsea Banno bio: Melbourne-focused, updated achievements
- ✅ Joey Jackson bio: Melbourne warehouse scene, updated performances
- ✅ Soul Alignment bio: Melbourne residents emphasis
- ✅ All events: Serum Melbourne venue
- ✅ Footer: "Resident DJs at Serum Melbourne"
- ✅ Navigation: "Serum Melbourne" menu item

**Files Created:**
- `/app/frontend/src/context/MusicPlayerContext.jsx` - Global music player state
- `/app/frontend/src/components/PersistentMusicPlayer.jsx` - Floating player UI
- `/app/memory/REDESIGN_SUMMARY.md` - Complete redesign documentation

**Files Updated:**
- `/app/frontend/src/App.js` - Wrapped with MusicPlayerProvider
- `/app/frontend/src/data/mock.js` - Complete data overhaul (all real links)
- `/app/frontend/src/components/SerumSection.jsx` - Melbourne + Facebook
- `/app/frontend/src/pages/SerumPage.jsx` - Melbourne hero with social buttons
- `/app/frontend/src/components/Navigation.jsx` - "Serum Melbourne" label
- `/app/frontend/src/components/Footer.jsx` - Melbourne branding

**Technical Implementation:**
- Context Provider wraps entire app
- YouTube player hidden (0x0) for audio-only
- Player persists across React Router navigation
- Volume state management
- Auto-loop functionality
- Responsive design (expands on hover)

**User Experience:**
- Music enhances entire browsing session
- Seamless audio during page transitions
- User control over audio (play/pause/volume/mute)
- Non-intrusive floating design
- Clear "Now Playing" feedback
- CSS Variables in App.css for theme consistency
- Reusable Navigation component across all pages
- Gradient utilities and effects
- Responsive breakpoints and mobile-first approach
- ✅ Created dedicated page at `/serum` route
- ✅ Comprehensive club data in mock.js:
  - Detailed about and mission statement
  - Complete history with 6 milestone timeline (2018-2024)
  - 6 key features (sound system, lighting, capacity, bar, atmosphere, hours)
  - Practical information (address, hours, dress code, age restriction)
  - 6 professional nightclub interior images
- ✅ Hero section with dramatic crowd image and prominent CTAs
- ✅ About section with mission statement and image gallery
- ✅ History section with timeline visualization
- ✅ "The Serum Experience" features section with icon cards:
  - World-Class Sound System (Funktion-One)
  - Immersive Lighting Design
  - Intimate Capacity (400 people)
  - Premium Bar Service
  - Underground Atmosphere
  - Late Night Sessions (until 5am)
- ✅ Upcoming events section with featured event
- ✅ Embedded Eventbrite iframe for ticket purchases
- ✅ Multiple "Buy Tickets" CTAs throughout page
- ✅ "Plan Your Visit" section with:
  - Location details
  - Contact information
  - Opening hours (Thu-Sat)
  - Entry requirements and dress code
- ✅ Navigation from homepage Serum section
- ✅ Back button to return to homepage
- ✅ Fully responsive design
- ✅ Created dedicated pages for Chelsea Banno and Joey Jackson
- ✅ Dynamic routing: `/artist/chelsea` and `/artist/joey`
- ✅ Individual artist data in mock.js:
  - Detailed biographies (150+ words each)
  - 4 professional images per artist
  - Music specialties (Deep House, Techno, etc.)
  - Career achievements
  - 6 past performance entries each
- ✅ Hero sections with artist photos and taglines
- ✅ Biography sections with photo grids
- ✅ Music sections with:
  - SoundCloud profile links
  - Embedded YouTube videos
  - Direct links to view all content
- ✅ Past performances displayed in grid format with dates and venues
- ✅ Interactive booking form component:
  - Name, email, phone fields
  - Event type and date selection
  - Venue/location input
  - Additional details textarea
  - Form submission with success message
  - Mock submission (ready for backend integration)
- ✅ Navigation from homepage "Meet the Artists" section
- ✅ Back button to return to homepage
- ✅ Responsive design across all sections

### Files Created/Updated
**Phase 1:**
- `/app/frontend/src/data/mock.js` - Mock data for all sections
- `/app/frontend/src/pages/Home.jsx` - Main homepage component
- `/app/frontend/src/components/HeroSection.jsx`
- `/app/frontend/src/components/AboutSection.jsx`
- `/app/frontend/src/components/EventsSection.jsx`
- `/app/frontend/src/components/SerumSection.jsx`
- `/app/frontend/src/components/Footer.jsx`
- `/app/frontend/src/App.css` - Custom styles and animations
- Updated `/app/frontend/src/App.js`

**Phase 2:**
- `/app/frontend/src/data/mock.js` - Added artistsData for Chelsea and Joey
- `/app/frontend/src/pages/ArtistPage.jsx` - Reusable artist page component
- `/app/frontend/src/components/BookingForm.jsx` - Interactive booking form
- Updated `/app/frontend/src/components/AboutSection.jsx` - Added artist navigation buttons
- Updated `/app/frontend/src/App.js` - Added artist page routes

**Phase 3:**
- Updated `/app/frontend/src/data/mock.js` - Added serumClubData with comprehensive venue information
- `/app/frontend/src/pages/SerumPage.jsx` - Complete Serum nightclub page
- Updated `/app/frontend/src/components/SerumSection.jsx` - Changed CTA to navigate to dedicated page
- Updated `/app/frontend/src/App.js` - Added `/serum` route

**Phase 4:**
- Updated `/app/frontend/src/App.css` - Complete design system with CSS variables, gradients, animations
- `/app/frontend/src/components/Navigation.jsx` - Unified navigation component with mobile menu
- Updated `/app/frontend/src/pages/Home.jsx` - Added Navigation component
- Updated `/app/frontend/src/pages/ArtistPage.jsx` - Added Navigation, updated color scheme
- Updated `/app/frontend/src/pages/SerumPage.jsx` - Added Navigation, updated color scheme
- Updated `/app/frontend/src/components/HeroSection.jsx` - Gradient button styles
- Updated `/app/frontend/src/components/AboutSection.jsx` - Gradient button styles
- Updated `/app/frontend/src/components/EventsSection.jsx` - Gradient button styles
- Updated `/app/frontend/src/components/SerumSection.jsx` - Gradient button styles
- Updated `/app/frontend/src/components/BookingForm.jsx` - Gradient button styles
- Created `/app/memory/DESIGN_SYSTEM.md` - Complete design system documentation

## Prioritized Backlog

### P0 Features (Next Phase)
- Backend API development for booking forms
- Email notification system for bookings
- Database integration for events and bookings
- Admin panel for event and artist management
- Real SoundCloud and YouTube API integration

### P1 Features
- Newsletter signup
- Extended photo galleries with Instagram API
- Music player integration (SoundCloud widget)
- Event calendar view
- SEO optimization
- Social media sharing features

### P2 Features
- Blog/news section
- Fan testimonials
- Video gallery
- Event ticket integration API
- Live social media feed
- Press kit download section

## Next Tasks
1. Backend development for booking form submissions
2. Email integration for booking inquiries
3. Database setup for storing bookings and events
4. Content updates with actual artist photos
5. Deploy to production

## Technical Notes
- YouTube autoplay may be restricted by browser policies (muted by default)
- All external links open in new tabs
- Images sourced from professional stock photography
- Design follows modern nightclub/electronic music aesthetic
- Booking form uses mock submission (console.log) - ready for backend API integration
- Artist pages use URL parameters for dynamic routing
- Instagram URLs provided for reference (actual photos from stock for now)
