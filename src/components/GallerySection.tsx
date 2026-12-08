import React, { useState, useEffect } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { MEMORIES_PHOTOS } from '../data/memories';

export const GallerySection: React.FC = () => {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState<number>(8);

  const filteredPhotos = activeCategory === 'all'
    ? MEMORIES_PHOTOS
    : MEMORIES_PHOTOS.filter((p) => p.category === activeCategory);

  const currentList = filteredPhotos.slice(0, visibleCount);
  const selectedPhoto = selectedPhotoIndex !== null ? filteredPhotos[selectedPhotoIndex] : null;

  useEffect(() => {
    if (selectedPhotoIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPhotoIndex(null);
      else if (e.key === 'ArrowLeft') setSelectedPhotoIndex((prev) => (prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length));
      else if (e.key === 'ArrowRight') setSelectedPhotoIndex((prev) => (prev === null ? null : (prev + 1) % filteredPhotos.length));
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhotoIndex, filteredPhotos.length]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((selectedPhotoIndex - 1 + filteredPhotos.length) % filteredPhotos.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex === null) return;
    setSelectedPhotoIndex((selectedPhotoIndex + 1) % filteredPhotos.length);
  };

  const categories = Array.from(new Set(MEMORIES_PHOTOS.map((p) => p.category)));

  return (
    <section id="gallery" className="section-padding bg-white scroll-mt-20 border-t border-brand-border">
      <div className="section-container">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-5">
          <div className="space-y-2">
            <span className="section-label">Our Community</span>
            <h2 className="section-heading">Events & Gatherings</h2>
            <p className="text-brand-muted text-sm max-w-xl leading-relaxed">
              Photographs from our professional summits, leadership roundtables,
              and community events across Surat and Pune.
            </p>
          </div>

          {/* Category filters */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar flex-shrink-0">
            <button
              type="button"
              onClick={() => { setActiveCategory('all'); setVisibleCount(8); }}
              className={`min-h-[48px] px-4 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap border ${
                activeCategory === 'all'
                  ? 'bg-brand-navy text-white border-brand-navy'
                  : 'border-brand-border text-brand-muted hover:border-brand-navy hover:text-brand-navy bg-white'
              }`}
            >
              All ({MEMORIES_PHOTOS.length})
            </button>
            {categories.map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => { setActiveCategory(cat); setVisibleCount(8); }}
                className={`min-h-[48px] px-4 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap border capitalize ${
                  activeCategory === cat
                    ? 'bg-brand-navy text-white border-brand-navy'
                    : 'border-brand-border text-brand-muted hover:border-brand-navy hover:text-brand-navy bg-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {currentList.map((photo, idx) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setSelectedPhotoIndex(idx)}
              aria-label={`View photo: ${photo.title || 'Visionary Women event'}`}
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-brand-border cursor-pointer shadow-card hover:shadow-card-hover transition-all duration-300 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2"
            >
              <img
                src={photo.src}
                alt={`${photo.title || 'Visionary Women event'} — ${photo.location}`}
                width={400}
                height={300}
                style={{ objectPosition: photo.objectPosition || '50% 20%' }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-brand-navy/0 group-hover:bg-brand-navy/40 transition-all duration-300 flex items-center justify-center">
                <Maximize2 className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              {/* Category tag */}
              {photo.category && (
                <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-[10px] font-semibold text-white bg-brand-navy/80 px-2 py-0.5 rounded-full capitalize backdrop-blur-sm">
                    {photo.category}
                  </span>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Load more */}
        {filteredPhotos.length > visibleCount && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setVisibleCount((prev) => prev + 8)}
              className="btn-navy-ghost"
            >
              Show More Photos
            </button>
          </div>
        )}

        {/* Gallery icon if empty */}
        {currentList.length === 0 && (
          <div className="text-center py-16 text-brand-muted">
            <Camera className="w-8 h-8 mx-auto mb-3 opacity-30" />
            <p className="text-sm">No photos in this category yet.</p>
          </div>
        )}

      </div>

      {/* Lightbox */}
      {selectedPhoto && selectedPhotoIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo lightbox"
          className="fixed inset-0 z-50 bg-brand-text/90 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setSelectedPhotoIndex(null)}
        >
          {/* Counter */}
          <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-lg bg-black/55 text-white text-xs font-medium">
            {selectedPhotoIndex + 1} / {filteredPhotos.length}
          </div>

          {/* Close */}
          <button
            type="button"
            onClick={() => setSelectedPhotoIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 z-10 min-w-[48px] min-h-[48px] flex items-center justify-center rounded-lg bg-black/55 hover:bg-black/75 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Prev */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-4 z-10 min-w-[48px] min-h-[48px] flex items-center justify-center rounded-lg bg-black/55 hover:bg-black/75 text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Image */}
          <div className="max-w-4xl max-h-[85vh] overflow-hidden rounded-xl shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedPhoto.src}
              alt={`${selectedPhoto.title || 'Visionary Women event photo'} — ${selectedPhoto.location}`}
              width={1200}
              height={900}
              className="max-w-full max-h-[85vh] object-contain"
            />
          </div>

          {/* Next */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next photo"
            className="absolute right-3 sm:right-4 z-10 min-w-[48px] min-h-[48px] flex items-center justify-center rounded-lg bg-black/55 hover:bg-black/75 text-white transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Caption */}
          {selectedPhoto.caption && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/65 backdrop-blur-sm text-white text-xs px-4 py-2 rounded-lg">
              {selectedPhoto.caption}
            </div>
          )}
        </div>
      )}

    </section>
  );
};
