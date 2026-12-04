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
import AcademicMaze from './pages/AcademicMaze.jsx';
import AnnouncementsPage from './pages/AnnouncementsPage.jsx';
import LibraryPage from './pages/LibraryPage.jsx';
import ChaosCourses from './pages/ChaosCourses.jsx';
import FacilitiesPage from './pages/FacilitiesPage.jsx';
import HostelsPage from './pages/HostelsPage.jsx';
import HostelStructurePage from './pages/HostelStructurePage.jsx';
import HostelRulesPage from './pages/HostelRulesPage.jsx';
import AboutUs from './pages/AboutUs.jsx';
import AboutCity from './pages/AboutCity.jsx';
import VisionMission from './pages/VisionMission.jsx';
import Visitor from './pages/Visitor.jsx';
import NITCouncil from './pages/NITCouncil.jsx';
import BoardOfGovernors from './pages/BoardOfGovernors.jsx';
import FinanceCommittee from './pages/FinanceCommittee.jsx';
import BuildingWorksCommittee from './pages/BuildingWorksCommittee.jsx';
import Director from './pages/Director.jsx';
import Deans from './pages/Deans.jsx';
import HeadsOfDept from './pages/HeadsOfDept.jsx';
import PhotoGallery from './pages/PhotoGallery.jsx';
import VideoGallery from './pages/VideoGallery.jsx';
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
        <Route path="/institute/about" element={<AboutUs />} />
        <Route path="/institute/city" element={<AboutCity />} />
        <Route path="/institute/vision" element={<VisionMission />} />
        <Route path="/institute/administration/visitor" element={<Visitor />} />
        <Route path="/institute/administration/nit-council" element={<NITCouncil />} />
        <Route path="/institute/administration/bog" element={<BoardOfGovernors />} />
        <Route path="/institute/administration/finance" element={<FinanceCommittee />} />
        <Route path="/institute/administration/bwc" element={<BuildingWorksCommittee />} />
        <Route path="/institute/administration/director" element={<Director />} />
        <Route path="/institute/administration/deans" element={<Deans />} />
        <Route path="/institute/administration/hods" element={<HeadsOfDept />} />
        <Route path="/institute/gallery" element={<PhotoGallery />} />
        <Route path="/institute/videos" element={<VideoGallery />} />
        <Route path="/institute/*" element={<PlaceholderPage />} />

        {/* Academic */}
        <Route path="/academic" element={<Academics />} />
        <Route path="/academic/calendar" element={<AcademicCalendar />} />
        <Route path="/academic/ug" element={<AcademicMaze />} />
        <Route path="/academic/pg" element={<AcademicMaze />} />
        <Route path="/academic/phd" element={<AcademicMaze />} />
        <Route path="/academic/courses" element={<ChaosCourses />} />
        <Route path="/academic/*" element={<PlaceholderPage />} />

        {/* Department */}
        <Route path="/department" element={<Departments />} />
        <Route path="/department/*" element={<PlaceholderPage />} />

        {/* Facilities */}
        <Route path="/facilities" element={<FacilitiesPage />} />
        <Route path="/facilities/library" element={<LibraryPage />} />
        <Route path="/facilities/hostels" element={<HostelsPage />} />
        <Route path="/facilities/hostels/structure" element={<HostelStructurePage />} />
        <Route path="/facilities/hostels/rules" element={<HostelRulesPage />} />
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
