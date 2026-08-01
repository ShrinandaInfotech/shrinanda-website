import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/companyData';
import { Sparkles, X, Image as ImageIcon } from 'lucide-react';

export const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  const [activeModalImage, setActiveModalImage] = useState<typeof GALLERY_ITEMS[0] | null>(null);

  const categories = [
    { id: 'all', label: 'All Media' },
    { id: 'office', label: 'Office Culture' },
    { id: 'training', label: 'Student Training' },
    { id: 'workshop', label: 'Industrial Workshops' },
    { id: 'achievements', label: 'Corporate Awards' },
  ];

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => filter === 'all' || item.category === filter
  );

  return (
    <div className="space-y-16 pt-28 pb-16">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#ff9e00]/10 border border-[#ff9e00]/20 text-[#ff9e00] text-xs font-bold uppercase tracking-widest">
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Life At Shrinanda Infotech</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white">
          Office & Training <span className="gradient-text">Gallery</span>
        </h1>
        <p className="text-base text-slate-300 max-w-3xl mx-auto leading-relaxed">
          A visual glimpse into our engineering development labs, student workshop sessions, corporate milestones, and team achievements.
        </p>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                filter === cat.id
                  ? 'bg-gradient-to-r from-[#ff9e00] to-[#f77f00] text-slate-900 shadow-md'
                  : 'bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Masonry/Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveModalImage(item)}
              className="glass-card rounded-2xl overflow-hidden cursor-pointer group relative hover:scale-[1.02] transition-all"
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060b1e] via-transparent to-transparent opacity-80" />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-[10px] font-bold uppercase text-white border border-white/10">
                  {item.category}
                </span>
              </div>

              <div className="p-5 space-y-1 relative z-10 -mt-10">
                <span className="text-[10px] font-mono text-[#ff9e00] font-bold">{item.date}</span>
                <h3 className="font-bold text-base text-white group-hover:text-[#ff9e00] transition-colors">{item.title}</h3>
                <p className="text-xs text-slate-400 line-clamp-2">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeModalImage && (
        <div
          className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveModalImage(null)}
        >
          <div
            className="max-w-4xl w-full glass-panel p-4 rounded-3xl relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModalImage(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-900/80 text-white hover:text-[#ff9e00]"
            >
              <X className="w-6 h-6" />
            </button>

            <img
              src={activeModalImage.imageUrl}
              alt={activeModalImage.title}
              className="w-full max-h-[70vh] object-contain rounded-2xl"
            />

            <div className="p-4 space-y-1 text-center">
              <h3 className="text-xl font-bold text-white">{activeModalImage.title}</h3>
              <p className="text-xs text-slate-300">{activeModalImage.description}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
