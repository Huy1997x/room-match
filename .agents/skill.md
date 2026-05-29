# 🧠 SKILL.md — ROOMMATCH AI ENGINE SPEC

This file defines how AI should generate code, architecture, UI, and data flow for the RoomMatch application.

---

# 1. PROJECT CONTEXT

RoomMatch is a real-estate marketplace focused on:

- Renting rooms / apartments quickly
- Transparent pricing
- Easy comparison
- High trust listings

UX philosophy:

- “See → Compare → Decide in under 2 minutes”
- Reduce chat dependency
- Remove misleading listings

---

# 2. TECH STACK (STRICT)

Frontend:

- React (functional components only)
- TypeScript (strict mode ON)
- React Router OR Next.js App Router (choose one, do NOT mix)
- TailwindCSS (preferred) OR CSS Modules

State:

- Redux Toolkit → global UI state only
- React Query → server state only

API:

- Axios instance required
- Centralized API service layer

---

# 3. ARCHITECTURE RULES

Data Flow:
Backend API → Axios → React Query → UI → Redux Toolkit (UI only)

---

# 4. FOLDER STRUCTURE

src/
├── api/
├── hooks/
├── store/
├── components/
├── pages/
├── layouts/
├── utils/
├── types/

---

# 5. STATE RULES

Redux Toolkit:

- UI state only (filters, compare, saved rooms)

React Query:

- server data only (rooms, details, search)

---

# 6. DOMAIN MODEL

type Room = {
id: string;
title: string;
price: number;
area: number;
address: string;
distanceToCenter: number;
images: string[];
amenities: string[];
realityScore: number;
};

---

# 7. UI DESIGN RULES

Colors:
primary: #0062FF
background: #F7F8FA
card: #FFFFFF
textPrimary: #111827
textSecondary: #6B7280

Spacing: 4px grid system
Radius: 16px cards, 12px buttons

---

# 8. CORE COMPONENTS

- RoomCard
- FilterChip
- CompareButton
- RoomMapPreview

---

# 9. CORE FEATURES

Home:

- list rooms
- filter
- infinite scroll

Room Detail:

- gallery
- price breakdown
- amenities
- map
- landlord info

Compare:

- side-by-side rooms (2–4)

Map:

- clustered pins

---

# 10. API RULES

Use Axios only via:

- axiosClient.ts
- room.api.ts
- auth.api.ts

NO direct fetch in UI.

---

# 11. REACT QUERY RULES

- staleTime: 1–3 min
- keepPreviousData: true
- retry: 1–2 times

---

# 12. AI CODE RULES

- functional components only
- TypeScript required
- no business logic in JSX
- reuse components

---

# END
