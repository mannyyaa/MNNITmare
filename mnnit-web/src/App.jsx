import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ChaosProvider } from './context/ChaosContext.jsx';

// Pages
import Home from './pages/Home.jsx';
import Institute from './pages/Institute.jsx';
import Academics from './pages/Academics.jsx';
import Departments from './pages/Departments.jsx';
import Contact from './pages/Contact.jsx';
import AcademicCalendar from './pages/AcademicCalendar.jsx';
import AcademicPortal from './pages/AcademicPortal.jsx';
import AnnouncementsPage from './pages/AnnouncementsPage.jsx';
import LibraryPage from './pages/LibraryPage.jsx';
import ChaosCourses from './pages/ChaosCourses.jsx';
import PlaceholderPage from './pages/PlaceholderPage.jsx';
import NotFound from './pages/NotFound.jsx';

function App() {
  return (
    <ChaosProvider>
      <BrowserRouter>
        <Routes>
        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Institute */}
        <Route path="/institute" element={<Institute />} />
        <Route path="/institute/*" element={<PlaceholderPage />} />

        {/* Academic */}
        <Route path="/academic" element={<Academics />} />
        <Route path="/academic/calendar" element={<AcademicCalendar />} />
        <Route path="/academic/courses" element={<ChaosCourses />} />
        <Route path="/academic/*" element={<PlaceholderPage />} />

        {/* Department */}
        <Route path="/department" element={<Departments />} />
        <Route path="/department/*" element={<PlaceholderPage />} />

        {/* Facilities */}
        <Route path="/facilities" element={<PlaceholderPage title="Facilities" />} />
        <Route path="/facilities/library" element={<LibraryPage />} />
        <Route path="/facilities/*" element={<PlaceholderPage />} />

        {/* Research (sub-pages still routable) */}
        <Route path="/research" element={<PlaceholderPage title="Research Centers" />} />
        <Route path="/research/*" element={<PlaceholderPage />} />

        {/* Academic Portal (nightmare) */}
        <Route path="/academic-portal" element={<AcademicPortal />} />

        {/* Announcements nightmare */}
        <Route path="/announcements" element={<AnnouncementsPage />} />

        {/* Contact */}
        <Route path="/contact" element={<Contact />} />

        {/* Misc */}
        <Route path="/notices" element={<AnnouncementsPage />} />
        <Route path="/announcements" element={<AnnouncementsPage />} />
        <Route path="/tenders" element={<PlaceholderPage title="Tenders" />} />
        <Route path="/news" element={<PlaceholderPage title="News & Events" />} />
        <Route path="/sitemap" element={<PlaceholderPage title="Sitemap" />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      </BrowserRouter>
    </ChaosProvider>
  );
}

export default App;
