import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Info } from 'lucide-react';

const CATEGORIES = ['All', 'Rooms', 'Food', 'Banquets', 'Indoor Events', 'Outdoor Events', 'Side Decoration'];

// Fallback images for each category (India-specific Unsplash)
const fallbackImages = [
  { id: 'f1', url: '/assets/restaurant.png', category: 'Food', label: 'The Swad Mahal Kitchen' },
  { id: 'f2', url: '/assets/food-spread.png', category: 'Food', label: 'Authentic Indian Cuisine' },
  { id: 'f3', url: '/assets/room-deluxe.png', category: 'Rooms', label: 'Deluxe Room' },
  { id: 'f4', url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80', category: 'Rooms', label: 'Premium Room' },
  { id: 'f5', url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80', category: 'Rooms', label: 'Suite Room' },
  { id: 'f6', url: '/assets/banquet-catering.png', category: 'Banquets', label: 'Sky Mahal Banquet Setup' },
  { id: 'f7', url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80', category: 'Banquets', label: 'Rani Mahal Grand Setup' },
  { id: 'f8', url: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80', category: 'Indoor Events', label: 'Raj Sabha Conference Hall' },
  { id: 'f9', url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80', category: 'Indoor Events', label: 'wedding reception' },
  { id: 'f10', url: '/assets/outdoor-catering.png', category: 'Outdoor Events', label: 'Event Hosted at External Venue (Catering by Us)' },
  { id: 'f11', url: 'https://images.unsplash.com/photo-1546190255-451a91afc548?auto=format&fit=crop&q=80', category: 'Outdoor Events', label: 'Event Hosted at External Venue (Catering by Us)' },
  { id: 'f12', url: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80', category: 'Outdoor Events', label: 'Event Hosted at External Venue (Catering by Us)' },
  { id: 'f13', url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80', category: 'Side Decoration', label: 'Floral Stage Mandap Design' },
  { id: 'f14', url: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80', category: 'Side Decoration', label: 'Garden Fairy Light Setup' },
  { id: 'f15', url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80', category: 'Food', label: 'Gourmet Plating' },
];

const Gallery = () => {
  const [filter, setFilter] = useState('All');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState(null); // { url, label, category }

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/cms/gallery`);
        const data = response.data;
        // Merge db images with fallbacks (db images first)
        setImages(data.length > 0 ? [...data, ...fallbackImages] : fallbackImages);
      } catch {
        setImages(fallbackImages);
      } finally {
        setLoading(false);
      }
    };
    fetchImages();
  }, [API_BASE_URL]);

  const filtered = filter === 'All' ? images : images.filter(img => img.category === filter);
  const isExternalVenue = (label) => label && label.toLowerCase().includes('external venue');

  return (
    <div className="bg-secondary min-h-screen">

      {/* Hero */}
      <section className="bg-accent pt-32 pb-20 text-white text-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(#c5a059 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
        <div className="relative z-10">
          <p className="text-primary tracking-[0.4em] uppercase text-xs font-bold mb-4">Stories of Luxury</p>
          <h1 className="text-5xl md:text-7xl font-luxury mb-6">Our Gallery</h1>
          <p className="text-gray-300 font-light max-w-xl mx-auto">
            A visual journey through our spaces — from royal banquet halls to starlit garden celebrations.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="py-10 bg-white border-b border-gray-100 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-3">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-7 py-2.5 text-xs font-bold tracking-[1.5px] uppercase transition-all duration-300 rounded-full border ${
                filter === cat
                  ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20'
                  : 'bg-white text-accent border-gray-200 hover:border-primary hover:text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Disclaimer for Outdoor Events */}
      {(filter === 'Outdoor Events' || filter === 'All') && (
        <div className="max-w-7xl mx-auto px-6 pt-8">
          <div className="flex items-start gap-4 bg-primary/5 border border-primary/15 p-5 rounded-sm">
            <Info size={18} className="text-primary shrink-0 mt-0.5" />
            <p className="text-sm text-gray-600 font-light">
              <strong className="text-accent">Note:</strong> Some outdoor event photos are from{' '}
              <span className="text-primary font-semibold">external partner venues</span> (Lotus Garden, Royal Garden).
              Hotel Green provides <strong className="text-accent">catering, decoration & coordination</strong> for these events.
              Venue booking is handled separately.
            </p>
          </div>
        </div>
      )}

      {/* Masonry Grid — Chokhat.in style */}
      <section className="py-12 max-w-7xl mx-auto px-6 pb-24">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24 text-gray-400">
            <p className="text-lg font-light">No images in this category yet.</p>
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            <motion.div
              key={filter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 space-y-5"
            >
              {filtered.map((img, i) => {
                const isExternal = isExternalVenue(img.label);
                // Vary heights for masonry effect
                const heights = ['h-64', 'h-72', 'h-80', 'h-56', 'h-96'];
                const height = heights[i % heights.length];
                return (
                  <motion.div
                    key={img.id || i}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4, delay: i * 0.04 }}
                    onClick={() => setLightbox(img)}
                    className={`relative ${height} group overflow-hidden rounded-sm cursor-pointer break-inside-avoid shadow-md hover:shadow-xl transition-shadow duration-500`}
                  >
                    <img
                      src={img.url}
                      alt={img.label || img.category}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-5">
                      {/* Category chip */}
                      <span className="text-[9px] font-bold uppercase tracking-[2px] text-white bg-primary px-3 py-1 rounded-full self-start mb-3 shadow-lg">
                        {img.category}
                      </span>

                      {/* Label */}
                      {img.label && (
                        <p className="text-white text-xs font-light leading-tight mb-2">
                          {img.label}
                        </p>
                      )}

                      <div className="flex items-center gap-2 text-white/60 text-[10px]">
                        <ZoomIn size={14} /> Click to view
                      </div>
                    </div>

                    {/* External venue badge — always visible */}
                    {isExternal && (
                      <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-accent px-3 py-1 text-[9px] font-bold uppercase tracking-widest shadow-lg flex items-center gap-1.5 rounded-full">
                        <Info size={10} className="text-primary" />
                        External Venue
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        )}
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-6"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full max-h-[90vh] rounded-sm overflow-hidden shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={lightbox.url}
                alt={lightbox.label}
                className="w-full max-h-[80vh] object-contain bg-black"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-md p-5 flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-bold uppercase tracking-[2px] text-primary bg-primary/10 px-3 py-1 rounded-full">
                    {lightbox.category}
                  </span>
                  {lightbox.label && (
                    <p className="text-white text-sm mt-2 font-light">{lightbox.label}</p>
                  )}
                </div>
                <button
                  onClick={() => setLightbox(null)}
                  className="w-10 h-10 bg-white/10 hover:bg-primary text-white rounded-full flex items-center justify-center transition-all"
                >
                  <X size={18} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
