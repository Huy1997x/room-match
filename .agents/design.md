# ROOMMATCH — AI DESIGN SYSTEM SPEC

## 1. PRODUCT OVERVIEW

RoomMatch is a modern rental marketplace for rooms, apartments, and shared housing.

It focuses on:
- Fast property discovery
- Easy comparison
- Clear decision-making
- Smooth booking experience

Inspired by Airbnb + Facebook Marketplace, optimized for mobile-first usage.

---

## 2. DESIGN PRINCIPLES

### Core Principles
- Speed first: users decide within seconds
- Visual clarity: minimal cognitive load
- Trust-driven UI: verified listings, clear pricing
- Mobile-first: 80% usage is mobile
- Card-based browsing: everything is scannable

---

## 3. DESIGN TOKENS

### Colors

colors = {
  primary: "#3B82F6",
  primaryDark: "#1D4ED8",
  background: "#0B0F1A",
  surface: "#111827",
  card: "#1F2937",
  border: "#2D3748",

  textPrimary: "#FFFFFF",
  textSecondary: "#A1A1AA",
  textMuted: "#6B7280",

  success: "#22C55E",
  warning: "#F59E0B",
  error: "#EF4444"
}

---

### Typography

font = {
  family: "Inter, system-ui, sans-serif",
  size: {
    xs: "12px",
    sm: "14px",
    md: "16px",
    lg: "18px",
    xl: "22px",
    xxl: "28px",
    hero: "36px"
  },
  weight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700
  }
}

---

### Spacing System

spacing = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64]

---

### Radius

radius = {
  sm: "8px",
  md: "12px",
  lg: "16px",
  xl: "24px"
}

---

## 4. DESIGN STYLE

### Visual Style
- Dark modern UI (default)
- Soft shadows, blurred background layers
- Glassmorphism cards (light usage)
- Rounded corners everywhere
- High contrast for readability

---

## 5. CORE SCREENS

### 1. Home Feed
- Search bar (sticky top)
- Filter chips (price, area, type)
- Infinite scroll listing cards
- Map toggle view

Card includes:
- Image carousel
- Price per month
- Location
- Rating / trust badge
- Save button

---

### 2. Property Detail
- Full image gallery
- Price highlight section
- Host info
- Amenities grid
- Availability calendar
- CTA: “Contact / Book now”

---

### 3. Search & Filter
- Multi-step filter drawer
- Price range slider
- Area selection
- Room type selector
- Instant results update (React Query)

---

### 4. Favorites
- Saved listings grid
- Compare mode
- Remove / share actions

---

### 5. Map View
- Pins clustered by area
- Price labels on markers
- Bottom sheet listing preview

---

## 6. COMPONENT SYSTEM

- Button
- Input
- Card
- Modal
- BottomSheet
- Badge
- Tag/Chip
- Slider
- ImageCarousel
- SkeletonLoader

---

## 7. STATE MANAGEMENT (Redux Toolkit)

Modules:

- authSlice
- filterSlice
- propertySlice
- favoriteSlice
- uiSlice (modal, loading, toast)

---

## 8. DATA FETCHING (React Query)

Base URL:
/api/v1

Endpoints:
- GET /properties
- GET /properties/:id
- POST /auth/login
- POST /favorites
- GET /filters

Cache strategy:
- properties: 5 min cache
- detail: stale-while-revalidate
- filters: persistent cache

---

## 9. UX BEHAVIOR

- Instant search (debounced 300ms)
- Skeleton loading for all lists
- Optimistic UI for favorites
- Infinite scroll instead of pagination
- Bottom sheet for mobile actions

---

## 10. MOBILE-FIRST RULES

- Bottom navigation fixed
- One primary CTA per screen
- Avoid hover states
- Thumb-friendly spacing (min 44px touch target)

---

## 11. ANIMATION SYSTEM

- Page transition: fade + slide up
- Card hover: scale 1.02 (desktop only)
- Bottom sheet: spring animation
- Loading: shimmer skeleton

---

## 12. ACCESSIBILITY

- Contrast AA minimum
- Keyboard navigation support
- Screen reader labels
- Focus states visible

---

## 13. AI DESIGN INSTRUCTIONS

When generating UI:
- Always prefer card-based layout
- Use dark theme by default
- Keep spacing consistent (8pt grid)
- Optimize for mobile-first screens
- Avoid dense text blocks
- Use visual hierarchy (price > image > metadata)
- Ensure all screens are scroll-first design

---

END

