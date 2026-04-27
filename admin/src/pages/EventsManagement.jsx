import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Calendar, MapPin, Tag, X, Loader2, Info, Users } from 'lucide-react';
import LuxurySelect from '../components/LuxurySelect';

const EventsManagement = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    type: 'WEDDING',
    description: '',
    venues: '',
    capacity: '',
    images: ''
  });
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const fetchEvents = async () => {
    try {
      console.log('DEBUG: Fetching events from:', `${API_BASE_URL}/api/events`);
      const response = await axios.get(`${API_BASE_URL}/api/events`);
      console.log('DEBUG: Fetch events success:', response.data.length, 'records');
      setEvents(response.data);
    } catch (error) {
      console.error('DEBUG: Fetch Events Error:', error.response?.status, error.response?.data?.message || error.message);
      toast.error('Failed to fetch event types');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchEvents(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('hotel_admin_token');
    try {
      const data = {
        ...formData,
        venues: formData.venues.split(',').map(s => s.trim()),
        images: formData.images.split(',').map(s => s.trim())
      };
      await axios.post(`${API_BASE_URL}/api/events`, data, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Grand event type integrated');
      setIsModalOpen(false);
      setFormData({ title: '', type: 'WEDDING', description: '', venues: '', capacity: '', images: '' });
      fetchEvents();
    } catch (error) {
      toast.error('Integration failed');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Retire this grand event type?')) {
      const token = localStorage.getItem('hotel_admin_token');
      try {
        await axios.delete(`${API_BASE_URL}/api/events/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Event type removed');
        fetchEvents();
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  return (
    <div className="space-y-10 pb-10 px-4 md:px-0">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white p-6 md:p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
        <div>
          <h2 className="text-xl md:text-2xl font-serif font-bold text-luxury-black">Grand Events Portfolio</h2>
          <p className="text-[10px] text-gray-400 uppercase tracking-[2px] font-bold mt-1">Design bespoke wedding & meeting experiences</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="btn-gold px-6 md:px-8 py-3 md:py-4 rounded-2xl font-bold flex items-center gap-2 md:gap-3 text-sm md:text-base whitespace-nowrap"
        >
          <Plus size={18} className="md:w-5 md:h-5" /> Define Event Type
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm md:text-base">
            <thead className="text-[10px] uppercase font-bold text-gray-400 tracking-widest border-b border-gray-50">
              <tr>
                <th className="px-4 md:px-8 py-6 md:py-8">Event Identity</th>
                <th className="hidden md:table-cell px-8 py-8 text-center">Protocol Tier / Capacity</th>
                <th className="hidden lg:table-cell px-8 py-8">Assigned Venues</th>
                <th className="px-4 md:px-8 py-6 md:py-8 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr>
                  <td colSpan="4" className="px-6 md:px-8 py-20 md:py-40 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <Loader2 className="animate-spin text-luxury-gold" size={40} />
                      <p className="text-luxury-gold font-serif italic tracking-widest text-xs uppercase">Loading Portfolios</p>
                    </div>
                  </td>
                </tr>
              ) : events.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 md:px-8 py-20 md:py-40 text-center">
                    <div className="w-20 h-20 bg-luxury-gold/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-luxury-gold/10">
                      <Calendar size={28} className="text-luxury-gold/30" />
                    </div>
                    <h3 className="text-lg md:text-xl font-serif font-bold text-gray-400">No Event Types Defined</h3>
                    <p className="text-gray-400 mt-2 text-xs italic font-light tracking-wide px-4">Establish types for weddings and corporate gatherings here.</p>
                  </td>
                </tr>
              ) : events.map((event, index) => (
                <motion.tr 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={event.id} 
                  className="hover:bg-gray-50/50 transition-colors group"
                >
                  <td className="px-4 md:px-8 py-4 md:py-8">
                    <div className="font-bold text-luxury-black text-sm md:text-lg">{event.title}</div>
                    <div className="text-[10px] text-gray-400 font-medium italic mt-1 max-w-sm line-clamp-1">{event.description}</div>
                  </td>
                  <td className="hidden md:table-cell px-8 py-8 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <span className="px-4 py-1.5 bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/20 rounded-full text-[9px] font-bold uppercase tracking-[2px]">
                        {event.type}
                      </span>
                      {event.capacity && (
                        <div className="flex items-center gap-1.5 text-gray-400">
                          <Users size={10} className="text-luxury-gold" />
                          <span className="text-[10px] font-semibold">{event.capacity}</span>
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="hidden lg:table-cell px-8 py-8">
                    <div className="flex flex-wrap gap-2 max-w-xs">
                      {event.venues.map((v, i) => (
                        <span key={i} className="text-[10px] font-semibold text-gray-500 bg-gray-50 px-3 py-1 rounded-lg border border-gray-100 flex items-center gap-1.5 whitespace-nowrap">
                          <MapPin size={10} className="text-luxury-gold" /> {v}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 md:px-8 py-4 md:py-8 text-right">
                    <button 
                      onClick={() => handleDelete(event.id)} 
                      className="w-8 md:w-10 h-8 md:h-10 flex items-center justify-center text-rose-300 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all duration-300 opacity-40 group-hover:opacity-100"
                    >
                      <Trash2 size={16} className="md:w-[18px] md:h-[18px]" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-luxury-black/60 backdrop-blur-md overflow-y-auto">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[2.5rem] w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl relative my-8"
            >
                <div className="px-6 md:px-10 py-6 md:py-8 border-b border-gray-50 flex justify-between items-start md:items-center gap-4 bg-white sticky top-0 z-10">
                  <div>
                    <h3 className="text-lg md:text-2xl font-serif font-bold text-luxury-black">Refine Event Protocol</h3>
                    <p className="text-[10px] text-gray-400 uppercase tracking-[1px] font-bold mt-1">Design the experience parameters</p>
                  </div>
                  <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 bg-gray-50 rounded-full flex-shrink-0 flex items-center justify-center text-gray-400 hover:text-luxury-black transition-all">
                    <X size={20} />
                  </button>
                </div>
                <form onSubmit={handleCreate} className="p-6 md:p-10 space-y-6 md:space-y-8 overflow-y-auto luxury-scroll flex-grow">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold ml-1">Event Narrative Title</label>
                    <input 
                      type="text" required
                      className="w-full px-4 md:px-5 py-3 md:py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-luxury-gold/30 outline-none transition-all duration-300 font-serif text-base md:text-lg font-bold"
                      placeholder="e.g. Imperial Wedding Gala"
                      value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})}
                    />
                  </div>
                  
                  <LuxurySelect 
                    label="Protocol Category"
                    options={[
                      { value: 'WEDDING', label: 'Wedding' },
                      { value: 'MEETING', label: 'Meeting' },
                      { value: 'CELEBRATION', label: 'Celebration' }
                    ]}
                    value={formData.type}
                    onChange={(val) => setFormData({...formData, type: val})}
                  />

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold ml-1">Guest Capacity</label>
                    <input 
                      type="text" placeholder="e.g. 100-300 Guests" 
                      className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-luxury-gold/30 outline-none transition-all duration-300 font-serif text-sm font-bold"
                      value={formData.capacity} onChange={(e) => setFormData({...formData, capacity: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold ml-1">Identity Description</label>
                    <textarea 
                      placeholder="Brief architectural overview of the experience..." 
                      className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-luxury-gold/30 outline-none transition-all resize-none italic font-light text-sm text-gray-600"
                      rows="3"
                      value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold ml-1">Designated Venues (Comma Separated)</label>
                    <input 
                      type="text" placeholder="Sky View Hall, Royal Courtyard..." 
                      className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-luxury-gold/30 outline-none transition-all text-xs font-semibold"
                      value={formData.venues} onChange={(e) => setFormData({...formData, venues: e.target.value})}
                    />
                    <div className="flex items-center gap-2 text-luxury-gold ml-1 mt-2">
                      <Info size={12} />
                      <p className="text-[9px] font-bold uppercase tracking-wider italic">Enter spaces where this event occurs.</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold ml-1">Experience Imagery (Comma Separated URLs)</label>
                    <input 
                      type="text" placeholder="https://unsplash.com/..." 
                      className="w-full px-4 md:px-5 py-3 md:py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-luxury-gold/30 outline-none transition-all font-mono text-xs"
                      value={formData.images} onChange={(e) => setFormData({...formData, images: e.target.value})}
                    />
                  </div>
                </form>

                <div className="px-6 md:px-10 py-4 md:py-6 border-t border-gray-50 bg-white sticky bottom-0">
                   <button type="submit" onClick={handleCreate} className="w-full btn-gold py-4 md:py-5 rounded-2xl font-bold uppercase tracking-[2px] text-xs md:text-sm">
                    Establish Event Protocol
                  </button>
                </div>
              </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default EventsManagement;
