import React from 'react';
import { PageRoute } from '../types';
import { TEAM_MEMBERS, GALLERY_ITEMS, COMPANY_DETAILS } from '../data/companyData';
import { 
  Target, 
  Eye, 
  Award, 
  CheckCircle2, 
  Users, 
  Clock, 
  Linkedin, 
  Github, 
  Twitter, 
  ShieldCheck, 
  Sparkles,
  ArrowRight
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenQuoteModal }) => {
  return (
    <div className="space-y-20 pt-28 pb-16">
      
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#ff9e00]/10 border border-[#ff9e00]/20 text-[#ff9e00] text-xs font-bold uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Our Corporate Identity</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white">
          About <span className="gradient-text">Shrinanda Infotech</span>
        </h1>
        <p className="text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Founded in {COMPANY_DETAILS.establishedYear}, Shrinanda Infotech has grown into a premier provider of managed IT infrastructure, custom enterprise software development, and industrial technology skill acceleration.
        </p>
      </section>

      {/* Mission & Vision Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Mission */}
          <div className="glass-card rounded-3xl p-8 space-y-4 relative overflow-hidden border-white/20 group">
            <div className="w-14 h-14 rounded-2xl bg-[#ff9e00]/15 text-[#ff9e00] flex items-center justify-center border border-[#ff9e00]/30">
              <Target className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-black text-white">Our Mission</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              To engineer bulletproof, high-performance software systems and cloud infrastructures that empower businesses to scale securely, while training student talent with production-ready industrial skills.
            </p>
            <ul className="space-y-2 pt-2 text-xs text-slate-400">
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#ff9e00]" />
                <span>Zero Critical Downtime Guarantee</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#ff9e00]" />
                <span>Client-Centric Agile Development</span>
              </li>
            </ul>
          </div>

          {/* Vision */}
          <div className="glass-card rounded-3xl p-8 space-y-4 relative overflow-hidden border-white/20 group">
            <div className="w-14 h-14 rounded-2xl bg-[#d9257a]/15 text-[#d9257a] flex items-center justify-center border border-[#d9257a]/30">
              <Eye className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-black text-white">Our Vision</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              To be recognized globally as an Awwwards-caliber technology partner and the leading skill acceleration ecosystem bridging academic engineering education with corporate IT requirements.
            </p>
            <ul className="space-y-2 pt-2 text-xs text-slate-400">
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#d9257a]" />
                <span>Cutting-Edge AI & Cloud Integration</span>
              </li>
              <li className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#d9257a]" />
                <span>100% Practical Skill Development</span>
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* Corporate Timeline */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#7209b7]">Evolution Story</span>
          <h2 className="text-3xl font-black text-white">Company Milestones</h2>
        </div>

        <div className="space-y-6 relative before:absolute before:inset-0 before:left-4 md:before:left-1/2 before:-ml-0.5 before:w-0.5 before:bg-gradient-to-b before:from-[#ff9e00] before:via-[#d9257a] before:to-[#7209b7]">
          
          {[
            { year: "2018", title: "Inception & Local Launch", desc: "Started as a custom web development consultancy in Pune, Maharashtra." },
            { year: "2020", title: "Cloud & ERP Expansion", desc: "Expanded into enterprise cloud migration, AWS hosting, and custom ERP solutions." },
            { year: "2022", title: "Industrial Training Portal", desc: "Launched ISO-certified student project mentorship and industrial internship training." },
            { year: "2024", title: "AI & Cyber Security Suite", desc: "Integrated LLM/AI solutions, computer vision models, and penetration testing audits." },
            { year: "2026", title: "Global Digital Operations", desc: "350+ enterprise projects completed, 4500+ students trained, with 99.9% SLA uptime." }
          ].map((item, idx) => (
            <div key={idx} className={`relative flex items-center ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
              <div className="w-full md:w-1/2 pl-10 md:pl-0 md:px-8">
                <div className="glass-card p-6 rounded-2xl border-white/10 hover:border-[#ff9e00]/40 transition-all space-y-1">
                  <span className="text-xs font-mono font-bold text-[#ff9e00]">{item.year}</span>
                  <h4 className="font-bold text-base text-white">{item.title}</h4>
                  <p className="text-xs text-slate-400">{item.desc}</p>
                </div>
              </div>
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#ff9e00] border-4 border-[#060b1e] z-10" />
            </div>
          ))}

        </div>
      </section>

      {/* Leadership & Team Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ff9e00]">Behind The Code</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white">Our Leadership Team</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <div key={member.id} className="glass-card rounded-2xl p-5 space-y-4 text-center group hover:scale-[1.02] transition-transform">
              <div className="relative w-28 h-28 mx-auto rounded-full overflow-hidden border-2 border-[#ff9e00]/50 shadow-xl">
                <img src={member.avatar} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>

              <div className="space-y-1">
                <h3 className="font-bold text-base text-white group-hover:text-[#ff9e00] transition-colors">{member.name}</h3>
                <p className="text-xs font-semibold text-[#d9257a]">{member.role}</p>
                <p className="text-[11px] text-slate-400 leading-relaxed pt-1">{member.bio}</p>
              </div>

              <div className="flex items-center justify-center space-x-3 pt-2">
                {member.socials.linkedin && (
                  <a href={member.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-[#ff9e00]">
                    <Linkedin className="w-4 h-4" />
                  </a>
                )}
                {member.socials.github && (
                  <a href={member.socials.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-[#7209b7]">
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Office & Workshop Gallery Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#d9257a]">Culture & Infrastructure</span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">Office & Training Gallery</h2>
          </div>
          <button onClick={() => onNavigate('gallery')} className="text-xs font-bold text-[#ff9e00] hover:underline flex items-center space-x-1">
            <span>View Full Gallery</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.slice(0, 3).map((item) => (
            <div key={item.id} className="glass-card rounded-2xl overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-[10px] font-bold uppercase text-white border border-white/10">
                  {item.category}
                </span>
              </div>
              <div className="p-4 space-y-1">
                <h4 className="font-bold text-sm text-white">{item.title}</h4>
                <p className="text-xs text-slate-400 line-clamp-2">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
