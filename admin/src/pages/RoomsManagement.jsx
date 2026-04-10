import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Edit, 
  Trash2, 
  LayoutGrid, 
  List, 
  X, 
  Loader2, 
  Search, 
  Filter, 
  ChevronRight,
  Wifi,
  Wind,
  Tv,
  Coffee,
  Check
} from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const LuxuryInput = ({ label, ...props }) => (
  <div className="relative group">
    <label className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold mb-2 block transition-colors group-focus-within:text-luxury-gold">
      {label}
    </label>
    <input 
      {...props}
      className="w-full bg-gray-50/50 border border-gray-100 rounded-xl px-4 py-3.5 outline-none transition-all duration-300 focus:bg-white focus:border-luxury-gold/30 focus:ring-4 focus:ring-luxury-gold/5"
    />
  </div>
);

const RoomsManagement = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  
  const initialFormState = {
    name: '',
    type: 'Deluxe',
    description: '',
    price: '',
    size: '',
    occupancy: '',
    features: [],
    images: []
  };

  const [formData, setFormData] = useState(initialFormState);

  const fetchRooms = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/rooms`);
      setRooms(response.data);
    } catch (error) {
      toast.error('Failed to fetch rooms');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleCreateOrUpdate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('hotel_admin_token');
    try {
      if (editingRoom) {
        await axios.put(`${API_BASE_URL}/api/rooms/${editingRoom.id}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Room updated successfully');
      } else {
        await axios.post(`${API_BASE_URL}/api/rooms`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Room published successfully');
      }
      setIsModalOpen(false);
      setEditingRoom(null);
      setFormData(initialFormState);
      fetchRooms();
    } catch (error) {
      toast.error('Operation failed');
    }
  };

  const handleOpenAddModal = () => {
    setEditingRoom(null);
    setFormData(initialFormState);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (room) => {
    setEditingRoom(room);
    setFormData(room);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to retire this room?')) {
      const token = localStorage.getItem('hotel_admin_token');
      try {
        await axios.delete(`${API_BASE_URL}/api/rooms/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Room deleted');
        fetchRooms();
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  const filteredRooms = rooms.filter(room => {
    const matchesSearch = room.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'All' || room.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-10">
      {/* Top Action Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100">
        <div className="flex items-center gap-4 flex-grow max-w-2xl">
          <div className="relative flex-grow group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-luxury-gold transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search by collection name..."
              className="w-full bg-gray-50 border-transparent focus:bg-white focus:border-luxury-gold/20 rounded-2xl pl-14 pr-6 py-4 text-sm outline-none transition-all duration-300"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-gray-400" />
            <select 
              className="bg-gray-50 border-transparent rounded-2xl px-6 py-4 text-sm font-semibold outline-none focus:bg-white focus:border-luxury-gold/20 cursor-pointer"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
            >
              <option value="All">All Categories</option>
              <option value="Deluxe">Deluxe Room</option>
              <option value="Premium">Premium Room</option>
              <option value="Suite">Luxury Suite</option>
            </select>
          </div>
        </div>

        <button 
          onClick={handleOpenAddModal}
          className="btn-gold px-10 py-4 rounded-2xl font-bold flex items-center gap-3 whitespace-nowrap"
        >
          <Plus size={22} className="text-white" />
          Publish New Room
        </button>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {loading ? (
            <div className="col-span-full py-40 flex flex-col items-center gap-4">
              <Loader2 className="animate-spin text-luxury-gold" size={48} />
              <p className="text-luxury-gold font-serif italic tracking-widest uppercase text-xs">Loading Collections</p>
            </div>
          ) : filteredRooms.length === 0 ? (
            <div className="col-span-full py-40 text-center">
              <div className="w-24 h-24 bg-luxury-gold/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-luxury-gold/10">
                <Bed size={32} className="text-luxury-gold/30" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-gray-400">No Collections Found</h3>
              <p className="text-gray-400 mt-2 text-sm italic">Try adjusting your filters or search terms.</p>
            </div>
          ) : filteredRooms.map((room) => (
            <motion.div 
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              key={room.id} 
              className="group bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-luxury-gold/5 transition-all duration-700"
            >
              <div className="h-72 relative overflow-hidden">
                <img 
                  src={room.images[0] || 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&q=80&w=800'} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out" 
                  alt={room.name} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                
                {/* Glassmorphism Badge */}
                <div className="absolute top-6 right-6 glass px-5 py-2 rounded-full shadow-lg">
                  <span className="text-sm font-bold text-luxury-gold">₹{room.price}</span>
                  <span className="text-[10px] text-gray-500 font-medium ml-1">/ NIGHT</span>
                </div>

                <div className="absolute bottom-6 left-6 right-6">
                  <p className="text-[10px] text-luxury-gold font-bold uppercase tracking-[0.2em] mb-1">{room.type}</p>
                  <h3 className="text-2xl font-serif font-bold text-white leading-tight">{room.name}</h3>
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-center gap-6 mb-8 text-gray-400">
                  <div className="flex items-center gap-2">
                    <Wifi size={14} className="text-luxury-gold" />
                    <span className="text-xs font-semibold">{room.size} sq.ft</span>
                  </div>
                  <div className="flex items-center gap-2 font-medium">
                    <Check size={14} className="text-luxury-gold" />
                    <span className="text-xs truncate">{room.occupancy}</span>
                  </div>
                </div>

                <p className="text-sm text-gray-400 font-light italic leading-relaxed line-clamp-2 mb-8 h-10">
                  {room.description}
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                  <button 
                    onClick={() => handleOpenEditModal(room)}
                    className="flex items-center gap-2 text-sm font-bold text-luxury-black hover:text-luxury-gold transition-colors group/btn"
                  >
                    <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover/btn:bg-luxury-gold/10 transition-colors">
                      <Edit size={16} />
                    </div>
                    Manage Room
                  </button>
                  <button 
                    onClick={() => handleDelete(room.id)}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-rose-300 hover:text-rose-500 hover:bg-rose-50 transition-all duration-300"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Redesigned Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-luxury-black/60 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              className="bg-white rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl relative"
            >
              <div className="flex flex-col h-full">
                {/* Modal Header */}
                <div className="px-10 py-8 border-b border-gray-50 flex justify-between items-center sticky top-0 bg-white z-10">
                  <div>
                    <h3 className="text-3xl font-serif font-bold text-luxury-black">{editingRoom ? 'Evolve Collection' : 'Compose New Room'}</h3>
                    <p className="text-[10px] text-gray-400 uppercase tracking-[2px] font-bold mt-1">Design the luxury experience</p>
                  </div>
                  <button 
                    onClick={() => setIsModalOpen(false)} 
                    className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:text-luxury-black hover:bg-gray-100 transition-all active:scale-95"
                  >
                    <X size={24} />
                  </button>
                </div>
                
                <form onSubmit={handleCreateOrUpdate} className="flex-grow overflow-y-auto p-10 space-y-12 luxury-scroll">
                  {/* Section 1: Basic Info */}
                  <div className="space-y-8">
                    <div className="flex items-center gap-4">
                      <span className="w-8 h-8 rounded-full bg-luxury-gold/10 text-luxury-gold flex items-center justify-center font-bold text-xs ring-8 ring-luxury-gold/5">01</span>
                      <h4 className="text-sm font-bold uppercase tracking-[2px] text-luxury-black">Refinement & Identity</h4>
                      <div className="h-[1px] bg-gray-100 flex-grow ml-4"></div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <LuxuryInput 
                        label="Collection Name"
                        placeholder="e.g. Imperial Heritage Suite"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                      />
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold mb-2 block">Room Tier</label>
                        <select 
                          className="w-full bg-gray-50/50 border border-gray-100 rounded-xl px-4 py-4 outline-none transition-all focus:bg-white focus:border-luxury-gold/30 appearance-none font-medium"
                          value={formData.type}
                          onChange={(e) => setFormData({...formData, type: e.target.value})}
                        >
                          <option value="Deluxe">Deluxe Room</option>
                          <option value="Premium">Premium Room</option>
                          <option value="Suite">Luxury Suite</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold mb-2 block">Narrative Description</label>
                      <textarea 
                        required rows="4"
                        className="w-full bg-gray-50/50 border border-gray-100 rounded-xl px-5 py-5 outline-none transition-all duration-300 focus:bg-white focus:border-luxury-gold/30 focus:ring-4 focus:ring-luxury-gold/5 resize-none italic font-light text-gray-600"
                        placeholder="Craft a journey for your guests..."
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                      />
                    </div>
                  </div>

                  {/* Section 2: Pricing & Scale */}
                  <div className="space-y-8">
                    <div className="flex items-center gap-4">
                      <span className="w-8 h-8 rounded-full bg-luxury-gold/10 text-luxury-gold flex items-center justify-center font-bold text-xs ring-8 ring-luxury-gold/5">02</span>
                      <h4 className="text-sm font-bold uppercase tracking-[2px] text-luxury-black">Pricing & Scale</h4>
                      <div className="h-[1px] bg-gray-100 flex-grow ml-4"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                      <LuxuryInput 
                        label="Investment / Night"
                        type="number"
                        placeholder="5000"
                        value={formData.price}
                        onChange={(e) => setFormData({...formData, price: e.target.value})}
                        required
                      />
                      <LuxuryInput 
                        label="Dimension (sq.ft)"
                        placeholder="450"
                        value={formData.size}
                        onChange={(e) => setFormData({...formData, size: e.target.value})}
                        required
                      />
                      <LuxuryInput 
                        label="Guest Capacity"
                        placeholder="2 Adults, 1 Child"
                        value={formData.occupancy}
                        onChange={(e) => setFormData({...formData, occupancy: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  {/* Section 3: Curated Features */}
                  <div className="space-y-8">
                    <div className="flex items-center gap-4">
                      <span className="w-8 h-8 rounded-full bg-luxury-gold/10 text-luxury-gold flex items-center justify-center font-bold text-xs ring-8 ring-luxury-gold/5">03</span>
                      <h4 className="text-sm font-bold uppercase tracking-[2px] text-luxury-black">Curated Features</h4>
                      <div className="h-[1px] bg-gray-100 flex-grow ml-4"></div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {['Free WiFi', 'Air Conditioning', 'Flat Screen TV', 'Mini Bar', 'Safe Box', 'Room Service', 'Coffee Maker', 'Mountain View', 'Private Balcony', 'Butler Service', 'Spa Access'].map((feature) => {
                        const isSelected = formData.features.includes(feature);
                        return (
                          <button
                            key={feature}
                            type="button"
                            onClick={() => {
                              const newFeatures = isSelected 
                                ? formData.features.filter(f => f !== feature)
                                : [...formData.features, feature];
                              setFormData({...formData, features: newFeatures});
                            }}
                            className={`px-5 py-3 rounded-full text-[11px] font-bold uppercase tracking-[1px] transition-all duration-300 flex items-center gap-2 ${
                              isSelected 
                                ? 'bg-luxury-gold text-white shadow-lg shadow-luxury-gold/20 ring-4 ring-luxury-gold/5' 
                                : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                            }`}
                          >
                            {isSelected ? <Check size={14} /> : <Plus size={14} />}
                            {feature}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Section 4: Imagery */}
                  <div className="space-y-8 pb-10">
                    <div className="flex items-center gap-4">
                      <span className="w-8 h-8 rounded-full bg-luxury-gold/10 text-luxury-gold flex items-center justify-center font-bold text-xs ring-8 ring-luxury-gold/5">04</span>
                      <h4 className="text-sm font-bold uppercase tracking-[2px] text-luxury-black">Imagery Portfolio</h4>
                      <div className="h-[1px] bg-gray-100 flex-grow ml-4"></div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold mb-2 block">Premium Image Links (comma separated)</label>
                      <textarea 
                        rows="3"
                        className="w-full bg-gray-50/50 border border-transparent rounded-2xl px-5 py-5 font-mono text-xs outline-none transition-all duration-300 focus:bg-white focus:border-luxury-gold/30 shadow-inner"
                        placeholder="https://images.unsplash.com/..."
                        value={formData.images.join(', ')}
                        onChange={(e) => setFormData({...formData, images: e.target.value.split(',').map(s => s.trim())})}
                      />
                      <p className="text-[10px] text-luxury-gold font-bold italic tracking-wider">Provide high-resolution visual stories.</p>
                    </div>
                  </div>
                </form>

                {/* Submit Button Area - PERSISTENT FOOTER */}
                <div className="px-10 py-6 border-t border-gray-50 bg-white flex gap-4">
                  <button 
                    onClick={handleCreateOrUpdate}
                    type="button"
                    className="flex-grow btn-gold py-5 rounded-2xl font-bold uppercase tracking-[2px] text-sm"
                  >
                    {editingRoom ? 'Commit Changes' : 'Publish Collection'}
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

export default RoomsManagement;
