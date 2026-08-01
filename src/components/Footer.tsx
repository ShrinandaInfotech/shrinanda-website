import React, { useState } from 'react';
import { PageRoute } from '../types';
import { COMPANY_DETAILS, COMPANY_LOGO_BASE64 } from '../data/companyData';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  Award, 
  ArrowUpRight, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Youtube, 
  Github, 
  Twitter 
} from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="relative bg-[#040814] light-mode:bg-slate-900 text-slate-300 pt-20 pb-12 border-t border-white/10 light-mode:border-slate-800 overflow-hidden">
      {/* Aurora Ambient Glow in Footer Background */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#7209b7]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#ff9e00]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Upper Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10 light-mode:border-slate-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="bg-white/10 p-1.5 rounded-xl border border-white/15">
                <img
                  src={COMPANY_LOGO_BASE64}
                  alt="Shrinanda Infotech Logo"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <div>
                <span className="text-xl font-black text-white tracking-tight block">
                  Shrinanda <span className="gradient-text">Infotech</span>
                </span>
                <span className="text-xs text-slate-400 block -mt-1 font-medium tracking-wider uppercase">
                  {COMPANY_DETAILS.tagline}
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {COMPANY_DETAILS.subtitle}. Empowering enterprises and academic institutions through high-availability cloud setups, custom software microservices, and practical industrial training.
            </p>

            <div className="flex items-center space-x-4 pt-2">
              <div className="flex items-center space-x-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-emerald-400">
                <ShieldCheck className="w-4 h-4" />
                <span>ISO 9001:2025 Certified</span>
              </div>
              <div className="flex items-center space-x-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-[#ff9e00]">
                <Award className="w-4 h-4" />
                <span>99.9% SLA Support</span>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="pt-2">
              <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block mb-3">
                Connect On Social Media
              </span>
              <div className="flex items-center space-x-3">
                <a
                  href={COMPANY_DETAILS.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-[#ff9e00] hover:bg-[#ff9e00]/15 hover:border-[#ff9e00]/40 transition-all"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_DETAILS.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-[#d9257a] hover:bg-[#d9257a]/15 hover:border-[#d9257a]/40 transition-all"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_DETAILS.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-[#ff9e00] hover:bg-[#ff9e00]/15 hover:border-[#ff9e00]/40 transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_DETAILS.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-[#d9257a] hover:bg-[#d9257a]/15 hover:border-[#d9257a]/40 transition-all"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_DETAILS.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-[#7209b7] hover:bg-[#7209b7]/15 hover:border-[#7209b7]/40 transition-all"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_DETAILS.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-[#ff9e00] hover:bg-[#ff9e00]/15 hover:border-[#ff9e00]/40 transition-all"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-white uppercase tracking-wider relative inline-block">
              Quick Links
              <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-[#ff9e00] rounded-full" />
            </h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About Us' },
                { id: 'services', label: 'IT Services' },
                { id: 'internship', label: 'Internship Program' },
                { id: 'student-projects', label: 'Student Projects' },
                { id: 'gallery', label: 'Office Gallery' },
                { id: 'testimonials', label: 'Testimonials' },
                { id: 'contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id as PageRoute)}
                    className="text-slate-400 hover:text-[#ff9e00] transition-colors flex items-center space-x-1 group"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-white uppercase tracking-wider relative inline-block">
              Capabilities
              <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-[#d9257a] rounded-full" />
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><button onClick={() => onNavigate('services')} className="hover:text-[#ff9e00]">Website Development</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-[#ff9e00]">Software Engineering</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-[#ff9e00]">Mobile App Solutions</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-[#ff9e00]">ERP & CRM Systems</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-[#ff9e00]">AWS Cloud & DevOps</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-[#ff9e00]">Cyber Security Audit</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-[#ff9e00]">Domain & Cloud Hosting</button></li>
            </ul>
          </div>

          {/* Contact Details & Newsletter */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-white uppercase tracking-wider relative inline-block">
              Corporate Office
              <span className="absolute bottom-0 left-0 w-8 h-0.5 bg-[#7209b7] rounded-full" />
            </h4>

            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#ff9e00] shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed">{COMPANY_DETAILS.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-[#d9257a] shrink-0" />
                <a href={`mailto:${COMPANY_DETAILS.email}`} className="text-xs hover:text-[#ff9e00]">
                  {COMPANY_DETAILS.email}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-[#7209b7] shrink-0" />
                <a href={`tel:${COMPANY_DETAILS.phone}`} className="text-xs hover:text-[#ff9e00]">
                  {COMPANY_DETAILS.phone}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-[11px] text-slate-400">{COMPANY_DETAILS.workingHours}</span>
              </li>
            </ul>

            {/* Newsletter Subscription */}
            <div className="pt-2">
              <span className="text-xs font-bold text-white uppercase block mb-2">
                Tech Insights Newsletter
              </span>
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Enter business email..."
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#ff9e00]"
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1 bottom-1 px-3 bg-gradient-to-r from-[#ff9e00] to-[#f77f00] text-slate-900 rounded-lg text-xs font-bold hover:scale-105 transition-transform"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
                {subscribed && (
                  <p className="text-[11px] text-emerald-400 flex items-center space-x-1 animate-fadeIn">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Successfully subscribed! Welcome aboard.</span>
                  </p>
                )}
              </form>
            </div>
          </div>

        </div>

        {/* Lower Copyright & Legal Notice */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 space-y-4 md:space-y-0">
          <p>
            &copy; {new Date().getFullYear()} <strong className="text-slate-300">Shrinanda Infotech</strong>. All rights reserved. Managed IT & Custom Software Solutions.
          </p>
          <div className="flex items-center space-x-6">
            <button onClick={() => onNavigate('contact')} className="hover:text-slate-300">Privacy Policy</button>
            <button onClick={() => onNavigate('contact')} className="hover:text-slate-300">Terms of Service</button>
            <button onClick={() => onNavigate('contact')} className="hover:text-slate-300">SLA Guarantee</button>
          </div>
        </div>

      </div>
    </footer>
  );
};
