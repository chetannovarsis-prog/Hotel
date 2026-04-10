import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Bed, 
  CalendarDays, 
  Image as ImageIcon, 
  FileText, 
  MessageSquare, 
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
    { name: 'Rooms', path: '/rooms', icon: <Bed size={22} /> },
    { name: 'Events', path: '/events', icon: <CalendarDays size={22} /> },
    { name: 'Gallery', path: '/gallery', icon: <ImageIcon size={22} /> },
    { name: 'Blogs', path: '/blogs', icon: <FileText size={22} /> },
    { name: 'Enquiries', path: '/enquiries', icon: <MessageSquare size={22} /> },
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
          <div className="px-8 py-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-luxury-gold flex items-center justify-center rounded-lg shadow-lg shadow-luxury-gold/20">
                <span className="text-xl font-serif font-bold text-white">G</span>
              </div>
              <div>
                <h1 className="text-lg font-serif font-bold tracking-[0.1em]">HOTEL GREEN</h1>
                <p className="text-[10px] uppercase tracking-[0.2em] text-luxury-gold font-medium">Luxe Management</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-grow px-4 mt-4 space-y-2">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`group relative flex items-center justify-between px-6 py-4 rounded-xl transition-all duration-500 ${
                    isActive 
                      ? 'sidebar-active text-white' 
                      : 'text-gray-500 hover:text-luxury-gold hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`transition-colors duration-500 ${isActive ? 'text-luxury-gold' : 'group-hover:text-luxury-gold'}`}>
                      {item.icon}
                    </span>
                    <span className="text-[15px] font-medium tracking-wide">{item.name}</span>
                  </div>
                  {isActive && (
                    <motion.div layoutId="active" className="text-luxury-gold">
                      <ChevronRight size={16} />
                    </motion.div>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* User Section */}
          <div className="p-6 border-t border-white/5 bg-white/[0.02]">
            <div className="flex items-center gap-4 px-4 py-4 rounded-2xl bg-white/[0.03]">
              <div className="w-10 h-10 rounded-full bg-luxury-gold/20 border border-luxury-gold/30 flex items-center justify-center">
                <span className="text-luxury-gold font-bold">{user.name[0]}</span>
              </div>
              <div className="flex-grow min-w-0">
                <p className="text-sm font-semibold truncate text-gray-200">{user.name}</p>
                <p className="text-[10px] uppercase text-gray-500 tracking-wider">{user.role}</p>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="w-full mt-4 flex items-center justify-center gap-3 px-4 py-3.5 text-sm font-semibold text-gray-400 hover:text-rose-400 hover:bg-rose-400/5 rounded-xl transition-all duration-300"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className={`flex-grow transition-all duration-500 lg:ml-72`}>
        {/* Top Header */}
        <header className="sticky top-0 z-40 bg-[#F8F6F2]/80 backdrop-blur-xl border-b border-gray-200/50">
          <div className="flex items-center justify-between px-8 py-6">
            <div>
              <h2 className="text-3xl font-serif font-bold text-luxury-black">
                {menuItems.find(item => item.path === location.pathname)?.name || 'Admin Panel'}
              </h2>
              <p className="text-xs text-gray-500 uppercase tracking-[0.2em] mt-1 font-medium italic">Hotel Green Management System</p>
            </div>

            <div className="flex items-center gap-6">
              <div className="hidden md:flex relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-luxury-gold transition-colors" size={18} />
                <input 
                  type="text" 
                  placeholder="Universal Research..."
                  className="bg-white border-transparent focus:border-luxury-gold/30 rounded-full pl-12 pr-6 py-2.5 text-sm w-64 outline-none transition-all duration-500 shadow-sm focus:shadow-luxury-gold/5 focus:w-80"
                />
              </div>

              <button className="relative p-2.5 bg-white rounded-full text-gray-600 hover:text-luxury-gold hover:shadow-lg transition-all shadow-sm border border-gray-100">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-luxury-gold rounded-full border-2 border-white"></span>
              </button>

              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-md">
                <img src={`https://ui-avatars.com/api/?name=${user.name}&background=C8A97E&color=fff`} alt="Profile" />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-8">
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
