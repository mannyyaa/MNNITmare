# MNNIT Allahabad Website — Frontend Replica

> **Phase 1 of a Worst UI/UX Competition Project**
> 
> This is an unofficial, frontend-only prototype created for a UI/UX competition. It is not affiliated with or endorsed by Motilal Nehru National Institute of Technology Allahabad.  
> Official website: [www.mnnit.ac.in](https://www.mnnit.ac.in)

---

## Overview

A visually faithful React frontend recreation of the official MNNIT Allahabad website, built for Phase 1 of a progressive UI/UX competition project. Phase 1 focuses on accurate replication; later phases will introduce intentional UI/UX disasters.

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 + Vite 8 | Frontend framework & build tool |
| Tailwind CSS v4 | Utility styling |
| React Router DOM v7 | Client-side routing |
| Lucide React | Icon library (available, not yet wired) |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Production build
npm run build
```

The dev server starts at **http://localhost:5173/**

## Project Structure

```
src/
├── components/
│   ├── Layout.jsx          # Shared page wrapper
│   ├── TopBar.jsx          # Accessibility + font-size controls bar
│   ├── Header.jsx          # Logo, institute name, national emblem
│   ├── Navbar.jsx          # Main nav with multi-level dropdowns
│   ├── HeroCarousel.jsx    # Auto-cycling image slider
│   ├── Announcements.jsx   # Scrolling notices + tenders panel
│   ├── NewsEvents.jsx      # Tabbed news/events section
│   ├── QuickLinks.jsx      # Right-sidebar quick access links
│   ├── EConnect.jsx        # e-Connect / Collaboration / National Programmes
│   ├── InstituteStats.jsx  # Key institute stats bar
│   ├── Breadcrumb.jsx      # Path breadcrumb
│   ├── DisclaimerBanner.jsx# Dismissable unofficial replica notice
│   └── Footer.jsx          # Full multi-column footer
│
├── pages/
│   ├── Home.jsx            # Homepage (fully implemented)
│   ├── Institute.jsx       # About MNNIT page
│   ├── Academics.jsx       # Academic programmes listing
│   ├── Departments.jsx     # Departments overview grid
│   ├── Contact.jsx         # Contact info + map
│   ├── PlaceholderPage.jsx # Reusable placeholder for unimplemented pages
│   └── NotFound.jsx        # 404 page
│
├── data/
│   ├── navigation.js       # Full 3-level nav hierarchy from MNNIT site
│   └── notices.js          # Sample notices, news, carousel, quick-links data
│
└── index.css               # Custom styles matching MNNIT visual identity
```

## Implemented Pages

| Page | Route | Status |
|------|-------|--------|
| Homepage | `/` | ✅ Fully implemented |
| Institute / About | `/institute` | ✅ Implemented |
| Academics | `/academic` | ✅ Implemented |
| Departments | `/department` | ✅ Implemented |
| Contact | `/contact` | ✅ Implemented |
| All sub-pages | `/*` | 🚧 Placeholder |

## Color Scheme

Matches the original MNNIT website:

- **Primary blue:** `#003580`
- **Accent red:** `#cc0000`
- **Link colour:** `#003580`
- **Background:** `#ffffff`
- **Text:** `#333333`

## Known Limitations / Missing Elements

1. **Image assets** — The carousel and header images reference the live MNNIT server (`www.mnnit.ac.in/images/...`). They render if the browser can reach the MNNIT server; otherwise fallback placeholders are shown. Local copies are not included to avoid copyright issues.

2. **Logo / National Emblem** — Same as above; fallback SVG/CSS logos display when images fail to load.

3. **Scrolling notices** — Sample data only. Real notices change daily on the live site.

4. **Internal sub-pages** — All department, facility, and research sub-pages are placeholder shells with the correct URL routing structure. Full content recreation is deferred to later phases.

5. **Search functionality** — The original site has a search box; this replica has the visual shell only.

6. **Academic Portal / External links** — Point to `#` since they require the live MNNIT backend.

7. **PDF downloads** — All document links are `#` placeholders.

## Phase Roadmap

- **Phase 1 (current):** Accurate visual replica, normal interactions
- **Phase 2:** Introduce intentional UI/UX disasters for the competition

---

*Built for educational/competition purposes only. No copyright infringement intended.*
