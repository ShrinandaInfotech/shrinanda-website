import React, { useState } from 'react';
import { PageRoute } from '../types';
import { TESTIMONIALS } from '../data/companyData';
import { Star, MessageSquare, Quote, Sparkles } from 'lucide-react';

interface TestimonialsPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({ onNavigate, onOpenQuoteModal }) => {
  const [filterType, setFilterType] = useState<string>('all');

  const filteredTestimonials = TESTIMONIALS.filter(
    (t) => filterType === 'all' || t.type === filterType
  );

  return (
    <div className="space-y-16 pt-28 pb-16">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#ff9e00]/10 border border-[#ff9e00]/20 text-[#ff9e00] text-xs font-bold uppercase tracking-widest">
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Client & Student Verification</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white">
          Client & Student <span className="gradient-text">Testimonials</span>
        </h1>
        <p className="text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Read authentic feedback from corporate client leaders, internship alumni placed at top IT companies, and engineering students.
        </p>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex justify-center gap-2">
          {[
            { id: 'all', label: 'All Reviews' },
            { id: 'client', label: 'Corporate Clients' },
            { id: 'intern', label: 'Internship Alumni' },
            { id: 'student', label: 'Engineering Students' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filterType === tab.id
                  ? 'bg-gradient-to-r from-[#ff9e00] to-[#f77f00] text-slate-900 shadow-md'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTestimonials.map((item) => (
            <div
              key={item.id}
              className="glass-card rounded-2xl p-6 sm:p-8 space-y-4 flex flex-col justify-between relative overflow-hidden"
            >
              <Quote className="w-12 h-12 text-white/5 absolute top-4 right-4 pointer-events-none" />

              <div className="space-y-3 relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex text-[#ff9e00]">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#ff9e00]" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold uppercase px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
                    {item.type}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-slate-200 italic leading-relaxed">
                  &quot;{item.content}&quot;
                </p>
              </div>

              <div className="flex items-center space-x-4 pt-4 border-t border-white/10 relative z-10">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#ff9e00]/50"
                />
                <div>
                  <h4 className="font-bold text-base text-white">{item.name}</h4>
                  <p className="text-xs text-slate-400">{item.role} • <strong className="text-slate-300">{item.companyOrCollege}</strong></p>
                  {item.projectOrCourse && (
                    <span className="text-[10px] text-[#ff9e00] block mt-0.5">{item.projectOrCourse}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <div className="glass-panel p-8 rounded-3xl border-white/20 space-y-4">
          <h3 className="text-2xl font-bold text-white">Have a Project or Training Requirement?</h3>
          <p className="text-xs text-slate-300">Join 350+ satisfied corporate clients and 4500+ trained engineering students.</p>
          <button
            onClick={onOpenQuoteModal}
            className="px-6 py-3 rounded-xl font-bold text-xs text-slate-900 bg-gradient-to-r from-[#ff9e00] to-[#f77f00] hover:scale-105 transition-transform"
          >
            Start Your Consultation
          </button>
        </div>
      </section>

    </div>
  );
};
