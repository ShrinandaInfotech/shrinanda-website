import React, { useState } from 'react';
import { PageRoute } from '../types';
import { INTERNSHIP_COURSES, GALLERY_ITEMS, COMPANY_DETAILS } from '../data/companyData';
import { 
  GraduationCap, 
  CheckCircle2, 
  Award, 
  BookOpen, 
  Users, 
  Briefcase, 
  Sparkles, 
  ArrowRight, 
  Send, 
  FileCode, 
  Phone, 
  Mail, 
  User, 
  Building 
} from 'lucide-react';

interface InternshipPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const InternshipPage: React.FC<InternshipPageProps> = ({ onNavigate }) => {
  const [selectedCourse, setSelectedCourse] = useState<string>(INTERNSHIP_COURSES[0].id);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    college: '',
    branch: 'Computer Science / IT',
    year: 'Final Year',
    courseId: INTERNSHIP_COURSES[0].id,
  });

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 6000);
  };

  const activeCourseObj = INTERNSHIP_COURSES.find((c) => c.id === selectedCourse) || INTERNSHIP_COURSES[0];

  return (
    <div className="space-y-20 pt-28 pb-16">
      
      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#d9257a]/15 border border-[#d9257a]/30 text-[#d9257a] text-xs font-bold uppercase tracking-widest">
          <GraduationCap className="w-4 h-4" />
          <span>Industrial Skill Accelerator & Internship Program</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white">
          Industrial Training & <span className="gradient-text">Internship Portal</span>
        </h1>
        <p className="text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Gain 100% practical software development experience. Work directly on production codebases under senior developers, build GitHub portfolios, and secure placement support.
        </p>
      </section>

      {/* Program Benefits Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="glass-card rounded-2xl p-6 space-y-3">
            <div className="p-3 rounded-xl bg-[#ff9e00]/15 text-[#ff9e00] w-fit border border-[#ff9e00]/30">
              <FileCode className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-white">100% Live Projects</h3>
            <p className="text-xs text-slate-400">Work on real client modules, API endpoints, and production deployments on AWS and Vercel.</p>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-3">
            <div className="p-3 rounded-xl bg-[#d9257a]/15 text-[#d9257a] w-fit border border-[#d9257a]/30">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-white">MNC Mentorship</h3>
            <p className="text-xs text-slate-400">Guided by senior software architects with 10+ years of corporate experience.</p>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-3">
            <div className="p-3 rounded-xl bg-[#7209b7]/15 text-[#7209b7] w-fit border border-[#7209b7]/30">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-white">ISO Verified Certificate</h3>
            <p className="text-xs text-slate-400">Receive an official Internship Completion Certificate & Letter of Recommendation (LOR).</p>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-3">
            <div className="p-3 rounded-xl bg-emerald-500/15 text-emerald-400 w-fit border border-emerald-500/30">
              <Briefcase className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-white">Placement Assistance</h3>
            <p className="text-xs text-slate-400">Resume building, GitHub portfolio optimization, mock technical interviews, and IT referrals.</p>
          </div>

        </div>
      </section>

      {/* Technologies Covered Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#ff9e00]">Tech Stack Spectrum</span>
          <h2 className="text-2xl sm:text-3xl font-black text-white">Technologies Trained</h2>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {[
            "Python 3.12", "Java 21", "PHP 8", "Laravel 11", "React 19", "Node.js", "Angular", "Flutter", "Android Kotlin", "Data Science", "Artificial Intelligence", "Machine Learning", "Cyber Security", "AWS Cloud", "DevOps & Docker"
          ].map((tech, i) => (
            <span
              key={i}
              className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-200 font-semibold text-xs hover:border-[#ff9e00] hover:text-[#ff9e00] transition-colors cursor-pointer"
            >
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Internship Tracks Interactive Breakdown */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#d9257a]">Specialized Tracks</span>
          <h2 className="text-3xl sm:text-4xl font-black text-white">Choose Your Domain</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Track Selector List */}
          <div className="lg:col-span-5 space-y-3">
            {INTERNSHIP_COURSES.map((course) => {
              const isSelected = selectedCourse === course.id;
              return (
                <div
                  key={course.id}
                  onClick={() => setSelectedCourse(course.id)}
                  className={`p-5 rounded-2xl cursor-pointer transition-all border ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#ff9e00]/20 to-[#d9257a]/20 border-[#ff9e00] shadow-xl'
                      : 'glass-card border-white/10 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-base text-white">{course.title}</h3>
                    {course.popular && (
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#d9257a]/20 text-[#d9257a]">
                        Popular
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">{course.summary}</p>
                  <div className="flex items-center space-x-4 text-[11px] text-slate-300 pt-3">
                    <span>Duration: <strong>{course.duration}</strong></span>
                    <span>Level: <strong>{course.level}</strong></span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Detail Panel */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl border-white/20 space-y-6">
            <div className="space-y-2 border-b border-white/10 pb-4">
              <span className="text-xs font-bold text-[#ff9e00] uppercase tracking-wider">{activeCourseObj.category}</span>
              <h3 className="text-2xl sm:text-3xl font-black text-white">{activeCourseObj.title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{activeCourseObj.summary}</p>
            </div>

            {/* Modules */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Syllabus & Modules</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeCourseObj.modules.map((mod, idx) => (
                  <div key={idx} className="flex items-start space-x-2 text-xs text-slate-300 bg-white/5 p-2.5 rounded-xl border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-[#ff9e00] shrink-0 mt-0.5" />
                    <span>{mod}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlights */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">Key Program Deliverables</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeCourseObj.highlights.map((high, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-xs text-emerald-400 font-semibold bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20">
                    <Award className="w-4 h-4 shrink-0" />
                    <span>{high}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <a
                href="#registration-form"
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl font-extrabold text-xs text-slate-900 bg-gradient-to-r from-[#ff9e00] to-[#f77f00] hover:scale-105 transition-transform"
              >
                <span>Register For {activeCourseObj.title}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>
      </section>

      {/* Registration Form Section */}
      <section id="registration-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border-white/20 shadow-2xl relative">
          
          <div className="text-center space-y-2 mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-[#ff9e00] px-3 py-1 rounded-full bg-[#ff9e00]/10 border border-[#ff9e00]/20">
              Apply Today
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">Internship Registration Form</h2>
            <p className="text-xs text-slate-400">Fill out your academic details to reserve your seat in the upcoming batch.</p>
          </div>

          {formSubmitted ? (
            <div className="text-center py-10 space-y-4 animate-scaleUp">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/40">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-white">Registration Successful!</h3>
              <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                Thank you <strong className="text-[#ff9e00]">{formData.fullName}</strong>! Our internship coordinator will review your application and contact you at <strong className="text-white">{formData.phone}</strong> for orientation details.
              </p>
            </div>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff9e00]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="yourname@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff9e00]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Phone / WhatsApp Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff9e00]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">College / University Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Pune University / COEP"
                    value={formData.college}
                    onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                    className="w-full bg-white/5 border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#ff9e00]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Preferred Internship Domain</label>
                  <select
                    value={formData.courseId}
                    onChange={(e) => setFormData({ ...formData, courseId: e.target.value })}
                    className="w-full bg-[#0a1128] border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#ff9e00]"
                  >
                    {INTERNSHIP_COURSES.map((c) => (
                      <option key={c.id} value={c.id}>{c.title}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-300">Academic Year</label>
                  <select
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    className="w-full bg-[#0a1128] border border-white/15 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#ff9e00]"
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="Final Year">Final Year</option>
                    <option value="Passed Out / Professional">Passed Out / Job Seeker</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl font-extrabold text-sm text-slate-900 bg-gradient-to-r from-[#ff9e00] via-[#f77f00] to-[#ff9e00] hover:scale-[1.01] transition-transform shadow-xl flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Internship Registration</span>
              </button>
            </form>
          )}

        </div>
      </section>

    </div>
  );
};
