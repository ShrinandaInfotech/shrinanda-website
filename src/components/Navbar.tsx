import React, { useState, useEffect } from 'react';
import { PageRoute } from '../types';
import { COMPANY_DETAILS, COMPANY_LOGO_BASE64 } from '../data/companyData';
import { 
  Sun, 
  Moon, 
  Search, 
  Menu, 
  X, 
  ChevronDown, 
  Sparkles, 
  PhoneCall, 
  Code2, 
  GraduationCap, 
  Briefcase 
} from 'lucide-react';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onOpenQuoteModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  isDarkMode,
  onToggleTheme,
  onOpenSearch,
  onOpenQuoteModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { id: PageRoute; label: string; icon?: React.ReactNode }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'internship', label: 'Internship' },
    { id: 'student-projects', label: 'Student Projects' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
        isScrolled
          ? 'bg-[#060b1e]/90 light-mode:bg-white/90 backdrop-blur-md shadow-xl py-3 border-b border-white/10 light-mode:border-slate-200'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Company Brand Logo - EXACT ORIGINAL LOGO PRESERVED */}
          <button
            onClick={() => {
              onNavigate('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center space-x-3 group text-left focus:outline-none"
          >
            <div className="relative overflow-hidden rounded-xl p-1 bg-white/5 border border-white/15 transition-transform duration-300 group-hover:scale-105">
              <img
                src={COMPANY_LOGO_BASE64}
                alt="Shrinanda Infotech Logo"
                className="h-10 md:h-12 w-auto object-contain"
              />
            </div>
            <div>
              <span className="text-lg md:text-xl font-extrabold tracking-tight block text-white light-mode:text-slate-900 group-hover:text-[#ff9e00] transition-colors">
                Shrinanda <span className="gradient-text">Infotech</span>
              </span>
              <span className="text-[10px] md:text-xs text-slate-400 light-mode:text-slate-500 block -mt-1 font-medium tracking-wider uppercase">
                {COMPANY_DETAILS.tagline}
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;

              if (link.id === 'services') {
                return (
                  <div
                    key={link.id}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <button
                      onClick={() => onNavigate('services')}
                      className={`flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                        isActive
                          ? 'text-[#ff9e00] bg-white/10 light-mode:bg-slate-100 shadow-inner'
                          : 'text-slate-200 light-mode:text-slate-700 hover:text-[#ff9e00] hover:bg-white/5'
                      }`}
                    >
                      <span>Services</span>
                      <ChevronDown className="w-4 h-4 opacity-75" />
                    </button>

                    {/* Services Mega Dropdown */}
                    {servicesDropdownOpen && (
                      <div className="absolute top-full left-0 w-64 pt-2 animate-fadeIn z-50">
                        <div className="glass-panel p-3 shadow-2xl rounded-xl space-y-1">
                          <button
                            onClick={() => {
                              onNavigate('services');
                              setServicesDropdownOpen(false);
                            }}
                            className="w-full text-left px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#ff9e00] hover:bg-white/10 rounded-lg flex items-center space-x-2"
                          >
                            <Code2 className="w-4 h-4" />
                            <span>All IT Services Suite</span>
                          </button>
                          <hr className="border-white/10 light-mode:border-slate-200 my-1" />
                          <button
                            onClick={() => {
                              onNavigate('internship');
                              setServicesDropdownOpen(false);
                            }}
                            className="w-full text-left px-3 py-2 text-sm text-slate-300 light-mode:text-slate-700 hover:text-white hover:bg-[#d9257a]/20 rounded-lg flex items-center space-x-2"
                          >
                            <GraduationCap className="w-4 h-4 text-[#d9257a]" />
                            <span>Industrial Internships</span>
                          </button>
                          <button
                            onClick={() => {
                              onNavigate('student-projects');
                              setServicesDropdownOpen(false);
                            }}
                            className="w-full text-left px-3 py-2 text-sm text-slate-300 light-mode:text-slate-700 hover:text-white hover:bg-[#7209b7]/20 rounded-lg flex items-center space-x-2"
                          >
                            <Briefcase className="w-4 h-4 text-[#7209b7]" />
                            <span>Academic Student Projects</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className={`relative px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                    isActive
                      ? 'text-[#ff9e00] bg-white/10 light-mode:bg-slate-100 shadow-inner'
                      : 'text-slate-200 light-mode:text-slate-700 hover:text-[#ff9e00] hover:bg-white/5'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-[#ff9e00] to-[#d9257a] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons & Theme Controls */}
          <div className="hidden lg:flex items-center space-x-3">
            
            {/* Global Search Button */}
            <button
              onClick={onOpenSearch}
              className="p-2.5 rounded-xl bg-white/5 light-mode:bg-slate-100 border border-white/10 light-mode:border-slate-200 text-slate-300 light-mode:text-slate-700 hover:text-[#ff9e00] hover:border-[#ff9e00]/50 transition-all"
              title="Search Services & Courses"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Dark/Light Theme Toggle */}
            <button
              onClick={onToggleTheme}
              className="p-2.5 rounded-xl bg-white/5 light-mode:bg-slate-100 border border-white/10 light-mode:border-slate-200 text-slate-300 light-mode:text-slate-700 hover:text-[#ff9e00] hover:border-[#ff9e00]/50 transition-all"
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-[#ff9e00]" /> : <Moon className="w-4 h-4 text-[#7209b7]" />}
            </button>

            {/* Request Quote Button */}
            <button
              onClick={onOpenQuoteModal}
              className="relative group overflow-hidden px-5 py-2.5 rounded-xl font-bold text-sm text-slate-900 bg-gradient-to-r from-[#ff9e00] via-[#f77f00] to-[#ff9e00] shadow-lg shadow-[#ff9e00]/25 hover:shadow-xl hover:shadow-[#ff9e00]/40 transition-all active:scale-95"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <Sparkles className="w-4 h-4" />
                <span>Request Quote</span>
              </span>
            </button>
          </div>

          {/* Mobile Menu & Quick Controls */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={onOpenSearch}
              className="p-2 rounded-lg bg-white/5 text-slate-300"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-lg bg-white/5 text-slate-300"
            >
              {isDarkMode ? <Sun className="w-5 h-5 text-[#ff9e00]" /> : <Moon className="w-5 h-5 text-[#7209b7]" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-white/10 text-white hover:text-[#ff9e00] focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[70px] z-50 bg-[#060b1e]/98 light-mode:bg-white/98 backdrop-blur-2xl border-b border-white/10 light-mode:border-slate-200 p-6 shadow-2xl space-y-4 max-h-[calc(100vh-80px)] overflow-y-auto">
          <div className="grid grid-cols-1 gap-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onNavigate(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-3 rounded-xl font-semibold text-base transition-all flex items-center justify-between ${
                  currentPage === link.id
                    ? 'bg-gradient-to-r from-[#ff9e00]/20 to-[#d9257a]/20 text-[#ff9e00] border border-[#ff9e00]/40'
                    : 'text-slate-300 light-mode:text-slate-700 hover:bg-white/5'
                }`}
              >
                <span>{link.label}</span>
                {currentPage === link.id && <span className="w-2 h-2 rounded-full bg-[#ff9e00]" />}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 light-mode:border-slate-200 space-y-3">
            <button
              onClick={() => {
                onOpenQuoteModal();
                setMobileMenuOpen(false);
              }}
              className="w-full py-3 rounded-xl font-bold text-slate-900 bg-gradient-to-r from-[#ff9e00] to-[#f77f00] flex items-center justify-center space-x-2 shadow-lg"
            >
              <Sparkles className="w-5 h-5" />
              <span>Get Free Quote & Consultation</span>
            </button>

            <a
              href={`tel:${COMPANY_DETAILS.phone}`}
              className="w-full py-3 rounded-xl font-semibold text-slate-300 light-mode:text-slate-700 bg-white/5 light-mode:bg-slate-100 flex items-center justify-center space-x-2 border border-white/10"
            >
              <PhoneCall className="w-4 h-4 text-[#ff9e00]" />
              <span>Call Us: {COMPANY_DETAILS.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
