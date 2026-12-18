import React, { useState } from 'react';
import { PageRoute } from '../types';
import { SERVICES_LIST, INTERNSHIP_COURSES, STUDENT_PROJECT_CATEGORIES } from '../data/companyData';
import { Search, X, ArrowRight, Code2, GraduationCap, Briefcase } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageRoute) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filteredServices = SERVICES_LIST.filter(
    (s) =>
      s.title.toLowerCase().includes(query.toLowerCase()) ||
      s.shortDesc.toLowerCase().includes(query.toLowerCase()) ||
      s.techStack.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredCourses = INTERNSHIP_COURSES.filter(
    (c) =>
      c.title.toLowerCase().includes(query.toLowerCase()) ||
      c.summary.toLowerCase().includes(query.toLowerCase()) ||
      c.modules.some((m) => m.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredProjects = STUDENT_PROJECT_CATEGORIES.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase()) ||
      p.sampleTopics.some((t) => t.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex items-start justify-center pt-20 px-4 animate-fadeIn">
      <div className="glass-panel w-full max-w-2xl p-6 shadow-2xl border-white/20 relative rounded-2xl overflow-hidden max-h-[80vh] flex flex-col">
        
        {/* Header & Search Bar */}
        <div className="flex items-center space-x-3 pb-4 border-b border-white/10">
          <Search className="w-5 h-5 text-[#ff9e00]" />
          <input
            type="text"
            autoFocus
            placeholder="Search IT services, Python, React, Cloud, Internship, Student Projects..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-white placeholder-slate-500 font-medium text-base focus:outline-none"
          />
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="overflow-y-auto py-4 space-y-6 pr-2">
          
          {/* Services Matches */}
          {filteredServices.length > 0 && (
            <div>
              <span className="text-xs font-bold text-[#ff9e00] uppercase tracking-wider block mb-2 flex items-center space-x-2">
                <Code2 className="w-4 h-4" />
                <span>IT Services ({filteredServices.length})</span>
              </span>
              <div className="space-y-2">
                {filteredServices.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      onNavigate('services');
                      onClose();
                    }}
                    className="w-full text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-[#ff9e00]/40 transition-all flex items-center justify-between group"
                  >
                    <div>
                      <h5 className="font-bold text-sm text-white group-hover:text-[#ff9e00]">{s.title}</h5>
                      <p className="text-xs text-slate-400 line-clamp-1">{s.shortDesc}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-[#ff9e00] group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Internship Courses Matches */}
          {filteredCourses.length > 0 && (
            <div>
              <span className="text-xs font-bold text-[#d9257a] uppercase tracking-wider block mb-2 flex items-center space-x-2">
                <GraduationCap className="w-4 h-4" />
                <span>Internship Courses ({filteredCourses.length})</span>
              </span>
              <div className="space-y-2">
                {filteredCourses.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      onNavigate('internship');
                      onClose();
                    }}
                    className="w-full text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-[#d9257a]/40 transition-all flex items-center justify-between group"
                  >
                    <div>
                      <h5 className="font-bold text-sm text-white group-hover:text-[#d9257a]">{c.title}</h5>
                      <p className="text-xs text-slate-400 line-clamp-1">{c.summary}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-[#d9257a] group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Student Projects Matches */}
          {filteredProjects.length > 0 && (
            <div>
              <span className="text-xs font-bold text-[#7209b7] uppercase tracking-wider block mb-2 flex items-center space-x-2">
                <Briefcase className="w-4 h-4" />
                <span>Student Projects ({filteredProjects.length})</span>
              </span>
              <div className="space-y-2">
                {filteredProjects.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      onNavigate('student-projects');
                      onClose();
                    }}
                    className="w-full text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-[#7209b7]/40 transition-all flex items-center justify-between group"
                  >
                    <div>
                      <h5 className="font-bold text-sm text-white group-hover:text-[#7209b7]">{p.title}</h5>
                      <p className="text-xs text-slate-400 line-clamp-1">{p.description}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-[#7209b7] group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Empty state */}
          {filteredServices.length === 0 && filteredCourses.length === 0 && filteredProjects.length === 0 && (
            <div className="text-center py-10 text-slate-400">
              <p className="text-sm">No exact results matching &quot;{query}&quot;.</p>
              <p className="text-xs text-slate-500 mt-1">Try searching for &quot;Python&quot;, &quot;React&quot;, &quot;Cloud&quot;, &quot;Android&quot;, or &quot;ERP&quot;.</p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
