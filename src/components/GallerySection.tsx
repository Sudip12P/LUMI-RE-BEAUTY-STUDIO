import { useCallback, useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { salonConfig } from '../config/salonConfig';
import { SalonImage } from './SalonImage';

export function GallerySection() {
  const { gallery } = salonConfig;
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(gallery.items.map((item) => item.category)));
    return ['All', ...unique];
  }, [gallery.items]);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return gallery.items;
    return gallery.items.filter((item) => item.category === activeCategory);
  }, [activeCategory, gallery.items]);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((curr) => {
      if (curr === null) return null;
      return (curr - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((curr) => {
      if (curr === null) return null;
      return (curr + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const currentItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-24 md:py-32 bg-[#F5EEE8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header & Category Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.2em] text-[#A77B69] font-medium uppercase mb-4">
              {gallery.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.15] text-[#49362F] font-medium mb-4">
              {gallery.headline}
            </h2>
            <p className="text-base leading-relaxed text-[#49362F]/75">
              {gallery.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery images"
            className="flex items-center gap-1.5 flex-wrap"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 text-xs font-medium transition-colors duration-200 rounded-sm whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#49362F] text-[#FFFFFF]'
                    : 'text-[#49362F]/75 hover:text-[#49362F] hover:bg-[#D8BFAE]/35'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Editorial Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredItems.map((item, idx) => {
            // Subtle architectural span rhythm when showing All 8 items on desktop
            const isFeatureTile =
              activeCategory === 'All' && (idx === 0 || idx === 7);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative text-left overflow-hidden rounded-sm bg-[#E9DCD1] cursor-pointer focus-visible:ring-2 focus-visible:ring-[#C6A46A] ${
                  isFeatureTile
                    ? 'sm:col-span-2 aspect-[16/10]'
                    : 'aspect-[4/3]'
                }`}
                aria-label={`View ${item.title} in full-screen gallery`}
              >
                <SalonImage
                  src={item.image}
                  alt={`${item.title} — ${item.caption}`}
                  containerClassName="w-full h-full"
                  className={`${item.imageClassName || ''} group-hover:scale-[1.06]`}
                  fallbackTitle={item.title}
                />

                {/* Measured bottom caption scrim */}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#2D201B]/80 via-[#2D201B]/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity duration-300"
                  aria-hidden="true"
                />

                <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-sm bg-[#F5EEE8]/85 text-[#49362F] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.6} aria-hidden="true" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5 text-[#FFFFFF]">
                  <p className="text-[11px] tracking-[0.16em] text-[#E9D7BC] uppercase mb-1">
                    {item.category}
                  </p>
                  <h3 className="font-serif text-lg sm:text-xl font-medium leading-snug">
                    {item.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Interactive Lightbox */}
      {currentItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${currentItem.title} gallery viewer`}
          className="fixed inset-0 z-50 bg-[#231814]/94 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-5xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between text-[#F5EEE8] pb-4">
              <div className="flex items-center gap-3 text-xs tracking-[0.16em] text-[#D8BFAE]">
                <span className="tabular-nums">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredItems.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span className="uppercase">{currentItem.category}</span>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close gallery lightbox"
                className="w-10 h-10 inline-flex items-center justify-center text-[#F5EEE8] hover:text-[#C6A46A] transition-colors cursor-pointer"
              >
                <X className="w-6 h-6" strokeWidth={1.5} />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative bg-[#1B120F] rounded-sm overflow-hidden aspect-[16/10] max-h-[70vh]">
              <SalonImage
                src={currentItem.image}
                alt={`${currentItem.title} — ${currentItem.caption}`}
                containerClassName="w-full h-full"
                className={currentItem.imageClassName || ''}
                fallbackTitle={currentItem.title}
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous image"
                    className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-sm bg-[#2D201B]/75 hover:bg-[#49362F] text-[#F5EEE8] inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next image"
                    className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-sm bg-[#2D201B]/75 hover:bg-[#49362F] text-[#F5EEE8] inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" strokeWidth={1.5} />
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            <div className="pt-5 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 text-[#F5EEE8]">
              <h3 className="font-serif text-xl sm:text-2xl font-medium">
                {currentItem.title}
              </h3>
              <p className="text-sm text-[#D8BFAE] max-w-xl">
                {currentItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
