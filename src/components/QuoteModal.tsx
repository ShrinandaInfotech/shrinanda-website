import React, { useState } from 'react';
import { COMPANY_DETAILS } from '../data/companyData';
import { X, Sparkles, CheckCircle2, Phone, Mail, User, Building, MessageSquare } from 'lucide-react';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: 'Website Development',
    budget: '₹25,000 - ₹50,000',
    details: '',
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="glass-panel w-full max-w-xl p-6 md:p-8 shadow-2xl border-white/20 relative rounded-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-10 space-y-4 animate-scaleUp">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/40">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-black text-white">Quote Request Received!</h3>
            <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
              Thank you, <strong className="text-[#ff9e00]">{formData.name}</strong>. Our senior solution architect will review your project requirements and contact you at <strong className="text-white">{formData.phone}</strong> within 24 hours.
            </p>
            <p className="text-xs text-slate-400">
              Need immediate assistance? Call us directly at <a href={`tel:${COMPANY_DETAILS.phone}`} className="text-[#ff9e00] font-bold">{COMPANY_DETAILS.phone}</a>
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#ff9e00]/15 border border-[#ff9e00]/30 text-[#ff9e00] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Instant Consultation</span>
              </div>
              <h3 className="text-2xl font-extrabold text-white">Get a Custom Project Quote</h3>
              <p className="text-xs text-slate-400">Fill out your project specifications for an estimate and technology roadmap.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Full Name */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 flex items-center space-x-1">
                  <User className="w-3.5 h-3.5 text-[#ff9e00]" />
                  <span>Full Name *</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff9e00]"
                />
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 flex items-center space-x-1">
                  <Mail className="w-3.5 h-3.5 text-[#d9257a]" />
                  <span>Business Email *</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="rahul@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff9e00]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Phone */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 flex items-center space-x-1">
                  <Phone className="w-3.5 h-3.5 text-[#7209b7]" />
                  <span>Phone Number *</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff9e00]"
                />
              </div>

              {/* Service Required */}
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 flex items-center space-x-1">
                  <Building className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Required Service</span>
                </label>
                <select
                  value={formData.serviceType}
                  onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                  className="w-full bg-[#0a1128] border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#ff9e00]"
                >
                  <option value="Website Development">Website Development</option>
                  <option value="Software Development">Software Development</option>
                  <option value="Mobile App Development">Mobile App Development</option>
                  <option value="ERP & CRM Solutions">ERP & CRM Solutions</option>
                  <option value="AWS Cloud & DevOps">AWS Cloud & DevOps</option>
                  <option value="Cyber Security Audit">Cyber Security Audit</option>
                  <option value="Academic Student Project">Academic Student Project</option>
                  <option value="Industrial Internship">Industrial Internship</option>
                </select>
              </div>
            </div>

            {/* Project Details */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 flex items-center space-x-1">
                <MessageSquare className="w-3.5 h-3.5 text-[#ff9e00]" />
                <span>Project Description & Specific Requirements</span>
              </label>
              <textarea
                rows={3}
                placeholder="Briefly describe your project goals, preferred stack, or deadline..."
                value={formData.details}
                onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff9e00]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-extrabold text-slate-900 bg-gradient-to-r from-[#ff9e00] via-[#f77f00] to-[#ff9e00] hover:scale-[1.02] transition-all shadow-xl shadow-[#ff9e00]/25 flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-5 h-5" />
              <span>Submit Consultation Request</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
