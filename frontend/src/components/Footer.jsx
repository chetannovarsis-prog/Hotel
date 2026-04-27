import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const Facebook = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
);

const Instagram = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
);

const Twitter = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" /></svg>
);

const Footer = () => {
  return (
    <footer id="enquire" className="bg-accent text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo & About */}
          <div className="space-y-6">
            <Link to="/" className="flex flex-col">
              <span className="text-2xl font-luxury font-bold tracking-widest text-primary">
                HOTEL GREEN
              </span>
              <span className="text-[10px] tracking-[0.3em] uppercase text-gray-400">
                Events & Luxury Stay
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Experience the pinnacle of luxury and hospitality. From elegant stays to grand weddings, we turn your dreams into unforgettable memories.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-primary transition-colors text-white">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-primary transition-colors text-white">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2 bg-gray-800 rounded-full hover:bg-primary transition-colors text-white">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6 text-white uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-4">
              {['Home', 'Rooms', 'Events', 'Dining', 'Gallery', 'Blog', 'About', 'Careers'].map((item) => (
                <li key={item}>
                  <Link to={`/${item.toLowerCase() === 'home' ? '' : item.toLowerCase()}`} className="text-gray-400 hover:text-primary transition-colors text-sm">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6 text-white uppercase tracking-widest">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-sm text-gray-400">
                <MapPin className="text-primary mt-1" size={18} />
                <span>123 Luxury Avenue, Wedding District, City - 456789</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-gray-400">
                <Phone className="text-primary" size={18} />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3 text-sm text-gray-400">
                <Mail className="text-primary" size={18} />
                <span>info@hotelgreenpark.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter / CTA */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-6 text-white uppercase tracking-widest">Plan Your Event</h3>
            <p className="text-gray-400 text-sm mb-6">Connect with our event experts today.</p>
            <Link to="/contact" className="btn-luxury hover:bg-white hover:text-accent transition-all  inline-block text-center w-full">
              Enquire Now
            </Link>
          </div>
        </div>
        {/* Outdoor Venue Disclaimer */}
        <div className="border-t border-gray-800 pt-8 mt-4 mb-6">
          <div className="flex items-start gap-3 bg-white/[0.03] border border-primary/50 p-5 rounded-sm">
            <svg className="w-4 h-4 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
            <p className="text-xs text-gray-500 leading-relaxed">
              <strong className="text-gray-400">Disclaimer:</strong> Some outdoor venues (including Lotus Garden and Royal Garden) are independently owned and managed. <strong className="text-gray-400">Hotel Green provides catering, decoration, and coordination services</strong> for these venues. Venue booking and billing are handled directly by the respective venue owners.
            </p>
          </div>
        </div>
        <div className=" flex flex-col pt-8 md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs text-gray-500">
          <p>© 2026 Hotel Green. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-primary transition-colors">Terms & Conditions</Link>
          </div>
          <p className=" text-gray-500 text-[0.9rem] mt-1">Crafted with ❤️ by <a href="https://www.novarsistech.com" target="_blank" rel="noopener noreferrer" className="hover:text-white text-primary font-bold transition-colors animate-pulse">Novarsis Technologies</a></p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
