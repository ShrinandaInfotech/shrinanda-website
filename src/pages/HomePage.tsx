import React, { useState } from 'react';
import { PageRoute } from '../types';
import { ThreeGlobe } from '../components/ThreeGlobe';
import { 
  CORE_STATS, 
  CLIENT_LOGOS, 
  SERVICES_LIST, 
  INTERNSHIP_COURSES, 
  FAQ_ITEMS, 
  BLOG_POSTS,
  TESTIMONIALS
} from '../data/companyData';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Code2, 
  GraduationCap, 
  ShieldCheck, 
  Cloud, 
  ChevronDown, 
  ChevronUp, 
  Star, 
  BookOpen, 
  Briefcase, 
  Award,
  Users,
  Building,
  Terminal,
  Cpu,
  Layers,
  Zap
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenQuoteModal }) => {
  const [openFaq, setOpenFaq] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="space-y-20 md:space-y-32">
      
      {/* ==================================================== */}
      {/* 3D INTERACTIVE HERO SECTION */}
      {/* ==================================================== */}
      <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden">
        {/* Animated Aurora Background Blobs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#7209b7]/20 via-[#d9257a]/15 to-[#ff9e00]/10 rounded-full blur-[120px] pointer-events-none animate-aurora-1" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-[#ff9e00] animate-ping" />
                <span className="text-xs font-bold uppercase tracking-widest text-[#ff9e00]">
                  Tech • Culture • Future
                </span>
                <span className="text-slate-500">|</span>
                <span className="text-xs text-slate-300 font-medium">ISO 9001:2025 Certified</span>
              </div>

              {/* Animated Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
                End-to-End Managed <br />
                <span className="gradient-text">IT Services & Solutions</span>
              </h1>

              {/* Description */}
              <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Empowering enterprise growth with fast custom software setups, highly secure cloud infrastructure networks, and proactive technical support consulting.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={() => onNavigate('services')}
                  className="px-7 py-3.5 rounded-xl font-extrabold text-sm text-slate-900 bg-gradient-to-r from-[#ff9e00] via-[#f77f00] to-[#ff9e00] shadow-xl shadow-[#ff9e00]/25 hover:shadow-2xl hover:shadow-[#ff9e00]/40 hover:scale-105 transition-all flex items-center space-x-2"
                >
                  <span>Explore Services</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={onOpenQuoteModal}
                  className="px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-white/5 border border-white/20 hover:border-[#ff9e00]/60 hover:bg-white/10 transition-all flex items-center space-x-2"
                >
                  <Sparkles className="w-4 h-4 text-[#ff9e00]" />
                  <span>Talk to an Expert</span>
                </button>
              </div>

              {/* Highlights List */}
              <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-left border-t border-white/10 light-mode:border-slate-200">
                <div className="flex items-center space-x-2 text-xs font-semibold text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-[#ff9e00] shrink-0" />
                  <span>99.9% Uptime SLA</span>
                </div>
                <div className="flex items-center space-x-2 text-xs font-semibold text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-[#d9257a] shrink-0" />
                  <span>24/7 Monitoring</span>
                </div>
                <div className="flex items-center space-x-2 text-xs font-semibold text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-[#7209b7] shrink-0" />
                  <span>ISO Certified</span>
                </div>
              </div>

            </div>

            {/* Right Column - THREE.JS 3D GLOBE CANVAS */}
            <div className="lg:col-span-5 relative">
              <div className="glass-panel p-2 md:p-4 rounded-3xl relative overflow-hidden border-white/20 shadow-2xl glow-border">
                <ThreeGlobe interactive={true} />
                
                {/* Floating Tech Badge Overlay */}
                <div className="absolute bottom-4 left-4 right-4 glass-panel p-3 rounded-2xl border-white/15 flex items-center justify-between text-xs backdrop-blur-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                    <div>
                      <span className="font-bold text-white block">Interactive Digital Globe</span>
                      <span className="text-[10px] text-slate-400">Global Cloud & Node Connectivity</span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-[#ff9e00]/20 text-[#ff9e00] font-mono font-bold text-[10px]">
                    REAL-TIME
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ==================================================== */}
      {/* INFINITE TECH STACK & CLIENT MARQUEE */}
      {/* ==================================================== */}
      <section className="py-6 bg-[#040814]/80 light-mode:bg-slate-100 border-y border-white/10 light-mode:border-slate-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-3">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block text-center">
            Trusted By Leading Enterprises & Technology Partners
          </span>
        </div>
        <div className="relative w-full overflow-hidden">
          <div className="animate-marquee items-center justify-around space-x-12 whitespace-nowrap">
            {CLIENT_LOGOS.concat(CLIENT_LOGOS).map((client, idx) => (
              <div
                key={idx}
                className="inline-flex items-center space-x-2 text-slate-400 hover:text-white font-mono font-bold text-sm tracking-widest transition-colors cursor-pointer px-4 py-2 rounded-xl bg-white/5 border border-white/5"
              >
                <Terminal className="w-4 h-4 text-[#ff9e00]" />
                <span>{client.logoText}</span>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ==================================================== */}
      {/* OPERATIONAL PILLARS (Restored 4-Column Symmetrical Grid) */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ff9e00] px-3 py-1 rounded-full bg-[#ff9e00]/10 border border-[#ff9e00]/20">
            Core Foundation
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Our <span className="gradient-text">Operational Pillars</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Delivering high-availability corporate support systems coupled with reliable technical management workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Pillar 1 */}
          <div className="glass-card rounded-2xl p-6 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-[#ff9e00]/15 text-[#ff9e00] flex items-center justify-center mb-5 border border-[#ff9e00]/30 group-hover:scale-110 transition-transform">
              <Cloud className="w-6 h-6" />
            </div>
            <span className="text-3xl font-black text-white/20 absolute top-4 right-4 font-mono">01</span>
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#ff9e00] transition-colors">Managed IT Support</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Providing real-time performance tracking, server monitoring, and professional desk operations to preserve consistent software uptime.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="glass-card rounded-2xl p-6 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-[#d9257a]/15 text-[#d9257a] flex items-center justify-center mb-5 border border-[#d9257a]/30 group-hover:scale-110 transition-transform">
              <Zap className="w-6 h-6" />
            </div>
            <span className="text-3xl font-black text-white/20 absolute top-4 right-4 font-mono">02</span>
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#d9257a] transition-colors">Digital Growth</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Transitioning on-premise operational databases smoothly into dynamic automated pipelines and secure distributed microservice frameworks.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="glass-card rounded-2xl p-6 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-[#7209b7]/15 text-[#7209b7] flex items-center justify-center mb-5 border border-[#7209b7]/30 group-hover:scale-110 transition-transform">
              <Layers className="w-6 h-6" />
            </div>
            <span className="text-3xl font-black text-white/20 absolute top-4 right-4 font-mono">03</span>
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#7209b7] transition-colors">Cloud Optimization</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Migrating complex business systems safely to high-speed public or custom private cloud node server maps to maximize efficiency parameters.
            </p>
          </div>

          {/* Pillar 4 */}
          <div className="glass-card rounded-2xl p-6 relative overflow-hidden group">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center mb-5 border border-emerald-500/30 group-hover:scale-110 transition-transform">
              <Cpu className="w-6 h-6" />
            </div>
            <span className="text-3xl font-black text-white/20 absolute top-4 right-4 font-mono">04</span>
            <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">Future Blueprint</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Architecting custom software networks mapped out directly to match your industry parameters, ensuring complete platform scalability.
            </p>
          </div>

        </div>
      </section>


      {/* ==================================================== */}
      {/* HIGH VALUE SERVICES OVERVIEW GRID */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d9257a] px-3 py-1 rounded-full bg-[#d9257a]/10 border border-[#d9257a]/20">
              Enterprise Solutions
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              Our <span className="gradient-text">IT Capabilities Suite</span>
            </h2>
          </div>
          <button
            onClick={() => onNavigate('services')}
            className="mt-4 md:mt-0 inline-flex items-center space-x-2 text-sm font-bold text-[#ff9e00] hover:underline"
          >
            <span>View All 15 Services</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_LIST.slice(0, 6).map((service) => (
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
                      Popular
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-[#ff9e00] transition-colors">
                  {service.title}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                  {service.shortDesc}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {service.techStack.slice(0, 4).map((tech, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/5 text-slate-300 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 mt-6 flex items-center justify-between">
                <button
                  onClick={() => onNavigate('services')}
                  className="text-xs font-bold text-slate-300 group-hover:text-[#ff9e00] flex items-center space-x-1"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* ==================================================== */}
      {/* STATS COUNTER BANNER */}
      {/* ==================================================== */}
      <section className="glass-panel max-w-7xl mx-auto p-8 md:p-12 mx-4 sm:mx-6 lg:mx-8 border-white/20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {CORE_STATS.slice(0, 4).map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <span className="text-3xl sm:text-5xl font-black gradient-text font-mono block">
                {stat.value}{stat.suffix}
              </span>
              <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">{stat.label}</h4>
              <p className="text-[11px] text-slate-400">{stat.description}</p>
            </div>
          ))}
        </div>
      </section>


      {/* ==================================================== */}
      {/* INTERNSHIP & STUDENT PROJECTS SPOTLIGHT */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-8 md:p-12 rounded-3xl border-white/20 relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#7209b7]/20 border border-[#7209b7]/40 text-[#7209b7] text-xs font-bold uppercase tracking-wider">
                <GraduationCap className="w-4 h-4" />
                <span>Skill Accelerator & Academic Projects</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
                Empowering the Next Generation of <span className="gradient-text">Software Engineers</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Work directly on production codebases under senior engineers. Our ISO certified internship programs in Python, AI, React, Java, and Flutter equip students with live project experience, IEEE thesis guidance, and placement support.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <h4 className="font-bold text-sm text-white flex items-center space-x-2">
                    <BookOpen className="w-4 h-4 text-[#ff9e00]" />
                    <span>6+ Industrial Tracks</span>
                  </h4>
                  <p className="text-xs text-slate-400">Python, Data Science, Full Stack, Java, Flutter, DevOps.</p>
                </div>

                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
                  <h4 className="font-bold text-sm text-white flex items-center space-x-2">
                    <Briefcase className="w-4 h-4 text-[#d9257a]" />
                    <span>Academic Student Projects</span>
                  </h4>
                  <p className="text-xs text-slate-400">IEEE Paper Implementation, Documentation & Viva Defense.</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => onNavigate('internship')}
                  className="px-6 py-3 rounded-xl font-extrabold text-sm text-slate-900 bg-gradient-to-r from-[#ff9e00] to-[#f77f00] hover:scale-105 transition-all shadow-lg"
                >
                  Apply For Internship
                </button>

                <button
                  onClick={() => onNavigate('student-projects')}
                  className="px-6 py-3 rounded-xl font-bold text-sm text-white bg-white/5 border border-white/20 hover:bg-white/10 transition-all"
                >
                  Explore Student Projects
                </button>
              </div>

            </div>

            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
                Popular Internship Tracks
              </h3>
              
              <div className="space-y-3">
                {INTERNSHIP_COURSES.slice(0, 3).map((course) => (
                  <div
                    key={course.id}
                    onClick={() => onNavigate('internship')}
                    className="p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#ff9e00]/50 transition-all cursor-pointer flex items-center justify-between group"
                  >
                    <div>
                      <h4 className="font-bold text-sm text-white group-hover:text-[#ff9e00] transition-colors">
                        {course.title}
                      </h4>
                      <span className="text-[11px] text-slate-400">{course.duration} • {course.level}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-[#ff9e00] group-hover:translate-x-1 transition-all" />
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>


      {/* ==================================================== */}
      {/* TESTIMONIALS SHOWCASE */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ff9e00] px-3 py-1 rounded-full bg-[#ff9e00]/10 border border-[#ff9e00]/20">
            Client & Student Stories
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Trusted By <span className="gradient-text">Businesses & Engineers</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((item) => (
            <div key={item.id} className="glass-card rounded-2xl p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-[#ff9e00]">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#ff9e00]" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300">
                    {item.type}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 italic leading-relaxed">
                  &quot;{item.content}&quot;
                </p>
              </div>

              <div className="flex items-center space-x-3 pt-4 border-t border-white/10">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-10 h-10 rounded-full object-cover border border-[#ff9e00]/40"
                />
                <div>
                  <h4 className="font-bold text-sm text-white">{item.name}</h4>
                  <p className="text-[11px] text-slate-400">{item.role} • {item.companyOrCollege}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* ==================================================== */}
      {/* INTERACTIVE FAQ ACCORDION */}
      {/* ==================================================== */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d9257a] px-3 py-1 rounded-full bg-[#d9257a]/10 border border-[#d9257a]/20">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((faq) => {
            const isOpen = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="glass-card rounded-2xl overflow-hidden transition-all border-white/10"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                  className="w-full text-left p-5 font-bold text-sm sm:text-base text-white flex items-center justify-between focus:outline-none"
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#ff9e00] shrink-0 ml-2" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-500 shrink-0 ml-2" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5 pt-3 animate-fadeIn">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>


      {/* ==================================================== */}
      {/* FINAL CALL TO ACTION BANNER */}
      {/* ==================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="glass-panel p-8 sm:p-14 rounded-3xl border-white/20 text-center relative overflow-hidden bg-gradient-to-r from-[#0a1128] via-[#060b1e] to-[#7209b7]/30">
          <div className="max-w-3xl mx-auto space-y-6 relative z-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#ff9e00] px-3 py-1 rounded-full bg-[#ff9e00]/15 border border-[#ff9e00]/30">
              Start Your Digital Transformation
            </span>

            <h2 className="text-3xl sm:text-5xl font-black text-white">
              Ready to Upgrade Your Software & Infrastructure?
            </h2>

            <p className="text-sm sm:text-base text-slate-300">
              Contact our senior technology experts today to receive an architectural review, custom project proposal, or internship orientation.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                onClick={onOpenQuoteModal}
                className="px-8 py-4 rounded-xl font-extrabold text-sm text-slate-900 bg-gradient-to-r from-[#ff9e00] via-[#f77f00] to-[#ff9e00] hover:scale-105 transition-all shadow-xl shadow-[#ff9e00]/25 flex items-center space-x-2"
              >
                <Sparkles className="w-5 h-5" />
                <span>Request Project Proposal</span>
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className="px-8 py-4 rounded-xl font-bold text-sm text-white bg-white/10 border border-white/20 hover:bg-white/20 transition-all"
              >
                Contact Headquarters
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
