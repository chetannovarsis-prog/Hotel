import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Image as ImageIcon, X, Loader2 } from 'lucide-react';

const GalleryManagement = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ url: '', category: 'Rooms', label: '' });
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const categories = ['Rooms', 'Food', 'Banquets', 'Outdoor Events', 'Decoration'];

  const fetchGallery = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/cms/gallery`);
      setItems(response.data);
    } catch (error) {
      toast.error('Failed to fetch gallery');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchGallery(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('hotel_admin_token');
    try {
      await axios.post(`${API_BASE_URL}/api/cms/gallery`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Visual asset integrated');
      setIsModalOpen(false);
      setFormData({ url: '', category: 'Rooms', label: '' });
      fetchGallery();
    } catch (error) {
      toast.error('Failed to add asset');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Retire this visual asset?')) {
      const token = localStorage.getItem('hotel_admin_token');
      try {
        await axios.delete(`${API_BASE_URL}/api/cms/gallery/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Asset removed');
        fetchGallery();
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
        <div>
          <h2 className="text-2xl font-serif font-bold text-luxury-black">Imagery Portfolio</h2>
          <p className="text-[10px] text-gray-400 uppercase tracking-[2px] font-bold mt-1">Curate high-end visual experiences</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="btn-gold px-8 py-4 rounded-2xl font-bold flex items-center gap-3"
        >
          <Plus size={20} /> Integrate Asset
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        <AnimatePresence mode="popLayout">
          {loading ? (
            <div className="col-span-full py-40 flex flex-col items-center gap-4">
              <Loader2 className="animate-spin text-luxury-gold" size={40} />
              <p className="text-luxury-gold font-serif italic tracking-widest text-xs uppercase">Loading Assets</p>
            </div>
          ) : items.length === 0 ? (
            <div className="col-span-full py-40 text-center">
              <div className="w-20 h-20 bg-luxury-gold/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-luxury-gold/10">
                <ImageIcon size={28} className="text-luxury-gold/30" />
              </div>
              <h3 className="text-xl font-serif font-bold text-gray-400">Empty Portfolio</h3>
              <p className="text-gray-400 mt-2 text-xs italic font-light tracking-wide">Start by uploading your first high-end visual asset.</p>
            </div>
          ) : items.map((item) => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={item.id} 
              className="relative group aspect-square bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-luxury-gold/10 transition-all duration-700 border border-gray-100"
            >
              <img src={item.url} alt={item.category} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-6">
                <span className="bg-luxury-gold text-[9px] text-white font-bold uppercase tracking-[2px] py-1.5 px-3 rounded-full self-start shadow-lg">
                  {item.category}
                </span>
                <button 
                  onClick={() => handleDelete(item.id)}
                  className="bg-white/10 backdrop-blur-md text-white border border-white/20 p-3 rounded-2xl self-end hover:bg-rose-500 hover:border-rose-500 transition-all duration-300"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-luxury-black/60 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[2.5rem] w-full max-w-md shadow-2xl relative overflow-hidden"
            >
              <div className="flex flex-col h-full max-h-[85vh]">
                <div className="px-10 py-8 border-b border-gray-50 flex justify-between items-center bg-white sticky top-0 z-10">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-luxury-black">New Visual Asset</h3>
                    <p className="text-[10px] text-gray-400 uppercase tracking-[1px] font-bold mt-1">Expand the visual narrative</p>
                  </div>
                  <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:text-luxury-black transition-all">
                    <X size={20} />
                  </button>
                </div>
                <form onSubmit={handleCreate} className="p-10 space-y-8 overflow-y-auto luxury-scroll">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold ml-1">Asset URL</label>
                    <input 
                      type="text" required 
                      className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-luxury-gold/30 outline-none transition-all duration-300 font-mono text-xs" 
                      placeholder="https://images.unsplash.com/..."
                      value={formData.url} onChange={(e) => setFormData({...formData, url: e.target.value})} 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold ml-1">Experience Tier</label>
                    <select 
                      className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-luxury-gold/30 outline-none transition-all appearance-none font-bold uppercase text-[10px] tracking-widest text-gray-600" 
                      value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})}
                    >
                      {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2 pb-4">
                    <label className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold ml-1">Asset Narrative (Optional)</label>
                    <input 
                      type="text" 
                      className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-luxury-gold/30 outline-none transition-all" 
                      placeholder="e.g. Minimalist Suite Terrace"
                      value={formData.label} onChange={(e) => setFormData({...formData, label: e.target.value})} 
                    />
                  </div>
                </form>
                <div className="p-10 pt-0 bg-white border-t border-gray-50 mt-auto">
                  <button type="submit" onClick={handleCreate} className="w-full btn-gold py-5 rounded-2xl font-bold uppercase tracking-[2px] text-xs">
                    Integrate into Portfolio
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GalleryManagement;
