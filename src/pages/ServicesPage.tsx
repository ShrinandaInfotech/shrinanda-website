import React, { useState } from 'react';
import { PageRoute } from '../types';
import { SERVICES_LIST } from '../data/companyData';
import { 
  Code2, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  Cpu, 
  ShieldCheck, 
  Cloud, 
  Search, 
  TrendingUp, 
  GraduationCap 
} from 'lucide-react';

interface ServicesPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate, onOpenQuoteModal }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', label: 'All Services (15)' },
    { id: 'development', label: 'Software & Apps' },
    { id: 'cloud-it', label: 'Cloud & Managed IT' },
    { id: 'security', label: 'Cyber Security' },
    { id: 'marketing', label: 'Marketing & SEO' },
    { id: 'education', label: 'Projects & Training' },
  ];

  const filteredServices = SERVICES_LIST.filter((s) => {
    const matchesCategory = activeCategory === 'all' || s.category === activeCategory;
    const matchesQuery = 
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.fullDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.techStack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="space-y-16 pt-28 pb-16">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#ff9e00]/10 border border-[#ff9e00]/20 text-[#ff9e00] text-xs font-bold uppercase tracking-widest">
          <Code2 className="w-3.5 h-3.5" />
          <span>Complete Capabilities Suite</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white">
          Our <span className="gradient-text">IT Services & Solutions</span>
        </h1>
        <p className="text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
          From custom full stack software architectures to automated cloud hosting, penetration testing, and industrial student project mentorship.
        </p>
      </section>

      {/* Filter Tabs & Search */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 glass-panel p-4 rounded-2xl">
          
          {/* Categories */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-[#ff9e00] to-[#f77f00] text-slate-900 shadow-md'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search services or tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/15 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#ff9e00]"
            />
          </div>

        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-[#ff9e00] group-hover:bg-[#ff9e00] group-hover:text-slate-900 transition-colors">
                    <Code2 className="w-6 h-6" />
                  </div>
                  {service.popular && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#d9257a]/20 text-[#d9257a] border border-[#d9257a]/40">
                      High Demand
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-[#ff9e00] transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {service.fullDesc}
                </p>

                {/* Features Checklist */}
                <div className="space-y-1.5 pt-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Key Deliverables</span>
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#ff9e00] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="pt-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">Tech Stack</span>
                  <div className="flex flex-wrap gap-1.5">
                    {service.techStack.map((tech, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-slate-300 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 mt-6">
                <button
                  onClick={onOpenQuoteModal}
                  className="w-full py-2.5 rounded-xl font-bold text-xs text-slate-900 bg-gradient-to-r from-[#ff9e00] to-[#f77f00] hover:scale-105 transition-transform flex items-center justify-center space-x-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Request Quote For {service.title}</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="glass-panel p-12 text-center text-slate-400">
            <p className="text-base font-semibold">No services found for &quot;{searchQuery}&quot;.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-3 text-xs text-[#ff9e00] font-bold hover:underline"
            >
              Reset Search Filters
            </button>
          </div>
        )}
      </section>

    </div>
  );
};
