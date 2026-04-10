import { useState, useEffect } from 'react';
import axios from 'axios';

const Gallery = () => {
  const [filter, setFilter] = useState('All');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  const categories = ['All', 'Rooms', 'Food', 'Banquets', 'Outdoor Events', 'Decoration'];

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const fallbackImages = [
    { url: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80&w=800', category: 'Rooms' },
    { url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800', category: 'Food' },
    { url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800', category: 'Banquets' },
    { url: 'https://images.unsplash.com/photo-1544145945-f904253d0c7b?auto=format&fit=crop&q=80&w=800', category: 'Food' },
    { url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800', category: 'Rooms' },
    { url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800', category: 'Decoration' },
  ];

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/cms/gallery`);
        if (response.data && response.data.length > 0) {
          setImages(response.data);
        } else {
          setImages(fallbackImages);
        }
      } catch (error) {
        console.error('Failed to fetch images', error);
        setImages(fallbackImages);
      } finally {
        setLoading(false);
      }
    };
    fetchImages();
  }, [API_BASE_URL]);
  const filteredImages = filter === 'All' ? images : images.filter(img => img.category === filter);

  return (
    <div className="pt-24 min-h-screen bg-secondary">
      {/* Header */}
      <section className="bg-accent py-20 text-white text-center">
        <h1 className="text-5xl font-luxury mb-4" data-aos="fade-down">Visual Journey</h1>
        <p className="text-primary tracking-[0.3em] uppercase text-sm" data-aos="fade-up">Stories of Luxury</p>
      </section>

      {/* Filters */}
      <section className="py-12 flex justify-center flex-wrap gap-4 px-4" data-aos="fade-up">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-8 py-2 rounded-full text-sm font-bold tracking-widest uppercase transition-all duration-300 ${
              filter === cat ? 'bg-primary text-white shadow-lg' : 'bg-white text-accent hover:bg-primary/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* Grid */}
      <section className="pb-20 max-w-7xl mx-auto px-4 min-h-[400px]">
        {loading ? (
          <div className="flex justify-center items-center h-64">
             <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredImages.map((img, i) => (
              <div 
                key={i} 
                className="relative aspect-square overflow-hidden rounded-sm group cursor-pointer shadow-md hover:shadow-2xl transition-all"
                data-aos="zoom-in"
                data-aos-delay={i * 50}
              >
                <img 
                  src={img.url} 
                  alt={img.category} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                  <span className="text-primary text-xs uppercase tracking-[0.2em] font-bold mb-1">{img.category}</span>
                  {img.label && (
                    <p className="text-white text-[10px] italic leading-tight">{img.label}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Gallery;
