import React from 'react';
import Layout from '../components/Layout.jsx';
import AnnouncementTicker from '../components/AnnouncementTicker.jsx';
import HeroCarousel from '../components/HeroCarousel.jsx';
import AnnouncementsPanel from '../components/AnnouncementsPanel.jsx';
import QuickLinkButtons from '../components/QuickLinkButtons.jsx';

/*
 * Layout mirrors the screenshot:
 *
 *  ┌─────────────────── 1180px container ──────────────────────┐
 *  │  [red scrolling ticker]                                    │
 *  │  ┌──── ~790px ────┐  ┌──── ~370px ────┐                   │
 *  │  │  Carousel      │  │  ANNOUNCEMENTS │                   │
 *  │  │  (image+caption│  │  (scrolling    │                   │
 *  │  │   + arrows)    │  │   list)        │                   │
 *  │  └────────────────┘  └────────────────┘                   │
 *  │  [3 rows of turquoise quick-link buttons]                  │
 *  └───────────────────────────────────────────────────────────┘
 */

const CAROUSEL_H = 320; // px — matches screenshot proportions

const Home = () => (
  <Layout showBreadcrumb={false}>
    {/* ── Announcement ticker ──────────────────────────────── */}
    <AnnouncementTicker />

    {/* ── Main container ───────────────────────────────────── */}
    <div className="mnnit-container" style={{ paddingTop: '10px', paddingBottom: '16px' }}>

      {/* ── Two-column row: Carousel | Announcements ─────── */}
      <div style={{ display: 'flex', gap: '0', marginBottom: '14px', background: '#fff', border: '1px solid #ddd' }}>

        {/* LEFT — Carousel (~790px) */}
        <div style={{ flex: '0 0 68%', minWidth: 0 }}>
          <HeroCarousel height={CAROUSEL_H} />
        </div>

        {/* RIGHT — Announcements (~370px) */}
        <div style={{ flex: '0 0 32%', minWidth: 0 }}>
          <AnnouncementsPanel height={CAROUSEL_H} />
        </div>
      </div>

      {/* ── Quick-link button rows ───────────────────────── */}
      <QuickLinkButtons />

    </div>
  </Layout>
);

export default Home;
