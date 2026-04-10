import { useState, useEffect } from 'react';
import { 
  Users, 
  Bed, 
  MessageSquare, 
  TrendingUp, 
  Plus, 
  Clock,
  ArrowRight,
  TrendingDown,
  Activity
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const LuxuryDashboardCard = ({ title, value, icon, trend, positive }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 relative overflow-hidden group"
  >
    <div className="flex justify-between items-start relative z-10">
      <div>
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[2px]">{title}</p>
        <h4 className="text-4xl font-serif font-bold mt-4 text-luxury-black">{value}</h4>
        {trend && (
          <p className={`text-[11px] mt-4 font-bold uppercase tracking-wider flex items-center ${positive ? 'text-emerald-500' : 'text-rose-400'}`}>
            {positive ? <TrendingUp size={14} className="mr-1.5" /> : <TrendingDown size={14} className="mr-1.5" />}
            {trend}
          </p>
        )}
      </div>
      <div className="w-14 h-14 rounded-2xl bg-luxury-gold/5 flex items-center justify-center text-luxury-gold group-hover:bg-luxury-gold group-hover:text-white transition-all duration-500 shadow-sm border border-luxury-gold/10">
        {icon}
      </div>
    </div>
    
    {/* Subtle Background Pattern */}
    <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
       <Activity size={100} className="text-luxury-gold rotate-12" />
    </div>
  </motion.div>
);

const Dashboard = () => {
  const [stats, setStats] = useState({
    enquiries: 0,
    rooms: 0,
    events: 0,
    blogs: 0
  });

  useEffect(() => {
    setStats({
      enquiries: 12,
      rooms: 8,
      events: 5,
      blogs: 3
    });
  }, []);

  return (
    <div className="space-y-12 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <LuxuryDashboardCard 
          title="New Enquiries" 
          value={stats.enquiries} 
          icon={<MessageSquare size={24} />} 
          trend="12% vs last month"
          positive={true}
        />
        <LuxuryDashboardCard 
          title="Total Collections" 
          value={stats.rooms} 
          icon={<Bed size={24} />} 
          trend="Expanded range"
          positive={true}
        />
        <LuxuryDashboardCard 
          title="Grand Events" 
          value={stats.events} 
          icon={<Clock size={24} />} 
          trend="7 fully booked"
          positive={true}
        />
        <LuxuryDashboardCard 
          title="Curated Stories" 
          value={stats.blogs} 
          icon={<TrendingUp size={24} />} 
          trend="8.4k readership"
          positive={true}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Recent Enquiries */}
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-10 border-b border-gray-50 flex justify-between items-end">
            <div>
              <h3 className="text-2xl font-serif font-bold text-luxury-black">Recent Enquiries</h3>
              <p className="text-[10px] text-gray-400 uppercase tracking-[2px] font-bold mt-1">Direct Leads from website</p>
            </div>
            <Link to="/enquiries" className="text-[11px] font-bold text-luxury-gold uppercase tracking-[1px] hover:translate-x-1 transition-transform flex items-center gap-2">
              Explore All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="overflow-x-auto p-2">
            <table className="w-full text-left">
              <thead className="text-[10px] uppercase font-bold text-gray-400 tracking-widest">
                <tr>
                  <th className="px-8 py-6">Identity</th>
                  <th className="px-8 py-6">Experience</th>
                  <th className="px-8 py-6">Timeline</th>
                  <th className="px-8 py-6 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  { name: 'Raj Kumar', type: 'Royal Wedding', date: 'Oct 24, 2026', status: 'Pending' },
                  { name: 'Anita Singh', type: 'Corporate Summit', date: 'Oct 22, 2026', status: 'Contacted' },
                  { name: 'Vikram Mehta', type: 'Gala Night', date: 'Oct 20, 2026', status: 'Pending' },
                ].map((item, i) => (
                  <tr key={i} className="hover:bg-gray-50/50 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="font-bold text-luxury-black">{item.name}</div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="text-xs font-semibold text-luxury-gold uppercase tracking-tighter">{item.type}</span>
                    </td>
                    <td className="px-8 py-6 text-sm text-gray-500 font-light">{item.date}</td>
                    <td className="px-8 py-6 text-center">
                      <span className={`px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-widest ${
                        item.status === 'Contacted' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-luxury-gold/10 text-luxury-gold border border-luxury-gold/10'
                      }`}>
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Exclusive Quick Actions */}
        <div className="bg-[#111] rounded-[2.5rem] p-10 flex flex-col shadow-2xl shadow-black/20 text-white relative overflow-hidden">
          <div className="relative z-10 h-full flex flex-col">
            <h3 className="text-xl font-serif font-bold text-white mb-2">Management Suite</h3>
            <p className="text-[10px] text-luxury-gold uppercase tracking-[2px] font-bold mb-10">Direct Controls</p>
            
            <div className="space-y-4 flex-grow">
              <Link to="/rooms" className="w-full flex items-center justify-between p-5 bg-white/5 border border-white/5 rounded-2xl hover:bg-luxury-gold hover:border-luxury-gold transition-all group">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-luxury-gold text-white rounded-xl shadow-lg shadow-luxury-gold/20"><Plus size={20} /></div>
                  <div>
                    <span className="block text-sm font-bold">New Collection</span>
                    <span className="text-[10px] text-gray-500 group-hover:text-white/60">Manage hotel rooms</span>
                  </div>
                </div>
                <ArrowRight size={18} className="text-white/20 group-hover:text-white" />
              </Link>

              <Link to="/blogs" className="w-full flex items-center justify-between p-5 bg-white/5 border border-white/5 rounded-2xl hover:bg-luxury-gold hover:border-luxury-gold transition-all group">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-white/10 text-white rounded-xl"><Plus size={20} /></div>
                  <div>
                    <span className="block text-sm font-bold">Luxury Insight</span>
                    <span className="text-[10px] text-gray-500 group-hover:text-white/60">Curate blog content</span>
                  </div>
                </div>
                <ArrowRight size={18} className="text-white/20 group-hover:text-white" />
              </Link>

              <Link to="/gallery" className="w-full flex items-center justify-between p-5 bg-white/5 border border-white/5 rounded-2xl hover:bg-luxury-gold hover:border-luxury-gold transition-all group">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-white/10 text-white rounded-xl"><Plus size={20} /></div>
                  <div>
                    <span className="block text-sm font-bold">Visual Asset</span>
                    <span className="text-[10px] text-gray-500 group-hover:text-white/60">Upload portfolio imagery</span>
                  </div>
                </div>
                <ArrowRight size={18} className="text-white/20 group-hover:text-white" />
              </Link>
            </div>

            <div className="mt-10 pt-10 border-t border-white/5">
              <p className="text-xs text-gray-500 italic font-light leading-relaxed">
                "Design is not just what it looks like and feels like. Design is how it works."
              </p>
              <div className="w-12 h-[1px] bg-luxury-gold mt-4"></div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-luxury-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full blur-2xl -translate-x-1/2 translate-y-1/2"></div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
