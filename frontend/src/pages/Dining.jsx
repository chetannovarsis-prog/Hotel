import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Utensils, Clock, ChefHat, CheckCircle2, ArrowRight,
  Phone, MapPin, Star, Info
} from 'lucide-react';
import Seo from '../components/Seo';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const menuHighlights = [
  { name: 'Dum Biryani', desc: 'Slow-cooked fragrant basmati rice layered with tender spiced meat and saffron.', tag: 'Chef\'s Special' },
  { name: 'Dal Makhani', desc: 'Creamy black lentils slow-simmered overnight — a butter-kissed classic.', tag: 'Signature' },
  { name: 'Paneer Tikka', desc: 'Smoky marinated cottage cheese cubes, grilled to perfection in our tandoor.', tag: 'Vegetarian' },
  { name: 'Butter Chicken', desc: 'Tender chicken in a rich, velvety tomato-cream sauce. A timeless favourite.', tag: 'Bestseller' },
  { name: 'Seekh Kebab', desc: 'Minced meat skewers seasoned with aromatic spices, char-grilled on charcoal.', tag: 'Non-Veg' },
  { name: 'Gulab Jamun', desc: 'Golden khoya dumplings soaked in rose-cardamom syrup, served warm.', tag: 'Dessert' },
];

const Dining = () => {
  return (
    <div className="bg-secondary min-h-screen">
      <Seo
        title="Dining & Catering | Hotel Green"
        description="Discover Swad Mahal restaurant, indoor banquet catering, and premium outdoor catering services by Hotel Green."
        path="/dining"
        image="/assets/restaurant.webp"
        keywords="restaurant, swad mahal, catering, banquet catering, outdoor catering"
      />

      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/restaurant.webp"
            alt="Swad Mahal Restaurant"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-accent/65" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl" data-aos="zoom-in">
          <div className="flex justify-center text-primary mb-6">
            {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" className="mx-0.5" />)}
          </div>
          <p className="text-primary tracking-[0.4em] uppercase text-xs font-bold mb-5">Culinary Excellence</p>
          <h1 className="text-5xl md:text-7xl font-luxury mb-6 leading-tight">
            Dining & <span className="text-primary italic">Catering</span>
          </h1>
          <p className="text-gray-200 text-lg font-light max-w-2xl mx-auto tracking-wide">
            From the warmth of our Swad Mahal restaurant to grand banquet feasts — a complete culinary journey awaits you.
          </p>
        </div>
      </section>

      {/* ─── Section 1: Restaurant ────────────────────────────────────────────── */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          {/* Separator label */}
          <div className="flex items-center gap-6 mb-20" data-aos="fade-up">
            <div className="h-[1px] bg-accent/10 flex-grow" />
            <span className="text-primary font-luxury italic text-2xl tracking-widest">The Restaurant</span>
            <div className="h-[1px] bg-accent/10 flex-grow" />
          </div>

          {/* Split layout — alternating like the reference site */}
          <div className="flex flex-col lg:flex-row items-center gap-20 mb-28" data-aos="fade-right">
            <div className="lg:w-1/2">
              <p className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-4">Our Signature</p>
              <h2 className="text-4xl md:text-5xl font-luxury text-accent mb-8 leading-tight">The Swad Mahal Restaurant</h2>
              <p className="text-gray-600 font-light leading-relaxed text-lg mb-6">
                Step into <strong className="text-accent font-semibold">Swad Mahal</strong> — our signature restaurant where the aromas of authentic Indian spices meet the artistry of contemporary plating. Our master chefs craft each dish with fresh, locally sourced ingredients, celebrating the rich tapestry of Indian regional cuisine.
              </p>
              <p className="text-gray-600 font-light leading-relaxed mb-10">
                Whether you're joining us for a leisurely breakfast, a business lunch, or an intimate candlelight dinner, our team is dedicated to making every moment memorable.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0"><Clock size={22} /></div>
                  <div>
                    <h5 className="font-bold text-accent text-xs uppercase tracking-widest mb-1">Open Daily</h5>
                    <p className="text-gray-500 text-sm">7:00 AM - 11:30 PM</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0"><ChefHat size={22} /></div>
                  <div>
                    <h5 className="font-bold text-accent text-xs uppercase tracking-widest mb-1">Master Chefs</h5>
                    <p className="text-gray-500 text-sm">Authentic Regional Cuisine</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0"><Utensils size={22} /></div>
                  <div>
                    <h5 className="font-bold text-accent text-xs uppercase tracking-widest mb-1">Cuisine</h5>
                    <p className="text-gray-500 text-sm">Indian, Mughlai & Continental</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0"><MapPin size={22} /></div>
                  <div>
                    <h5 className="font-bold text-accent text-xs uppercase tracking-widest mb-1">Location</h5>
                    <p className="text-gray-500 text-sm">Ground Floor, Hotel Green</p>
                  </div>
                </div>
              </div>

              <Link to="/contact" className="btn-luxury inline-flex items-center gap-2">
                Reserve a Table <ArrowRight size={18} />
              </Link>
            </div>

            <div className="lg:w-1/2 relative" data-aos="fade-left">
              <div className="grid grid-cols-2 gap-4">
                <img src="/assets/restaurant.webp" alt="Swad Mahal Interior" className="col-span-2 w-full h-72 object-cover rounded-sm shadow-xl" />
                <img src="/assets/food-spread.webp" alt="Indian Food" className="h-52 w-full object-cover rounded-sm shadow-lg" />
                <img src="/assets/dinner.webp" alt="Desserts" className="h-52 w-full object-cover rounded-sm shadow-lg" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-6 -left-6 bg-primary text-white p-6 shadow-2xl">
                <span className="block text-3xl font-luxury">15+</span>
                <span className="text-xs uppercase tracking-widest">Years of <br/>Culinary Excellence</span>
              </div>
            </div>
          </div>

          {/* Menu Highlights */}
          <div data-aos="fade-up">
            <div className="text-center mb-14">
              <p className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-3">What We Serve</p>
              <h3 className="text-3xl md:text-4xl font-luxury text-accent">Menu Highlights</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-gray-100">
              {menuHighlights.map((dish, i) => (
                <motion.div
                  key={i}
                  whileHover={{ backgroundColor: '#fdfaf5' }}
                  className="p-8 border-b border-r border-gray-100 group"
                  data-aos="fade-up"
                  data-aos-delay={i * 80}
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-primary/10 text-primary text-[9px] font-bold uppercase tracking-[2px] px-3 py-1 rounded-full">{dish.tag}</span>
                    <Utensils size={16} className="text-gray-200 group-hover:text-primary transition-colors" />
                  </div>
                  <h4 className="text-xl font-serif text-accent mb-3">{dish.name}</h4>
                  <p className="text-gray-500 text-sm font-light leading-relaxed">{dish.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Section 2: Indoor Catering ──────────────────────────────────────── */}
      <section className="py-28 bg-secondary">
        <div className="max-w-7xl mx-auto px-6">

          <div className="flex items-center gap-6 mb-20" data-aos="fade-up">
            <div className="h-[1px] bg-accent/10 flex-grow" />
            <span className="text-primary font-luxury italic text-2xl tracking-widest">Indoor Catering</span>
            <div className="h-[1px] bg-accent/10 flex-grow" />
          </div>

          <div className="flex flex-col lg:flex-row-reverse items-center gap-20">
            <div className="lg:w-1/2" data-aos="fade-left">
              <p className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-4">In-House Excellence</p>
              <h2 className="text-4xl md:text-5xl font-luxury text-accent mb-8 leading-tight">Banquet Catering for Grand Occasions</h2>
              <p className="text-gray-600 font-light leading-relaxed text-lg mb-6">
                When your event is hosted within our grand banquet halls — the <strong className="text-accent font-semibold">Sky Mahal</strong>, <strong className="text-accent font-semibold">Rani Mahal</strong>, or <strong className="text-accent font-semibold">Raj Sabha</strong> — our in-house catering team ensures an extraordinary culinary experience matched to the grandeur of the occasion.
              </p>
              <p className="text-gray-600 font-light leading-relaxed mb-10">
                From multi-course wedding feasts to structured corporate buffets, we deliver bespoke menus crafted by our experienced culinary team.
              </p>
              <ul className="space-y-4 mb-10">
                {['Customized Wedding & Reception Menus', 'Corporate Buffet & Conference Lunches', 'Live Food Counters & Chaat Stalls', 'High-Tea & Cocktail Arrangements', 'Multi-cuisine options: Indian, Mughlai, Continental', 'Dedicated Catering Manager for your event'].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="btn-luxury inline-flex items-center gap-2">
                Enquire for Banquet <ArrowRight size={18} />
              </Link>
            </div>

            <div className="lg:w-1/2 relative" data-aos="fade-right">
              <img
                src="/assets/banquet-catering.webp"
                alt="Banquet Catering Setup"
                className="w-full h-[560px] object-cover rounded-sm shadow-2xl"
              />
              <div className="absolute top-8 -right-6 bg-white p-6 shadow-xl border-l-4 border-primary max-w-[200px]">
                <span className="block text-3xl font-luxury text-accent">500+</span>
                <span className="text-xs text-gray-500 uppercase tracking-widest">Guests Served<br/>Per Event</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Section 3: Outdoor Catering ─────────────────────────────────────── */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="flex items-center gap-6 mb-20" data-aos="fade-up">
            <div className="h-[1px] bg-accent/10 flex-grow" />
            <span className="text-primary font-luxury italic text-2xl tracking-widest">Outdoor Catering</span>
            <div className="h-[1px] bg-accent/10 flex-grow" />
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="lg:w-1/2" data-aos="fade-right">
              <p className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-4">We Come To You</p>
              <h2 className="text-4xl md:text-5xl font-luxury text-accent mb-8 leading-tight">Outdoor Catering for External Venues</h2>
              <p className="text-gray-600 font-light leading-relaxed text-lg mb-6">
                Hosting your event at a lawn, farmhouse, or our partner venues such as <strong className="text-accent font-semibold">Lotus Garden</strong> or <strong className="text-accent font-semibold">Royal Garden</strong>? Our specialized mobile catering unit brings the full Hotel Green culinary experience — anywhere you need it.
              </p>
              <p className="text-gray-600 font-light leading-relaxed mb-8">
                We provide complete catering services for weddings, large gatherings, and social events. Please note that outdoor venue bookings (Lotus Garden, Royal Garden) are handled separately by the respective venue teams.
              </p>

              {/* Disclaimer box */}
              <div className="bg-secondary border border-primary/15 p-6 rounded-sm mb-10 flex items-start gap-4">
                <Info size={20} className="text-primary shrink-0 mt-0.5" />
                <p className="text-gray-600 text-sm font-light leading-relaxed">
                  <strong className="text-accent">Note:</strong> We provide catering services exclusively. Outdoor venue booking (e.g., Lotus Garden, Royal Garden) is handled separately by the partner venue teams. Contact us to coordinate and customize.
                </p>
              </div>

              <ul className="space-y-4 mb-10">
                {['Suitable for weddings & gatherings (500–1000+ guests)', 'Custom menus tailored to your event theme', 'Live counters: Tandoor, Chaat, Juice Bar & Desserts', 'Professional service staff and catering crew', 'Premium cutlery, chafing dishes & décor setup', 'Hygienic, FSSAI-compliant food preparation'].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm">{item}</span>
                  </li>
                ))}
              </ul>

              <Link to="/contact" className="btn-luxury inline-flex items-center gap-2">
                Enquire for Outdoor <ArrowRight size={18} />
              </Link>
            </div>

            <div className="lg:w-1/2 relative" data-aos="fade-left">
              <img
                src="/assets/outdoor-catering.webp"
                alt="Outdoor Catering Setup"
                className="w-full h-[560px] object-cover rounded-sm shadow-2xl"
              />
              <div className="absolute bottom-8 -left-6 bg-accent text-white p-8 shadow-2xl max-w-[200px]">
                <span className="block text-3xl font-luxury text-primary">1000+</span>
                <span className="text-xs uppercase tracking-widest">Guest Capacity<br/>Outdoor Events</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Final CTA ───────────────────────────────────────────────────────── */}
      <section className="py-28 bg-accent text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(#c5a059 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div data-aos="fade-right">
              <p className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-4">Get In Touch</p>
              <h2 className="text-4xl md:text-5xl font-luxury mb-6 leading-tight">Plan Your Perfect Dining Experience</h2>
              <p className="text-gray-300 font-light leading-relaxed mb-10">
                Whether it's an intimate dinner at our restaurant, a lavish banquet spread, or large-scale outdoor catering — our team is ready to craft an unforgettable culinary journey for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-3 bg-primary text-white px-10 py-4 font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-accent transition-all shadow-xl"
                >
                  Enquire Now <ArrowRight size={18} />
                </Link>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-10 py-4 font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-accent transition-all"
                >
                  <WhatsAppIcon /> WhatsApp Now
                </a>
              </div>
            </div>

            <div className="space-y-6" data-aos="fade-left">
              {[
                { icon: <ChefHat size={24} />, title: 'Expert Culinary Team', desc: 'Master chefs with 15+ years in authentic Indian and continental cuisine.' },
                { icon: <Utensils size={24} />, title: '3 Catering Formats', desc: 'Restaurant dining, indoor banquet catering & outdoor event catering.' },
                { icon: <Phone size={24} />, title: 'Dedicated Event Coordinator', desc: 'A single point of contact for seamless planning and execution.' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-6 p-6 bg-white/[0.05] border border-white/10 rounded-sm hover:border-primary/30 transition-colors">
                  <div className="text-primary shrink-0">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-white text-sm uppercase tracking-wider mb-2">{item.title}</h4>
                    <p className="text-gray-400 text-sm font-light">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dining;
