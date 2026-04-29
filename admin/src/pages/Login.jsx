import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { Lock, Mail, Eye, EyeOff, Loader2, ShieldCheck } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberSession, setRememberSession] = useState(true);
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await axios.post(`${API_BASE_URL}/api/auth/login`, {
        email,
        password,
        rememberSession
      });
      
      localStorage.setItem('hotel_admin_token', response.data.token);
      localStorage.setItem('hotel_admin_user', JSON.stringify(response.data.user));
      
      toast.success(`Welcome back, ${response.data.user.name}!`);
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Authentication failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F6F2] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[50vw] h-[50vh] bg-luxury-gold/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vh] bg-luxury-gold/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-xl w-full relative z-10"
      >
        <div className="bg-white rounded-[3rem] shadow-2xl shadow-luxury-gold/5 border border-gray-100 overflow-hidden">
          <div className="bg-[#111] p-12 text-center text-white relative">
            <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="w-16 h-16 bg-luxury-gold mx-auto mb-6 flex items-center justify-center rounded-2xl shadow-lg shadow-luxury-gold/20"
            >
              <span className="text-3xl font-serif font-bold">G</span>
            </motion.div>
            <h2 className="text-3xl font-serif font-bold tracking-widest uppercase">Admin Portal</h2>
            <p className="text-luxury-gold mt-2 text-[10px] font-bold uppercase tracking-[0.3em]">Management Suite v2.0</p>
            
            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
          </div>
          
          <form onSubmit={handleLogin} className="p-12 md:p-16 space-y-10">
            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-[2px] text-gray-400 ml-1">Identity Access</label>
              <div className="relative group">
                <Mail className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-luxury-gold transition-colors" size={20} />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-16 pr-6 py-5 bg-gray-50 border border-transparent focus:bg-white focus:border-luxury-gold/30 outline-none rounded-2xl transition-all duration-300 shadow-sm focus:shadow-luxury-gold/5"
                  placeholder="admin@hotelgreen.com"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-[2px] text-gray-400 ml-1">Secure Protocol</label>
              <div className="relative group">
                <Lock className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-luxury-gold transition-colors" size={20} />
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-16 pr-16 py-5 bg-gray-50 border border-transparent focus:bg-white focus:border-luxury-gold/30 outline-none rounded-2xl transition-all duration-300 shadow-sm focus:shadow-luxury-gold/5"
                  placeholder="••••••••"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300 hover:text-luxury-gold transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-semibold">
              <label className="flex items-center space-x-3 text-gray-500 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={rememberSession}
                  onChange={(e) => setRememberSession(e.target.checked)}
                  className="w-5 h-5 rounded-lg accent-luxury-gold border-gray-200"
                />
                <span className="group-hover:text-luxury-black transition-colors">Maintain Session</span>
              </label>
              <button type="button" className="text-luxury-gold hover:text-luxury-black transition-colors uppercase tracking-wider text-[10px] font-bold">Forgot Access?</button>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full btn-gold py-6 rounded-2xl font-bold tracking-[3px] uppercase text-xs flex items-center justify-center gap-4 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                <>
                  <ShieldCheck size={18} />
                  Authenticate Access
                </>
              )}
            </button>
          </form>

          <div className="p-8 bg-gray-50 text-center border-t border-gray-100">
            <p className="text-[9px] text-gray-400 uppercase tracking-[2px] font-bold leading-relaxed">
              Proprietary Management System <br />
              <span className="text-luxury-gold/60">Authorized Personnel Only</span>
            </p>
          </div>
        </div>
        
        <p className="text-center mt-10 text-[10px] text-gray-400 font-bold uppercase tracking-[3px] italic">
          Hotel Green & Resorts Portfolio
        </p>
      </motion.div>
    </div>
  );
};

export default Login;
