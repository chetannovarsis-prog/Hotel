import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, Trash2, X, Loader2, MailOpen, Calendar, Phone, Mail as MailIcon } from 'lucide-react';

const CareerManagement = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const fetchApplications = async () => {
    const token = localStorage.getItem('hotel_admin_token');
    try {
      const response = await axios.get(`${API_BASE_URL}/api/careers`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setApplications(response.data);
    } catch (error) {
      console.error('Failed to fetch applications');
      toast.error('Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchApplications(); }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Delete this application?')) {
      const token = localStorage.getItem('hotel_admin_token');
      try {
        await axios.delete(`${API_BASE_URL}/api/careers/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Application deleted');
        fetchApplications();
      } catch (error) {
        toast.error('Failed to delete');
      }
    }
  };

  const handleUpdateStatus = async (id, status) => {
    const token = localStorage.getItem('hotel_admin_token');
    try {
      await axios.patch(`${API_BASE_URL}/api/careers/${id}`, { status }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success('Status updated');
      fetchApplications();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  return (
    <div className="space-y-10 px-4 md:px-0">
      {/* Header */}
      <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-gray-100">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-luxury-black">Career Applications</h2>
            <p className="text-[10px] text-gray-400 uppercase tracking-[2px] font-bold mt-1">Manage job applications from candidates</p>
          </div>
          <div className="bg-luxury-gold/10 text-luxury-gold px-6 py-3 rounded-full font-bold text-lg whitespace-nowrap">
            {applications.length}
          </div>
        </div>
      </div>

      {/* Applications Table */}
      <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="py-32 flex flex-col items-center justify-center">
            <Loader2 className="animate-spin text-luxury-gold mb-4" size={40} />
            <p className="text-gray-400 text-sm">Loading applications...</p>
          </div>
        ) : applications.length === 0 ? (
          <div className="py-24 text-center">
            <Briefcase className="mx-auto mb-4 text-luxury-gold/30" size={40} />
            <p className="text-gray-400 text-lg font-serif">No applications yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm md:text-base">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-4 md:px-8 py-4 text-left text-[10px] font-bold uppercase tracking-wider text-gray-500">Name</th>
                  <th className="hidden md:table-cell px-8 py-4 text-left text-[10px] font-bold uppercase tracking-wider text-gray-500">Position</th>
                  <th className="hidden lg:table-cell px-8 py-4 text-left text-[10px] font-bold uppercase tracking-wider text-gray-500">Email</th>
                  <th className="hidden md:table-cell px-8 py-4 text-left text-[10px] font-bold uppercase tracking-wider text-gray-500">Date</th>
                  <th className="px-4 md:px-8 py-4 text-left text-[10px] font-bold uppercase tracking-wider text-gray-500">Status</th>
                  <th className="px-4 md:px-8 py-4 text-center text-[10px] font-bold uppercase tracking-wider text-gray-500">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {applications.map((app) => (
                  <motion.tr
                    key={app.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-gray-50/50 transition-colors text-sm"
                  >
                    <td className="px-4 md:px-8 py-4 md:py-6">
                      <div>
                        <p className="font-semibold text-gray-900 text-xs md:text-base">{app.name}</p>
                        <p className="text-xs text-gray-500 md:hidden">{app.phone}</p>
                      </div>
                    </td>
                    <td className="hidden md:table-cell px-8 py-6">
                      <span className="bg-luxury-gold/10 text-luxury-gold px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap">
                        {app.position}
                      </span>
                    </td>
                    <td className="hidden lg:table-cell px-8 py-6">
                      <a href={`mailto:${app.email}`} className="text-primary hover:underline text-sm break-all">
                        {app.email}
                      </a>
                    </td>
                    <td className="hidden md:table-cell px-8 py-6">
                      <p className="text-sm text-gray-600 whitespace-nowrap">
                        {new Date(app.createdAt).toLocaleDateString()}
                      </p>
                    </td>
                    <td className="px-4 md:px-8 py-4 md:py-6">
                      <select
                        value={app.status}
                        onChange={(e) => handleUpdateStatus(app.id, e.target.value)}
                        className={`px-2 md:px-3 py-1.5 rounded-full text-xs md:text-sm font-semibold border-none cursor-pointer whitespace-nowrap ${
                          app.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                          app.status === 'CONTACTED' ? 'bg-blue-100 text-blue-800' :
                          'bg-gray-100 text-gray-800'
                        }`}
                      >
                        <option value="PENDING">Pending</option>
                        <option value="CONTACTED">Contacted</option>
                        <option value="REJECTED">Rejected</option>
                      </select>
                    </td>
                    <td className="px-4 md:px-8 py-4 md:py-6">
                      <div className="flex items-center justify-center gap-1 md:gap-2">
                        <button
                          onClick={() => {
                            setSelectedApp(app);
                            setIsModalOpen(true);
                          }}
                          className="p-1.5 md:p-2 hover:bg-gray-100 rounded-lg transition-colors text-primary"
                          title="View details"
                        >
                          <MailOpen size={16} className="md:w-[18px] md:h-[18px]" />
                        </button>
                        <button
                          onClick={() => handleDelete(app.id)}
                          className="p-1.5 md:p-2 hover:bg-rose-50 rounded-lg transition-colors text-rose-500 hover:text-rose-700"
                          title="Delete"
                        >
                          <Trash2 size={16} className="md:w-[18px] md:h-[18px]" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {isModalOpen && selectedApp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-luxury-black/60 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[2.5rem] w-full max-w-2xl shadow-2xl my-8"
            >
              <div className="px-6 md:px-10 py-6 md:py-8 border-b border-gray-100 flex justify-between items-start md:items-center gap-4">
                <h3 className="text-lg md:text-2xl font-serif font-bold text-luxury-black">Application Details</h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-10 h-10 bg-gray-100 rounded-full flex-shrink-0 flex items-center justify-center text-gray-400 hover:text-luxury-black transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-6 md:p-10 space-y-8 max-h-[70vh] overflow-y-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                  <div>
                    <p className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold mb-2">Full Name</p>
                    <p className="text-base md:text-lg font-semibold text-gray-900">{selectedApp.name}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold mb-2">Position Applied</p>
                    <p className="text-base md:text-lg font-semibold text-luxury-gold">{selectedApp.position}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold mb-2 flex items-center gap-1">
                      <Phone size={12} /> Phone
                    </p>
                    <a href={`tel:${selectedApp.phone}`} className="text-base md:text-lg font-semibold text-primary hover:underline break-all">
                      {selectedApp.phone}
                    </a>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold mb-2 flex items-center gap-1">
                      <MailIcon size={12} /> Email
                    </p>
                    <a href={`mailto:${selectedApp.email}`} className="text-base md:text-lg font-semibold text-primary hover:underline break-all">
                      {selectedApp.email}
                    </a>
                  </div>
                  <div className="md:col-span-2">
                    <p className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold mb-2 flex items-center gap-1">
                      <Calendar size={12} /> Applied On
                    </p>
                    <p className="text-sm text-gray-600">
                      {new Date(selectedApp.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>

                {selectedApp.message && (
                  <div>
                    <p className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold mb-3">Message</p>
                    <div className="bg-gray-50 p-4 md:p-6 rounded-2xl border border-gray-100">
                      <p className="text-gray-700 leading-relaxed text-sm md:text-base">{selectedApp.message}</p>
                    </div>
                  </div>
                )}

                <div className="flex flex-col md:flex-row gap-3 md:gap-4 pt-6 border-t border-gray-100">
                  <a
                    href={`mailto:${selectedApp.email}`}
                    className="flex-1 px-6 py-3 bg-primary text-white rounded-2xl font-bold text-center hover:bg-accent transition-all text-sm md:text-base"
                  >
                    Send Email
                  </a>
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-6 py-3 bg-gray-100 text-gray-900 rounded-2xl font-bold hover:bg-gray-200 transition-all text-sm md:text-base"
                  >
                    Close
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

export default CareerManagement;
