import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  Filter, 
  Mail, 
  Phone, 
  Trash2, 
  CheckCircle,
  Clock,
  ExternalLink,
  Loader2,
  Calendar
} from 'lucide-react';

const EnquiriesManagement = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const fetchEnquiries = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('hotel_admin_token');
      console.log('DEBUG: Fetching enquiries from:', `${API_BASE_URL}/api/enquiries`);
      console.log('DEBUG: Token presence:', !!token);
      
      const response = await axios.get(`${API_BASE_URL}/api/enquiries`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      console.log('DEBUG: Fetch Success:', response.data.length, 'records');
      setEnquiries(response.data);
    } catch (error) {
      console.error('DEBUG: Fetch Enquiries Error:', error.response?.status, error.response?.data?.message || error.message);
      if (error.response?.status === 401) {
        toast.error('Session expired. Please log out and log in again.');
      } else {
        toast.error('Failed to fetch leads');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const handleStatusUpdate = async (id, status) => {
    try {
      const token = localStorage.getItem('hotel_admin_token');
      await axios.patch(`${API_BASE_URL}/api/enquiries/${id}`, { status }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Lead status updated');
      fetchEnquiries();
    } catch (error) {
      toast.error('Update failed');
    }
  };

  const handleDeleteEnquiry = async (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this enquiry?');
    if (!confirmed) {
      return;
    }

    try {
      const token = localStorage.getItem('hotel_admin_token');
      await axios.delete(`${API_BASE_URL}/api/enquiries/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Enquiry deleted');
      fetchEnquiries();
    } catch (error) {
      toast.error('Delete failed');
    }
  };

  const filteredEnquiries = enquiries.filter((enq) => {
    const matchesSearch =
      enq.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      enq.phone.includes(searchTerm) ||
      enq.eventType.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || enq.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-10 pb-10">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
        <div>
          <h2 className="text-2xl font-serif font-bold text-luxury-black">Direct Enquiries</h2>
          <p className="text-[10px] text-gray-400 uppercase tracking-[2px] font-bold mt-1">Manage high-intent luxury leads</p>
        </div>
        
        <div className="flex items-center gap-4 flex-grow max-w-xl">
          <div className="relative flex-grow group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-luxury-gold transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Filter by name, phone or event..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-6 py-4 bg-gray-50 border-transparent focus:bg-white focus:border-luxury-gold/20 rounded-2xl text-sm outline-none transition-all duration-300"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setStatusFilter('ALL')}
              className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-xl border transition-all ${
                statusFilter === 'ALL'
                  ? 'bg-luxury-gold text-white border-luxury-gold'
                  : 'bg-gray-50 text-gray-500 border-transparent hover:bg-white hover:border-luxury-gold/20'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setStatusFilter('PENDING')}
              className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-xl border transition-all ${
                statusFilter === 'PENDING'
                  ? 'bg-luxury-gold text-white border-luxury-gold'
                  : 'bg-gray-50 text-gray-500 border-transparent hover:bg-white hover:border-luxury-gold/20'
              }`}
            >
              Pending
            </button>
            <button
              onClick={() => setStatusFilter('CONTACTED')}
              className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest rounded-xl border transition-all ${
                statusFilter === 'CONTACTED'
                  ? 'bg-emerald-500 text-white border-emerald-500'
                  : 'bg-gray-50 text-gray-500 border-transparent hover:bg-white hover:border-luxury-gold/20'
              }`}
            >
              Contacted
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto p-4">
          <table className="w-full text-left">
            <thead className="text-[10px] uppercase font-bold text-gray-400 tracking-widest border-b border-gray-50">
              <tr>
                <th className="px-8 py-8">Customer Detail</th>
                <th className="px-8 py-8">Experience Type</th>
                <th className="px-8 py-8">Narrative/Message</th>
                <th className="px-8 py-8 text-center">Protocol</th>
                <th className="px-8 py-8 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-8 py-40">
                    <div className="flex flex-col items-center gap-4">
                      <Loader2 className="animate-spin text-luxury-gold" size={40} />
                      <p className="text-luxury-gold font-serif italic tracking-widest text-xs uppercase">Retrieving Leads</p>
                    </div>
                  </td>
                </tr>
              ) : filteredEnquiries.length === 0 ? (
                <tr>
                   <td colSpan="5" className="px-8 py-40 text-center">
                    <div className="w-20 h-20 bg-luxury-gold/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-luxury-gold/10">
                      <Mail size={28} className="text-luxury-gold/30" />
                    </div>
                    <h3 className="text-xl font-serif font-bold text-gray-400">No Active Leads</h3>
                    <p className="text-gray-400 mt-2 text-xs italic font-light tracking-wide">Customer enquiries will appear here in real-time.</p>
                  </td>
                </tr>
              ) : filteredEnquiries.map((enq, index) => (
                <motion.tr 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  key={enq.id} 
                  className="hover:bg-gray-50/50 transition-colors group"
                >
                  <td className="px-8 py-8">
                    <div className="font-bold text-luxury-black text-lg">{enq.name}</div>
                    <div className="flex items-center gap-6 mt-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                      <span className="flex items-center gap-2 hover:text-luxury-gold transition-colors cursor-pointer"><Phone size={14} className="text-luxury-gold/50" /> {enq.phone}</span>
                      {enq.email && <span className="flex items-center gap-2 hover:text-luxury-gold transition-colors cursor-pointer"><Mail size={14} className="text-luxury-gold/50" /> {enq.email}</span>}
                    </div>
                  </td>
                  <td className="px-8 py-8">
                    <div className="flex items-center gap-2 text-xs font-bold text-luxury-gold uppercase tracking-[1px] mb-1">
                      <Calendar size={12} />
                      {enq.eventType}
                    </div>
                    <div className="text-[10px] text-gray-400 font-medium italic">{new Date(enq.createdAt).toLocaleDateString(undefined, { dateStyle: 'long' })}</div>
                  </td>
                  <td className="px-8 py-8">
                    <div className="text-sm text-gray-500 font-light italic max-w-xs line-clamp-2 leading-relaxed" title={enq.message}>
                      "{enq.message}"
                    </div>
                  </td>
                  <td className="px-8 py-8 text-center">
                    <span className={`px-5 py-2 rounded-full text-[9px] font-bold uppercase tracking-[2px] border ${
                      enq.status === 'CONTACTED' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-luxury-gold/5 text-luxury-gold border-luxury-gold/10'
                    }`}>
                      {enq.status}
                    </span>
                  </td>
                  <td className="px-8 py-8 text-right">
                    <div className="flex items-center justify-end gap-3 opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                       {enq.status === 'PENDING' && (
                         <button 
                          onClick={() => handleStatusUpdate(enq.id, 'CONTACTED')}
                          className="w-10 h-10 flex items-center justify-center bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-500 hover:text-white transition-all shadow-sm border border-emerald-100"
                          title="Fulfill Enquiry"
                         >
                           <CheckCircle size={18} />
                         </button>
                       )}
                       <a 
                        href={`https://wa.me/${enq.phone.replace(/[^0-9]/g, '')}`} 
                        target="_blank" 
                        rel="noreferrer"
                        className="w-10 h-10 flex items-center justify-center bg-luxury-gold/5 text-luxury-gold rounded-xl hover:bg-luxury-gold hover:text-white transition-all shadow-sm border border-luxury-gold/10"
                        title="Communicate via WhatsApp"
                       >
                         <ExternalLink size={18} />
                       </a>
                       <button
                        onClick={() => handleDeleteEnquiry(enq.id)}
                        className="w-10 h-10 flex items-center justify-center bg-rose-50 text-rose-400 rounded-xl hover:bg-rose-500 hover:text-white transition-all shadow-sm border border-rose-100"
                        title="Delete enquiry"
                       >
                         <Trash2 size={18} />
                       </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default EnquiriesManagement;
