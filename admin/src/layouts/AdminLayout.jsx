import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Image as ImageIcon, 
  FileText, 
  MessageSquare, 
  Briefcase,
  LogOut,
  Bell,
  Search,
  ChevronRight
} from 'lucide-react';
import { useState } from 'react';

const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  const menuItems = [
    { name: 'Dashboard', path: '/', icon: <LayoutDashboard size={22} /> },
    { name: 'Gallery', path: '/gallery', icon: <ImageIcon size={22} /> },
    { name: 'Blogs', path: '/blogs', icon: <FileText size={22} /> },
    { name: 'Enquiries', path: '/enquiries', icon: <MessageSquare size={22} /> },
    { name: 'Careers', path: '/careers', icon: <Briefcase size={22} /> },
  ];

  const handleLogout = () => {
    localStorage.removeItem('hotel_admin_token');
    localStorage.removeItem('hotel_admin_user');
    navigate('/login');
  };

  const user = JSON.parse(localStorage.getItem('hotel_admin_user') || '{"name": "Admin", "role": "Super Admin"}');

  return (
    <div className="flex min-h-screen bg-[#F8F6F2]">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-[#111] text-white transition-transform duration-500 ease-in-out lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Logo Section */}
          <div className="px-6 md:px-8 py-8 md:py-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-luxury-gold flex items-center justify-center rounded-lg shadow-lg shadow-luxury-gold/20">
                <span className="text-xl font-serif font-bold text-white">G</span>
              </div>
              <div className="min-w-0">
                <h1 className="text-base md:text-lg font-serif font-bold tracking-[0.1em] truncate">HOTEL GREEN</h1>
                <p className="text-[10px] uppercase tracking-[0.2em] text-luxury-gold font-medium">Luxe Management</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-grow px-3 md:px-4 mt-4 space-y-2 overflow-y-auto">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => window.innerWidth < 1024 && setIsSidebarOpen(false)}
                  className={`group relative flex items-center justify-between px-4 md:px-6 py-3 md:py-4 rounded-xl transition-all duration-500 ${
                    isActive 
                      ? 'sidebar-active text-white' 
                      : 'text-gray-500 hover:text-luxury-gold hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3 md:gap-4 min-w-0">
                    <span className={`transition-colors duration-500 flex-shrink-0 ${isActive ? 'text-luxury-gold' : 'group-hover:text-luxury-gold'}`}>
                      {item.icon}
                    </span>
                    <span className="text-sm md:text-[15px] font-medium tracking-wide truncate">{item.name}</span>
                  </div>
                  {isActive && (
                    <motion.div layoutId="active" className="text-luxury-gold flex-shrink-0">
                      <ChevronRight size={16} />
                    </motion.div>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* User Section */}
          <div className="p-4 md:p-6 border-t border-white/5 bg-white/[0.02]">
            <div className="flex items-center gap-3 md:gap-4 px-3 md:px-4 py-3 md:py-4 rounded-2xl bg-white/[0.03] min-w-0">
              <div className="w-9 md:w-10 h-9 md:h-10 rounded-full bg-luxury-gold/20 border border-luxury-gold/30 flex items-center justify-center flex-shrink-0">
                <span className="text-luxury-gold font-bold text-sm md:text-base">{user.name[0]}</span>
              </div>
              <div className="flex-grow min-w-0">
                <p className="text-xs md:text-sm font-semibold truncate text-gray-200">{user.name}</p>
                <p className="text-[9px] md:text-[10px] uppercase text-gray-500 tracking-wider">{user.role}</p>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="w-full mt-3 md:mt-4 flex items-center justify-center gap-2 md:gap-3 px-3 md:px-4 py-2.5 md:py-3.5 text-xs md:text-sm font-semibold text-gray-400 hover:text-rose-400 hover:bg-rose-400/5 rounded-xl transition-all duration-300"
            >
              <LogOut size={16} className="md:w-[18px] md:h-[18px]" />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <div className={`flex-grow transition-all duration-500 lg:ml-72`}>
        {/* Top Header */}
        <header className="sticky top-0 z-40 bg-[#F8F6F2]/80 backdrop-blur-xl border-b border-gray-200/50">
          <div className="flex items-center justify-between px-4 md:px-6 lg:px-8 py-4 md:py-6 gap-4">
            <div className="flex items-center gap-3 md:gap-0 min-w-0">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="lg:hidden p-2 hover:bg-gray-200 rounded-lg transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div className="min-w-0">
                <h2 className="text-xl md:text-2xl lg:text-3xl font-serif font-bold text-luxury-black truncate">
                  {menuItems.find(item => item.path === location.pathname)?.name || 'Admin Panel'}
                </h2>
                <p className="text-[9px] md:text-xs text-gray-500 uppercase tracking-[0.1em] md:tracking-[0.2em] mt-1 font-medium italic hidden md:block">Hotel Green Management System</p>
              </div>
            </div>

            <div className="flex items-center gap-2 md:gap-6 ml-auto">
              <div className="hidden md:flex relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-luxury-gold transition-colors" size={18} />
                <input 
                  type="text" 
                  placeholder="Universal Research..."
                  className="bg-white border-transparent focus:border-luxury-gold/30 rounded-full pl-12 pr-6 py-2.5 text-sm w-48 lg:w-64 outline-none transition-all duration-500 shadow-sm focus:shadow-luxury-gold/5 focus:w-56 lg:focus:w-80"
                />
              </div>

              <button className="relative p-2 md:p-2.5 bg-white rounded-full text-gray-600 hover:text-luxury-gold hover:shadow-lg transition-all shadow-sm border border-gray-100">
                <Bell size={18} className="md:w-5 md:h-5" />
                <span className="absolute top-1.5 right-1.5 md:top-2 md:right-2 w-2 h-2 bg-luxury-gold rounded-full border-2 border-white"></span>
              </button>

              <div className="w-8 md:w-10 h-8 md:h-10 rounded-full overflow-hidden border-2 border-white shadow-md flex-shrink-0">
                <img src={`https://ui-avatars.com/api/?name=${user.name}&background=C8A97E&color=fff`} alt="Profile" />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4 md:p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
