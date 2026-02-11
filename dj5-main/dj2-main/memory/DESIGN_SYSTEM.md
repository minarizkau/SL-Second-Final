# Soul Alignment - Design System Documentation

## Brand Identity

### Color Palette

**Primary Colors:**
- Deep Purple: `#8B5CF6` - Main brand accent
- Dark Purple: `#7C3AED` - Hover states
- Light Purple: `#A78BFA` - Highlights

**Secondary Colors:**
- Pink/Magenta: `#EC4899` - Energy and excitement
- Dark Pink: `#DB2777` - Active states
- Light Pink: `#F472B6` - Soft accents

**Accent Colors:**
- Electric Blue: `#06B6D4` - Information highlights
- Gold/Amber: `#F59E0B` - Premium touches

**Backgrounds:**
- Deep Black: `#0a0a0a` - Primary background
- Dark Gray: `#151515` - Secondary sections
- Medium Gray: `#1f1f1f` - Card backgrounds

**Text Colors:**
- Primary: `#ffffff` (white)
- Secondary: `rgba(255, 255, 255, 0.8)`
- Muted: `rgba(255, 255, 255, 0.6)`

## Typography

**Font Families:**
- Body: System UI stack (-apple-system, BlinkMacSystemFont, 'Segoe UI', etc.)
- Display: Same as body but with 800 weight
- Mono: 'Courier New', Courier, monospace

**Font Weights:**
- Regular: 400
- Medium: 500
- Semi-bold: 600
- Bold: 700
- Extra Bold: 800

## Component Styles

### Buttons

**Primary CTA:**
```css
background: linear-gradient(135deg, #8B5CF6, #EC4899);
padding: 1rem 2rem;
border-radius: 9999px; /* Full rounded */
font-family: monospace;
text-transform: uppercase;
letter-spacing: 0.05em;
transition: all 0.3s ease;
```

**Hover State:**
```css
transform: scale(1.05);
box-shadow: 0 10px 30px rgba(139, 92, 246, 0.4);
```

### Cards

**Base Style:**
```css
background: #1f1f1f;
border-radius: 0.5rem;
padding: 1.5rem;
transition: all 0.3s ease;
```

**Hover Effect:**
```css
transform: translateY(-4px);
box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
```

### Navigation

**Fixed Header:**
- Transparent on top
- `bg-black/95` with backdrop blur when scrolled
- Border bottom: `1px solid rgba(255, 255, 255, 0.1)`

**Logo:**
- Gradient text: Purple to Pink
- Hover: Lighter gradient

**Menu Items:**
- Default: `rgba(255, 255, 255, 0.8)`
- Hover: `rgba(255, 255, 255, 1)`

## Effects & Animations

### Transitions
- Default: `all 0.3s cubic-bezier(0.4, 0, 0.2, 1)`
- Slow: `all 0.5s ease`
- Fast: `all 0.15s ease`

### Hover Animations
- Scale: `transform: scale(1.05)`
- Lift: `transform: translateY(-4px)`
- Glow: `box-shadow: 0 0 20px rgba(139, 92, 246, 0.3)`

### Scrollbar
- Track: Dark gray (`#151515`)
- Thumb: Purple to Pink gradient
- Width: 12px

## Layout Guidelines

### Spacing Scale
- xs: 0.25rem (4px)
- sm: 0.5rem (8px)
- md: 1rem (16px)
- lg: 1.5rem (24px)
- xl: 2rem (32px)
- 2xl: 3rem (48px)
- 3xl: 4rem (64px)

### Container
- Max width: 1920px
- Padding: 1rem (mobile), 2rem (desktop)
- Margin: 0 auto

### Grid System
- Base: 12 columns
- Gap: 1.5rem
- Mobile: Full width (12 columns)
- Tablet: 4 columns (span 4)
- Desktop: 3 columns (span 3)

## Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1023px
- Desktop: 1024px - 1279px
- Large Desktop: ≥ 1280px

## Accessibility

### Focus States
- Outline: 2px solid purple (`#8B5CF6`)
- Offset: 2px
- Applied to all interactive elements

### Color Contrast
- All text meets WCAG AA standards
- Primary text on dark backgrounds: white
- Secondary text: 80% opacity minimum

### Interactive Elements
- Minimum touch target: 44x44px
- Clear hover/active states
- Keyboard navigation support

## Multimedia Integration

### Images
- Object-fit: cover for hero images
- Aspect ratio: Maintained
- Loading: Lazy load below fold
- Hover: `transform: scale(1.05)`, `filter: brightness(1.1)`

### Videos (YouTube)
- Aspect ratio: 16:9
- Border radius: 0.5rem
- Autoplay: Muted by default
- Controls: Hidden on hero, visible in content

### Embeds (Eventbrite)
- Aspect ratio: 16:9
- Border radius: 0.5rem
- Background: Dark gray (`#151515`)

## Usage Guidelines

### Do's
✓ Use gradient buttons for primary CTAs
✓ Maintain consistent rounded corners (full for buttons, 0.5rem for cards)
✓ Apply hover effects to all interactive elements
✓ Use moody, dark backgrounds with vibrant accents
✓ Ensure text has sufficient contrast
✓ Use monospace font for labels and buttons

### Don'ts
✗ Don't use flat white buttons
✗ Don't mix border radius styles
✗ Don't use bright backgrounds
✗ Don't neglect hover states
✗ Don't use emojis as icons
✗ Don't overcrowd with gradients

## Brand Voice

**Tone:**
- Energetic yet sophisticated
- Professional but approachable
- Music-focused and passionate

**Messaging:**
- Emphasize experience and quality
- Highlight artist credentials
- Create FOMO for events
- Build community connection

