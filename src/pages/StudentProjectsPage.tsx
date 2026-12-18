import React, { useState } from 'react';
import { PageRoute } from '../types';
import { STUDENT_PROJECT_CATEGORIES, COMPANY_DETAILS } from '../data/companyData';
import { 
  Briefcase, 
  CheckCircle2, 
  Sparkles, 
  FileText, 
  Code2, 
  Send, 
  Cpu, 
  Terminal, 
  Award, 
  PhoneCall, 
  BookOpen 
} from 'lucide-react';

interface StudentProjectsPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenQuoteModal: () => void;
}

export const StudentProjectsPage: React.FC<StudentProjectsPageProps> = ({ onNavigate, onOpenQuoteModal }) => {
  const [projectSubmitted, setProjectSubmitted] = useState(false);
  const [projectData, setProjectData] = useState({
    studentName: '',
    phone: '',
    email: '',
    degree: 'B.E. / B.Tech Computer Engineering',
    category: STUDENT_PROJECT_CATEGORIES[0].id,
    customTopic: '',
  });

  const handleProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProjectSubmitted(true);
    setTimeout(() => setProjectSubmitted(false), 6000);
  };

  return (
    <div className="space-y-20 pt-28 pb-16">
      
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#7209b7]/15 border border-[#7209b7]/30 text-[#7209b7] text-xs font-bold uppercase tracking-widest">
          <Briefcase className="w-4 h-4" />
          <span>Academic IEEE Project Guidance</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white">
          Student Academic <span className="gradient-text">Projects Portal</span>
        </h1>
        <p className="text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Comprehensive project guidance for Diploma, B.E., B.Tech, M.Tech, MCA, and M.Sc final year engineering students. Complete IEEE source code, documentation, PPTs, and live defense walkthroughs.
        </p>
      </section>

      {/* Complete Project Package Deliverables */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border-white/20">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-bold uppercase text-[#ff9e00]">100% Complete Package</span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">What You Receive With Your Project</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <div className="p-2.5 rounded-xl bg-[#ff9e00]/15 text-[#ff9e00] w-fit">
                <Code2 className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-base text-white">100% Original Source Code</h4>
              <p className="text-xs text-slate-400">Clean, commented, production-grade source code in Python, React, Java, or Flutter.</p>
            </div>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <div className="p-2.5 rounded-xl bg-[#d9257a]/15 text-[#d9257a] w-fit">
                <FileText className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-base text-white">IEEE Thesis & Documentation</h4>
              <p className="text-xs text-slate-400">Complete IEEE reference papers, Project Synopsis, SRS, and UML architecture diagrams.</p>
            </div>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <div className="p-2.5 rounded-xl bg-[#7209b7]/15 text-[#7209b7] w-fit">
                <Terminal className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-base text-white">Live Laptop Installation</h4>
              <p className="text-xs text-slate-400">Our engineers install and configure the project environment live on your personal laptops.</p>
            </div>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 w-fit">
                <BookOpen className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-base text-white">PPT & Defense Presentation</h4>
              <p className="text-xs text-slate-400">Professionally formatted PowerPoint slides for college reviews and final project defense.</p>
            </div>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <div className="p-2.5 rounded-xl bg-[#ff9e00]/15 text-[#ff9e00] w-fit">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-base text-white">Viva Defense Preparation</h4>
              <p className="text-xs text-slate-400">One-on-one code walkthrough sessions and viva question banks to ensure top marks.</p>
            </div>

            <div className="p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
              <div className="p-2.5 rounded-xl bg-[#d9257a]/15 text-[#d9257a] w-fit">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-base text-white">ISO Project Certificate</h4>
              <p className="text-xs text-slate-400">Official ISO verified Project Completion Certificate for academic submission.</p>
            </div>

          </div>
        </div>
      </section>

      {/* Project Domain Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ff9e00]">Domain Showcase</span>
          <h2 className="text-3xl font-black text-white">Project Categories & Sample Topics</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {STUDENT_PROJECT_CATEGORIES.map((cat) => (
            <div key={cat.id} className="glass-card rounded-3xl p-6 sm:p-8 space-y-4 border-white/15">
              <div className="flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-[#ff9e00]/20 text-[#ff9e00] font-bold text-xs uppercase border border-[#ff9e00]/30">
                  {cat.badge}
                </span>
                <Cpu className="w-6 h-6 text-[#ff9e00]" />
              </div>

              <h3 className="text-2xl font-bold text-white">{cat.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{cat.description}</p>

              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Sample Topics:</span>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {cat.sampleTopics.map((topic, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#ff9e00] shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={onOpenQuoteModal}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-900 bg-gradient-to-r from-[#ff9e00] to-[#f77f00] hover:scale-105 transition-transform"
                >
                  Request Topic Consultation
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Project Request Form */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border-white/20">
          
          <div className="text-center space-y-2 mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d9257a]">Instant Inquiry</span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">Project Consultation Form</h2>
            <p className="text-xs text-slate-400">Share your preferred topic or domain to receive topic list suggestions & quote.</p>
          </div>

          {projectSubmitted ? (
            <div className="text-center py-8 space-y-3 animate-scaleUp">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
              <h3 className="text-xl font-bold text-white">Project Request Sent!</h3>
              <p className="text-xs text-slate-300">
                Our academic project team will call you at <strong className="text-[#ff9e00]">{projectData.phone}</strong> with topic lists and paper references.
              </p>
            </div>
          ) : (
            <form onSubmit={handleProjectSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Student Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={projectData.studentName}
                    onChange={(e) => setProjectData({ ...projectData, studentName: e.target.value })}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff9e00]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Phone / WhatsApp Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={projectData.phone}
                    onChange={(e) => setProjectData({ ...projectData, phone: e.target.value })}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff9e00]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Academic Degree / Branch</label>
                  <select
                    value={projectData.degree}
                    onChange={(e) => setProjectData({ ...projectData, degree: e.target.value })}
                    className="w-full bg-[#0a1128] border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#ff9e00]"
                  >
                    <option value="B.E. / B.Tech Computer Engineering">B.E. / B.Tech Computer</option>
                    <option value="B.E. / B.Tech Information Technology">B.E. / B.Tech IT</option>
                    <option value="Diploma CS/IT">Diploma CS/IT</option>
                    <option value="MCA / MSc CS">MCA / MSc CS</option>
                    <option value="M.Tech Computer Engineering">M.Tech Computer</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Target Project Domain</label>
                  <select
                    value={projectData.category}
                    onChange={(e) => setProjectData({ ...projectData, category: e.target.value })}
                    className="w-full bg-[#0a1128] border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#ff9e00]"
                  >
                    {STUDENT_PROJECT_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>{c.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl font-extrabold text-sm text-slate-900 bg-gradient-to-r from-[#ff9e00] via-[#f77f00] to-[#ff9e00] hover:scale-[1.01] transition-transform shadow-xl flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>Get IEEE Project Topic Suggestions</span>
              </button>
            </form>
          )}

        </div>
      </section>

    </div>
  );
};
