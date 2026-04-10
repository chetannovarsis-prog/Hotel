import { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit, FileText, X, Loader2, TrendingUp } from 'lucide-react';

const BlogManagement = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  
  const initialFormState = {
    title: '',
    content: '',
    image: '',
    seoTitle: '',
    seoDesc: '',
    author: 'Admin'
  };

  const [formData, setFormData] = useState(initialFormState);
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const fetchBlogs = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/api/cms/blogs`);
      setBlogs(response.data);
    } catch (error) {
      toast.error('Failed to fetch articles');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBlogs(); }, []);

  const handleOpenModal = (blog = null) => {
    if (blog) {
      setEditingBlog(blog);
      setFormData({
        title: blog.title,
        content: blog.content,
        image: blog.image,
        seoTitle: blog.seoTitle || '',
        seoDesc: blog.seoDesc || '',
        author: blog.author || 'Admin'
      });
    } else {
      setEditingBlog(null);
      setFormData(initialFormState);
    }
    setIsModalOpen(true);
  };

  const handleCreateOrUpdate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('hotel_admin_token');
    try {
      if (editingBlog) {
        await axios.patch(`${API_BASE_URL}/api/cms/blogs/${editingBlog.id}`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Insight updated successfully');
      } else {
        await axios.post(`${API_BASE_URL}/api/cms/blogs`, formData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('New luxury insight published');
      }
      setIsModalOpen(false);
      fetchBlogs();
    } catch (error) {
      toast.error(editingBlog ? 'Failed to update article' : 'Failed to publish article');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to retire this luxury insight? This action cannot be undone.')) {
      const token = localStorage.getItem('hotel_admin_token');
      try {
        await axios.delete(`${API_BASE_URL}/api/cms/blogs/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Narrative removed from portfolio');
        fetchBlogs();
      } catch (error) {
        toast.error('Failed to delete article');
      }
    }
  };

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-between bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
        <div>
          <h2 className="text-2xl font-serif font-bold text-luxury-black">Luxury Insights</h2>
          <p className="text-[10px] text-gray-400 uppercase tracking-[2px] font-bold mt-1">Curate lifestyle & culinary narratives</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="btn-gold px-8 py-4 rounded-2xl font-bold flex items-center gap-3"
        >
          <Plus size={20} /> Compose Insight
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <AnimatePresence mode="popLayout">
          {loading ? (
            <div className="col-span-full py-40 flex flex-col items-center gap-4">
              <Loader2 className="animate-spin text-luxury-gold" size={40} />
              <p className="text-luxury-gold font-serif italic tracking-widest text-xs uppercase">Loading Narratives</p>
            </div>
          ) : blogs.length === 0 ? (
            <div className="col-span-full py-40 text-center">
              <div className="w-20 h-20 bg-luxury-gold/5 rounded-full flex items-center justify-center mx-auto mb-6 border border-luxury-gold/10">
                <FileText size={28} className="text-luxury-gold/30" />
              </div>
              <h3 className="text-xl font-serif font-bold text-gray-400">No Insights Yet</h3>
              <p className="text-gray-400 mt-2 text-xs italic font-light tracking-wide">Start writing your first luxury narrative today.</p>
            </div>
          ) : blogs.map((blog) => (
            <motion.div 
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              key={blog.id} 
              className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden group hover:shadow-2xl hover:shadow-luxury-gold/5 transition-all duration-700 flex flex-col h-full"
            >
              <div className="h-64 relative overflow-hidden">
                 <img src={blog.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={blog.title} />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                 <div className="absolute bottom-6 left-8">
                   <div className="bg-luxury-gold text-white px-3 py-1 text-[9px] font-bold rounded-full uppercase tracking-[2px] mb-2 inline-block">
                     Insight
                   </div>
                   <h3 className="text-2xl font-serif font-bold text-white leading-tight">{blog.title}</h3>
                 </div>
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <p className="text-sm text-gray-400 font-light italic leading-relaxed line-clamp-3 mb-8">
                  {blog.content}
                </p>
                <div className="mt-auto flex items-center justify-between pt-6 border-t border-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-luxury-gold/10 text-luxury-gold flex items-center justify-center text-[10px] font-bold border border-luxury-gold/10">
                      {blog.author?.[0] || 'A'}
                    </div>
                    <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">By {blog.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleOpenModal(blog)}
                      className="p-2.5 text-gray-400 hover:text-luxury-gold hover:bg-luxury-gold/5 rounded-xl transition-all"
                    >
                      <Edit size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(blog.id)} 
                      className="p-2.5 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-luxury-black/60 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-[2.5rem] w-full max-w-3xl max-h-[90vh] overflow-hidden shadow-2xl relative"
            >
              <div className="flex flex-col h-full">
                <div className="px-10 py-8 border-b border-gray-50 flex justify-between items-center bg-white sticky top-0 z-10">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-luxury-black">
                      {editingBlog ? 'Refine Narrative' : 'Compose New Insight'}
                    </h3>
                    <p className="text-[10px] text-gray-400 uppercase tracking-[2px] font-bold mt-1">
                      {editingBlog ? 'Updating the visual story' : 'Designing a lifestyle narrative'}
                    </p>
                  </div>
                  <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:text-luxury-black transition-all">
                    <X size={20} />
                  </button>
                </div>
                
                <form onSubmit={handleCreateOrUpdate} className="flex-grow overflow-y-auto p-10 space-y-10 luxury-scroll">
                  <div className="space-y-8">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold ml-1">Narrative Title</label>
                      <input 
                        type="text" required
                        className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-luxury-gold/30 outline-none transition-all duration-300 font-serif text-lg font-bold"
                        placeholder="e.g. The Art of Sunset Dining"
                        value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold ml-1">Fluid Content</label>
                      <textarea 
                        required rows="8"
                        className="w-full px-6 py-5 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-luxury-gold/30 outline-none transition-all duration-300 text-sm font-light italic text-gray-600 resize-none leading-relaxed"
                        placeholder="Begin your story..."
                        value={formData.content} onChange={(e) => setFormData({...formData, content: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[2px] text-gray-400 font-bold ml-1">Cover Image Portrait URL</label>
                      <input 
                        type="text" required
                        className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-luxury-gold/30 outline-none transition-all duration-300 font-mono text-xs"
                        placeholder="https://images.unsplash.com/..."
                        value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="p-8 bg-[#F8F6F2] rounded-3xl space-y-6">
                    <div className="flex items-center gap-3">
                       <TrendingUp size={16} className="text-luxury-gold" />
                       <h4 className="text-[10px] font-bold uppercase tracking-[2px] text-luxury-black">Visibility Optimization (SEO)</h4>
                    </div>
                    <div className="grid grid-cols-1 gap-6">
                      <input 
                        type="text" placeholder="Algorithm Headline (SEO Title)" 
                        className="w-full px-5 py-3.5 bg-white rounded-xl border border-gray-100 text-xs focus:border-luxury-gold/30 outline-none"
                        value={formData.seoTitle} onChange={(e) => setFormData({...formData, seoTitle: e.target.value})}
                      />
                      <textarea 
                        placeholder="Meta Narrative (Description)" rows="2"
                        className="w-full px-5 py-3.5 bg-white rounded-xl border border-gray-100 text-xs focus:border-luxury-gold/30 outline-none resize-none"
                        value={formData.seoDesc} onChange={(e) => setFormData({...formData, seoDesc: e.target.value})}
                      />
                    </div>
                  </div>
                </form>

                <div className="px-10 py-6 border-t border-gray-50 bg-white">
                  <button 
                    type="submit" 
                    onClick={handleCreateOrUpdate}
                    className="w-full btn-gold py-5 rounded-2xl font-bold uppercase tracking-[2px] text-xs"
                  >
                    {editingBlog ? 'Commit Narrative Changes' : 'Release Final Narrative'}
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

export default BlogManagement;
