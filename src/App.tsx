import React, { useState, useEffect } from 'react';
import { PageRoute } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { FloatingWidgets } from './components/FloatingWidgets';
import { QuoteModal } from './components/QuoteModal';
import { SearchModal } from './components/SearchModal';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { InternshipPage } from './pages/InternshipPage';
import { StudentProjectsPage } from './pages/StudentProjectsPage';
import { GalleryPage } from './pages/GalleryPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [activePage, setActivePage] = useState<PageRoute>('home');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);

  // Apply Light/Dark Mode Class to Root HTML
  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light-mode');
    } else {
      document.documentElement.classList.remove('light-mode');
    }
  }, [theme]);

  // Scroll to top on page navigation
  const handlePageNavigate = (page: PageRoute) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-[#060b1e] text-slate-100 font-sans selection:bg-[#ff9e00] selection:text-slate-900 overflow-x-hidden relative">
      
      {/* Magnetic Cursor Follower */}
      <CustomCursor />

      {/* Global Navigation Bar */}
      <Navbar
        activePage={activePage}
        onNavigate={handlePageNavigate}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
        onOpenSearchModal={() => setIsSearchModalOpen(true)}
      />

      {/* Main Page Content View Switcher */}
      <main className="min-h-[70vh] transition-opacity duration-300">
        {activePage === 'home' && (
          <HomePage
            onNavigate={handlePageNavigate}
            onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
          />
        )}

        {activePage === 'about' && (
          <AboutPage
            onNavigate={handlePageNavigate}
            onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
          />
        )}

        {activePage === 'services' && (
          <ServicesPage
            onNavigate={handlePageNavigate}
            onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
          />
        )}

        {activePage === 'internship' && (
          <InternshipPage onNavigate={handlePageNavigate} />
        )}

        {activePage === 'student-projects' && (
          <StudentProjectsPage
            onNavigate={handlePageNavigate}
            onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
          />
        )}

        {activePage === 'gallery' && <GalleryPage />}

        {activePage === 'testimonials' && (
          <TestimonialsPage
            onNavigate={handlePageNavigate}
            onOpenQuoteModal={() => setIsQuoteModalOpen(true)}
          />
        )}

        {activePage === 'contact' && <ContactPage />}
      </main>

      {/* Global Footer */}
      <Footer onNavigate={handlePageNavigate} />

      {/* Floating Action & Social Widgets */}
      <FloatingWidgets />

      {/* Request Quote Consultation Modal */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
      />

      {/* Global Search Modal */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        onNavigate={handlePageNavigate}
      />

    </div>
  );
}
