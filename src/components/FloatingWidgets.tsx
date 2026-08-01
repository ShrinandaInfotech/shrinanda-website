import React, { useState, useEffect } from 'react';
import { COMPANY_DETAILS } from '../data/companyData';
import { 
  ArrowUp, 
  MessageSquare, 
  X, 
  ShieldCheck, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Youtube, 
  Github, 
  Twitter 
} from 'lucide-react';

export const FloatingWidgets: React.FC = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [showCookieConsent, setShowCookieConsent] = useState(true);
  const [whatsappTooltip, setWhatsappTooltip] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);

    // Auto-dismiss tooltip after 8s
    const timer = setTimeout(() => {
      setWhatsappTooltip(false);
    }, 8000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Floating Vertical Social Media Sidebar (Left Side) */}
      <div className="hidden md:flex fixed left-4 top-1/2 -translate-y-1/2 z-40 flex-col space-y-3">
        <div className="glass-panel p-2 flex flex-col space-y-3 shadow-2xl border-white/10">
          <a
            href={COMPANY_DETAILS.socials.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-slate-300 hover:text-[#ff9e00] hover:bg-white/10 transition-all group"
            title="Facebook"
          >
            <Facebook className="w-4 h-4 group-hover:scale-110" />
          </a>
          <a
            href={COMPANY_DETAILS.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-slate-300 hover:text-[#d9257a] hover:bg-white/10 transition-all group"
            title="Instagram"
          >
            <Instagram className="w-4 h-4 group-hover:scale-110" />
          </a>
          <a
            href={COMPANY_DETAILS.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-slate-300 hover:text-[#ff9e00] hover:bg-white/10 transition-all group"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4 group-hover:scale-110" />
          </a>
          <a
            href={COMPANY_DETAILS.socials.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-slate-300 hover:text-[#d9257a] hover:bg-white/10 transition-all group"
            title="YouTube"
          >
            <Youtube className="w-4 h-4 group-hover:scale-110" />
          </a>
          <a
            href={COMPANY_DETAILS.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-slate-300 hover:text-[#7209b7] hover:bg-white/10 transition-all group"
            title="GitHub"
          >
            <Github className="w-4 h-4 group-hover:scale-110" />
          </a>
          <a
            href={COMPANY_DETAILS.socials.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-slate-300 hover:text-[#ff9e00] hover:bg-white/10 transition-all group"
            title="Twitter"
          >
            <Twitter className="w-4 h-4 group-hover:scale-110" />
          </a>
        </div>
      </div>

      {/* Floating Action Controls (Right Bottom Corner) */}
      <div className="fixed right-5 bottom-6 z-50 flex flex-col items-end space-y-4">
        
        {/* Back To Top Button */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-[#0a1128]/90 border border-white/20 text-[#ff9e00] shadow-xl hover:bg-[#ff9e00] hover:text-slate-900 transition-all active:scale-90 animate-fadeIn"
            aria-label="Back to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}

        {/* Floating WhatsApp Chat Button with Tooltip */}
        <div className="relative group">
          {/* Tooltip */}
          {whatsappTooltip && (
            <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-semibold whitespace-nowrap shadow-2xl border border-emerald-500/40 flex items-center space-x-2 animate-bounce">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Chat with us on WhatsApp!</span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setWhatsappTooltip(false);
                }}
                className="hover:text-slate-400"
              >
                <X className="w-3 h-3 ml-1" />
              </button>
            </div>
          )}

          <a
            href={`https://wa.me/${COMPANY_DETAILS.whatsappNumber}?text=Hello%20Shrinanda%20Infotech,%20I%20would%20like%20to%20inquire%20about%20your%20IT%20services/internship.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-2xl shadow-emerald-500/40 hover:scale-110 transition-transform active:scale-95 border-2 border-white/20"
            title="Chat with us"
          >
            <MessageSquare className="w-7 h-7" />
          </a>
        </div>

      </div>

      {/* Glassmorphism Cookie Consent Banner */}
      {showCookieConsent && (
        <div className="fixed bottom-4 left-4 right-4 md:left-8 md:right-auto md:max-w-md z-50 glass-panel p-4 shadow-2xl border-white/20 animate-slideUp flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start space-x-3">
            <ShieldCheck className="w-6 h-6 text-[#ff9e00] shrink-0 mt-0.5" />
            <p className="text-xs text-slate-300 leading-normal">
              We use secure performance cookies to enhance your browser experience and deliver fast IT solutions.
            </p>
          </div>
          <div className="flex items-center space-x-2 shrink-0 w-full sm:w-auto">
            <button
              onClick={() => setShowCookieConsent(false)}
              className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-[#ff9e00] to-[#f77f00] text-slate-900 font-bold text-xs hover:scale-105 transition-transform w-full sm:w-auto text-center"
            >
              Accept
            </button>
            <button
              onClick={() => setShowCookieConsent(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
