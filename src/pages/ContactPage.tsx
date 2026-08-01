import React, { useState } from 'react';
import { COMPANY_DETAILS } from '../data/companyData';
import { 
  MapPin, 
  Mail, 
  Phone, 
  Clock, 
  Send, 
  CheckCircle2, 
  MessageSquare, 
  Sparkles,
  Building,
  User,
  Globe
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [contactData, setContactData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 6000);
  };

  return (
    <div className="space-y-16 pt-28 pb-16">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#ff9e00]/10 border border-[#ff9e00]/20 text-[#ff9e00] text-xs font-bold uppercase tracking-widest">
          <Mail className="w-3.5 h-3.5" />
          <span>Get In Touch</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white">
          Contact <span className="gradient-text">Shrinanda Infotech</span>
        </h1>
        <p className="text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Have a project proposal, infrastructure query, or student internship inquiry? Reach out to our senior technical advisers.
        </p>
      </section>

      {/* Main Grid: Info + Contact Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Details & Office Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border-white/20 space-y-6">
              <h3 className="text-xl font-bold text-white uppercase tracking-wider border-b border-white/10 pb-4">
                Corporate Headquarters
              </h3>

              <ul className="space-y-5 text-sm">
                <li className="flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-[#ff9e00]/15 text-[#ff9e00] shrink-0 border border-[#ff9e00]/30">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 block uppercase">Office Address</span>
                    <span className="text-sm text-slate-200 font-medium leading-relaxed block mt-0.5">
                      {COMPANY_DETAILS.address}
                    </span>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-[#d9257a]/15 text-[#d9257a] shrink-0 border border-[#d9257a]/30">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 block uppercase">Official Email</span>
                    <a href={`mailto:${COMPANY_DETAILS.email}`} className="text-sm text-[#ff9e00] font-bold hover:underline block mt-0.5">
                      {COMPANY_DETAILS.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-[#7209b7]/15 text-[#7209b7] shrink-0 border border-[#7209b7]/30">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 block uppercase">Phone / Helpline</span>
                    <a href={`tel:${COMPANY_DETAILS.phone}`} className="text-sm text-white font-bold hover:text-[#ff9e00] block mt-0.5">
                      {COMPANY_DETAILS.phone}
                    </a>
                  </div>
                </li>

                <li className="flex items-start space-x-4">
                  <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-400 shrink-0 border border-emerald-500/30">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-slate-400 block uppercase">Working Hours</span>
                    <span className="text-xs text-slate-300 block mt-0.5">
                      {COMPANY_DETAILS.workingHours}
                    </span>
                  </div>
                </li>
              </ul>

              {/* Direct WhatsApp Action */}
              <div className="pt-4 border-t border-white/10">
                <a
                  href={`https://wa.me/${COMPANY_DETAILS.whatsappNumber}?text=Hello%20Shrinanda%20Infotech,%20I%20would%20like%20to%20connect.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl font-bold text-xs text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:scale-[1.02] transition-transform flex items-center justify-center space-x-2 shadow-lg"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Connect Instantly on WhatsApp</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-10 rounded-3xl border-white/20">
            <h3 className="text-2xl font-black text-white mb-2">Send Us a Direct Message</h3>
            <p className="text-xs text-slate-400 mb-6">Our average response time for technical inquiries is under 2 hours.</p>

            {formSubmitted ? (
              <div className="text-center py-12 space-y-4 animate-scaleUp">
                <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto" />
                <h4 className="text-2xl font-bold text-white">Message Delivered!</h4>
                <p className="text-sm text-slate-300 max-w-md mx-auto">
                  Thank you <strong className="text-[#ff9e00]">{contactData.name}</strong>. We have logged your message and sent a confirmation to <strong className="text-white">{contactData.email}</strong>.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Aniket Deshmukh"
                      value={contactData.name}
                      onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff9e00]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">Your Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="aniket@example.com"
                      value={contactData.email}
                      onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff9e00]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={contactData.phone}
                      onChange={(e) => setContactData({ ...contactData, phone: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff9e00]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-300">Inquiry Subject</label>
                    <select
                      value={contactData.subject}
                      onChange={(e) => setContactData({ ...contactData, subject: e.target.value })}
                      className="w-full bg-[#0a1128] border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#ff9e00]"
                    >
                      <option value="General Inquiry">General Technical Inquiry</option>
                      <option value="IT Services Quote">IT Services & Custom Software</option>
                      <option value="Industrial Internship">Industrial Internship Program</option>
                      <option value="Student Project Guidance">Academic IEEE Student Project</option>
                      <option value="Careers / Hiring">Careers & Job Openings</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Your Message *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your project requirements or questions..."
                    value={contactData.message}
                    onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff9e00]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-extrabold text-sm text-slate-900 bg-gradient-to-r from-[#ff9e00] via-[#f77f00] to-[#ff9e00] hover:scale-[1.01] transition-transform shadow-xl flex items-center justify-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message Now</span>
                </button>
              </form>
            )}

          </div>

        </div>
      </section>

      {/* Embedded Google Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-4 rounded-3xl border-white/20 overflow-hidden shadow-2xl">
          <div className="space-y-2 p-4 text-center">
            <h3 className="text-lg font-bold text-white">Find Us On Google Maps</h3>
            <p className="text-xs text-slate-400">Head Office Location: Pune, Maharashtra, India</p>
          </div>
          <div className="relative w-full h-80 rounded-2xl overflow-hidden border border-white/10">
            <iframe
              title="Shrinanda Infotech Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d121059.04360431309!2d73.79292688970178!3d18.524564859944612!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf2e67461101%3A0x828d43bf9dce3e32!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4g1710000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(0.8) contrast(1.2) invert(0.9)' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

    </div>
  );
};
