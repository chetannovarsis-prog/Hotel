import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Image as ImageIcon, Video, X, Loader2, Filter } from 'lucide-react';
import LuxurySelect from '../components/LuxurySelect';

const GalleryManagement = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterType, setFilterType] = useState('All');
  const [formData, setFormData] = useState({ url: '', category: 'Rooms', label: '', type: 'image' });
  const [videoFile, setVideoFile] = useState(null);
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const categories = ['Rooms', 'Food', 'Banquets', 'Indoor Events', 'Outdoor Events', 'Side Decoration'];

  const fetchGallery = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/cms/gallery`);
      setItems(response.data);
    } catch (error) {
      console.error('Failed to fetch gallery');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchGallery(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('hotel_admin_token');
    try {
      setSubmitting(true);

      if (formData.type === 'video') {
        if (!videoFile) {
          toast.error('Please choose a video file');
          return;
        }

        const presign = await axios.post(
          `${API_BASE_URL}/api/media/gallery-videos/presign`,
          { contentType: videoFile.type, sizeBytes: videoFile.size },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        await axios.put(presign.data.uploadUrl, videoFile, {
          headers: { 'Content-Type': videoFile.type }
        });

        await axios.post(
          `${API_BASE_URL}/api/media/gallery-videos/complete`,
          { key: presign.data.key, category: formData.category, label: formData.label || null },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        await axios.post(`${API_BASE_URL}/api/cms/gallery`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }

      toast.success('Asset added successfully');
      setIsModalOpen(false);
      setFormData({ url: '', category: 'Rooms', label: '', type: 'image' });
      setVideoFile(null);
      fetchGallery();
    } catch (error) {
      toast.error('Failed to add asset');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this asset?')) {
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

  const filteredItems = filterType === 'All' 
    ? items 
    : items.filter(item => item.type === filterType);

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100">
        <div>
          <h2 className="text-2xl font-serif font-bold text-luxury-black">Media Portfolio</h2>
          <p className="text-[10px] text-gray-400 uppercase tracking-[2px] font-bold mt-1">Manage images and videos</p>
        </div>
        <div className="flex items-center gap-4">
          <LuxurySelect 
            value={filterType}
            onChange={(val) => setFilterType(val)}
            options={[
              { value: 'All', label: 'All Media' },
              { value: 'image', label: 'Images' },
              { value: 'video', label: 'Videos' }
            ]}
          />
          <button 
            onClick={() => setIsModalOpen(true)}
            className="btn-gold px-8 py-3 rounded-2xl font-bold flex items-center gap-2"
          >
            <Plus size={20} /> Add Media
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {loading ? (
            <div className="col-span-full py-40 flex flex-col items-center gap-4">
              <Loader2 className="animate-spin text-luxury-gold" size={40} />
              <p className="text-luxury-gold font-serif italic tracking-widest text-xs uppercase">Loading Media</p>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="col-span-full py-40 text-center">
              <div className="w-20 h-20 bg-luxury-gold/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-luxury-gold/10">
                <ImageIcon size={28} className="text-luxury-gold/30" />
              </div>
              <h3 className="text-xl font-serif font-bold text-gray-400">No Media</h3>
              <p className="text-gray-400 mt-2 text-xs italic font-light tracking-wide">Add your first image or video.</p>
            </div>
          ) : filteredItems.map((item) => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={item.id} 
              className="relative group aspect-square bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-luxury-gold/10 transition-all duration-700 border border-gray-100"
            >
              {item.type === 'video' ? (
                <video 
                  src={item.url} 
                  className="w-full h-full object-cover" 
                  onMouseEnter={e => e.currentTarget.play()}
                  onMouseLeave={e => e.currentTarget.pause()}
                />
              ) : (
                <img src={item.url} alt={item.category} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
              )}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4">
                <div className="flex items-center justify-between">
                  <span className="bg-luxury-gold text-[9px] text-white font-bold uppercase tracking-[1px] py-1.5 px-3 rounded-full shadow-lg flex items-center gap-1">
                    {item.type === 'video' ? <Video size={10} /> : <ImageIcon size={10} />}
                    {item.category}
                  </span>
                </div>
                <button 
                  onClick={() => handleDelete(item.id)}
                  className="bg-white/10 backdrop-blur-md text-white border border-white/20 p-3 rounded-2xl self-end hover:bg-rose-500 hover:border-rose-500 transition-all duration-300"
                >
                  <Trash2 size={16} />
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
              className="bg-white rounded-[2.5rem] w-full max-w-md flex flex-col overflow-hidden shadow-2xl"
            >
                <div className="px-10 py-8 border-b border-gray-50 flex justify-between items-center bg-white">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-luxury-black">Add Media</h3>
                    <p className="text-[10px] text-gray-400 uppercase tracking-[1px] font-bold mt-1">Upload image or video</p>
                  </div>
                  <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:text-luxury-black transition-all">
                    <X size={20} />
                  </button>
                </div>
                <form onSubmit={handleCreate} className="p-10 space-y-8 overflow-y-auto">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold">Media Type</label>
                    <LuxurySelect 
                      value={formData.type}
                      onChange={(val) => {
                        setFormData({ ...formData, type: val });
                        setVideoFile(null);
                      }}
                      options={[
                        { value: 'image', label: 'Image' },
                        { value: 'video', label: 'Video' }
                      ]}
                    />
                  </div>

                  {formData.type === 'video' ? (
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold">Video File (MP4/MOV/WebM)</label>
                      <input
                        type="file"
                        accept="video/*"
                        required
                        className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-luxury-gold/30 outline-none transition-all duration-300 text-xs"
                        onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                      />
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[1px]">
                        Uploads to Cloudflare R2, then converts to MP4 + WebM and generates a thumbnail.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold">URL</label>
                      <input 
                        type="text" required 
                        className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-luxury-gold/30 outline-none transition-all duration-300 font-mono text-xs" 
                        placeholder="https://..."
                        value={formData.url} onChange={(e) => setFormData({...formData, url: e.target.value})} 
                      />
                    </div>
                  )}
                  <LuxurySelect 
                    label="Category"
                    value={formData.category}
                    onChange={(val) => setFormData({...formData, category: val})}
                    options={categories.map(cat => ({ value: cat, label: cat }))}
                  />
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold">Label (Optional)</label>
                    <input 
                      type="text" 
                      className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-luxury-gold/30 outline-none transition-all" 
                      placeholder="e.g. Sunset Banquet"
                      value={formData.label} onChange={(e) => setFormData({...formData, label: e.target.value})} 
                    />
                  </div>
                </form>
                <div className="p-10 pt-0 bg-white border-t border-gray-50">
                  <button
                    type="submit"
                    onClick={handleCreate}
                    disabled={submitting}
                    className="w-full btn-gold py-4 rounded-2xl font-bold uppercase tracking-[2px] text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? 'Uploading...' : 'Add to Portfolio'}
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
    </div>
  );
};

export default GalleryManagement;
