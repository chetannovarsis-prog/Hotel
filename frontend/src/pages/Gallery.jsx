import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import AutoPlayVideoTile from '../components/AutoPlayVideoTile';
import Seo from '../components/Seo';

const CATEGORIES = ['Rooms', 'Food', 'Banquets', 'Indoor Events', 'Outdoor Events', 'Side Decoration'];

const Gallery = () => {
  const [gallery, setGallery] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState(null);
  const [carouselIndex, setCarouselIndex] = useState({});

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const deriveWebmUrlFromMp4 = (mp4Url) => mp4Url?.replace(/\.mp4(\?.*)?$/i, '.webm$1');

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/cms/gallery`);
        const data = response.data || [];
        
        // Group items by category
        const grouped = {};
        data.forEach(item => {
          if (!grouped[item.category]) {
            grouped[item.category] = [];
          }
          grouped[item.category].push(item);
        });

        setGallery(grouped);
        
        // Initialize carousel indices
        const indices = {};
        Object.keys(grouped).forEach(cat => {
          indices[cat] = 0;
        });
        setCarouselIndex(indices);
      } catch (error) {
        console.error('Failed to fetch gallery', error);
        setGallery({});
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, [API_BASE_URL]);

  const orderedCategories = [
    ...CATEGORIES.filter((category) => (gallery[category] || []).length > 0),
    ...Object.keys(gallery).filter(
      (category) => !CATEGORIES.includes(category) && (gallery[category] || []).length > 0,
    ),
  ];

  const lightboxItems = lightbox ? gallery[lightbox.category] || [] : [];
  const lightboxItem = lightbox ? lightboxItems[lightbox.index] : null;
  const hasLightboxNavigation = lightboxItems.length > 1;

  const openLightbox = (category, index) => {
    setLightbox({ category, index });
  };

  const handleCarouselPrev = (category) => {
    const items = gallery[category] || [];
    const totalFrames = Math.max(1, Math.ceil(items.length / 4));
    setCarouselIndex(prev => ({
      ...prev,
      [category]: ((prev[category] || 0) - 1 + totalFrames) % totalFrames
    }));
  };

  const handleCarouselNext = (category) => {
    const items = gallery[category] || [];
    const totalFrames = Math.max(1, Math.ceil(items.length / 4));
    setCarouselIndex(prev => ({
      ...prev,
      [category]: ((prev[category] || 0) + 1) % totalFrames
    }));
  };

  const handleLightboxPrev = (event) => {
    event.stopPropagation();
    setLightbox((prev) => {
      if (!prev) {
        return prev;
      }
      const items = gallery[prev.category] || [];
      if (items.length <= 1) {
        return prev;
      }
      const nextIndex = (prev.index - 1 + items.length) % items.length;
      return { ...prev, index: nextIndex };
    });
  };

  const handleLightboxNext = (event) => {
    event.stopPropagation();
    setLightbox((prev) => {
      if (!prev) {
        return prev;
      }
      const items = gallery[prev.category] || [];
      if (items.length <= 1) {
        return prev;
      }
      const nextIndex = (prev.index + 1) % items.length;
      return { ...prev, index: nextIndex };
    });
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(197,160,89,0.22),_rgba(253,250,245,1)_44%)]">
      <Seo
        title="Gallery | Hotel Green"
        description="Browse the Hotel Green gallery featuring luxury rooms, food, banquets, indoor events, and outdoor celebrations."
        path="/gallery"
        image="/assets/gallery.webp"
        keywords="hotel gallery, banquet gallery, wedding photos, hotel green images"
      />

      {/* Hero */}
      <section className="bg-accent pt-32 pb-20 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/gallery.webp"
            alt="Swad Mahal Restaurant"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(17,17,17,0.88),rgba(17,17,17,0.55)_45%,rgba(197,160,89,0.42))]" />
          <div className="absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-primary/25 blur-3xl" />
        </div>
        <div className="relative z-10">
          <p className="text-primary tracking-[0.45em] uppercase text-xs font-bold mb-4">Stories of Luxury</p>
          <h1 className="text-5xl md:text-7xl font-luxury mb-6 drop-shadow-[0_6px_24px_rgba(0,0,0,0.4)]">Our Gallery</h1>
          <p className="text-gray-100/90 font-light max-w-xl mx-auto leading-relaxed">
            A visual journey through our spaces from royal banquet halls to starlit garden celebrations.
          </p>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : orderedCategories.length === 0 ? (
          <div className="text-center py-24 text-gray-400">
            <p className="text-lg font-light">No content in this category yet.</p>
          </div>
        ) : (
          <div className="space-y-24">
            {orderedCategories.map((category) => {
              const items = gallery[category] || [];
              const currentIndex = carouselIndex[category] || 0;

              return (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8"
                >
                  {/* Category Title */}
                  <div className="text-center mb-8">
                    <h2 className="text-3xl md:text-4xl font-luxury text-accent mb-2 tracking-wide">{category}</h2>
                    <div className="mx-auto h-px w-32 bg-[linear-gradient(90deg,transparent,rgba(197,160,89,1),transparent)]" />
                  </div>

                  {/* Video Carousel (4 videos per frame) */}
                  <div className="space-y-8">
                    <div className="relative">
                      {/* Carousel Container */}
                      <div className="rounded-3xl overflow-hidden border border-white/70 bg-white/80 backdrop-blur-xl shadow-[0_24px_60px_rgba(17,17,17,0.16)]">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-6 md:p-8">
                          {items.slice(currentIndex * 4, (currentIndex + 1) * 4).map((item, idx) => (
                            <motion.div
                              key={item.id || idx}
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.3, delay: idx * 0.05 }}
                              className="relative group aspect-[9/16] rounded-2xl overflow-hidden bg-black/95 cursor-pointer ring-1 ring-black/10 shadow-[0_14px_30px_rgba(0,0,0,0.22)]"
                              onClick={() => openLightbox(category, currentIndex * 4 + idx)}
                            >
                              {item.type === 'video' ? (
                                <AutoPlayVideoTile mp4Url={item.url} className="w-full h-full" />
                              ) : (
                                <img
                                  src={item.url}
                                  alt={item.label}
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                              )}

                              {/* Overlay */}
                              <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.62),rgba(0,0,0,0.08))] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="rounded-full bg-white/20 p-3 text-white backdrop-blur-md border border-white/35">
                                  <ZoomIn className="text-white" size={28} />
                                </span>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Navigation Arrows */}
                      {Math.ceil(items.length / 4) > 1 && (
                        <>
                          <button
                            onClick={() => handleCarouselPrev(category)}
                            className="absolute -left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/85 text-accent rounded-full border border-white shadow-lg backdrop-blur-md flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 md:flex hidden"
                          >
                            <ChevronLeft size={24} />
                          </button>
                          <button
                            onClick={() => handleCarouselNext(category)}
                            className="absolute -right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/85 text-accent rounded-full border border-white shadow-lg backdrop-blur-md flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300 md:flex hidden"
                          >
                            <ChevronRight size={24} />
                          </button>
                        </>
                      )}

                      {/* Mobile Navigation */}
                      {Math.ceil(items.length / 4) > 1 && (
                        <div className="flex md:hidden gap-2 justify-center mt-4">
                          <button
                            onClick={() => handleCarouselPrev(category)}
                            className="w-10 h-10 bg-white text-accent rounded-full border border-gray-200 shadow-md flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                          >
                            <ChevronLeft size={18} />
                          </button>
                          <button
                            onClick={() => handleCarouselNext(category)}
                            className="w-10 h-10 bg-white text-accent rounded-full border border-gray-200 shadow-md flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                          >
                            <ChevronRight size={18} />
                          </button>
                        </div>
                      )}

                      {/* Carousel Indicators */}
                      {Math.ceil(items.length / 4) > 1 && (
                        <div className="flex justify-center gap-2 mt-6">
                          {Array.from({ length: Math.ceil(items.length / 4) }).map((_, idx) => (
                            <button
                              key={idx}
                              onClick={() => setCarouselIndex((prev) => ({ ...prev, [category]: idx }))}
                              className={`w-2 h-2 rounded-full transition-all ${
                                idx === currentIndex
                                  ? 'bg-primary w-8 shadow-[0_0_14px_rgba(197,160,89,0.8)]'
                                  : 'bg-gray-300 hover:bg-primary'
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
            onClick={() => setLightbox(null)}
          >
            {hasLightboxNavigation && (
              <>
                <button
                  onClick={handleLightboxPrev}
                  className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 z-20 h-12 w-12 md:h-14 md:w-14 rounded-full bg-white/10 text-white border border-white/30 backdrop-blur-md flex items-center justify-center hover:bg-white/25 transition"
                  aria-label="Previous media"
                >
                  <ChevronLeft size={28} />
                </button>
                <button
                  onClick={handleLightboxNext}
                  className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 z-20 h-12 w-12 md:h-14 md:w-14 rounded-full bg-white/10 text-white border border-white/30 backdrop-blur-md flex items-center justify-center hover:bg-white/25 transition"
                  aria-label="Next media"
                >
                  <ChevronRight size={28} />
                </button>
              </>
            )}

            <div className="absolute top-4 left-4 md:left-8 z-20 rounded-full bg-black/50 px-4 py-1.5 text-xs md:text-sm tracking-[0.2em] uppercase text-white border border-white/20 backdrop-blur-sm pointer-events-none">
              {lightbox.index + 1} / {lightboxItems.length}
            </div>

            <button
              onClick={(event) => {
                event.stopPropagation();
                setLightbox(null);
              }}
              className="absolute top-4 right-4 md:right-8 z-20 w-11 h-11 bg-white/15 hover:bg-white/35 text-white rounded-full flex items-center justify-center transition-all backdrop-blur-md border border-white/25"
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-6xl max-h-[88vh] rounded-[28px] overflow-hidden bg-neutral-950 shadow-[0_24px_80px_rgba(0,0,0,0.55)] ring-1 ring-white/20"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="grid md:grid-cols-[minmax(0,1fr)_320px] h-full max-h-[88vh]">
                <div className="bg-black flex items-center justify-center min-h-[62vh] max-h-[88vh] overflow-hidden">
                  {lightboxItem.type === 'video' ? (
                    <video
                      controls
                      autoPlay
                      loop
                      playsInline
                      muted
                      className="w-full h-full object-contain"
                    >
                      <source src={deriveWebmUrlFromMp4(lightboxItem.url)} type="video/webm" />
                      <source src={lightboxItem.url} type="video/mp4" />
                    </video>
                  ) : (
                    <img
                      src={lightboxItem.url}
                      alt={lightboxItem.label}
                      className="w-full h-full object-contain"
                    />
                  )}
                </div>

                <div className="hidden md:flex flex-col justify-between bg-[linear-gradient(180deg,#f8f6f1_0%,#efe7d6_100%)] text-accent p-7 border-l border-black/10">
                  <div>
                    <p className="text-[10px] tracking-[0.34em] uppercase text-accent/70 mb-3">Hotel Green Gallery</p>
                    <h3 className="text-2xl font-luxury leading-tight mb-3">{lightbox.category}</h3>
                    <p className="text-sm text-accent/70 leading-relaxed">
                      Curated moments from our premium spaces. Browse with the side arrows for the full set.
                    </p>
                  </div>

                  <div className="border-t border-black/10 pt-5">
                    <p className="text-xs tracking-[0.22em] uppercase text-accent/60 mb-2">Current Item</p>
                    <p className="text-sm font-medium text-accent/90 line-clamp-3">{lightboxItem.label || 'Hotel Green Experience'}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
