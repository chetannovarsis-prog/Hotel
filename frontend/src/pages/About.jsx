import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight, Utensils, Building2, TreePalm, Users } from 'lucide-react';
import Seo from '../components/Seo';

const services = [
  {
    icon: <Building2 size={32} />,
    title: 'Luxury Stay',
    desc: 'World-class Deluxe, Premium & Suite rooms crafted for the discerning traveller seeking comfort and elegance.'
  },
  {
    icon: <Users size={32} />,
    title: 'Banquet Events',
    desc: 'Grand indoor banquets — Sky Mahal, Rani Mahal, and Raj Sabha — for weddings, meetings, and grand celebrations.'
  },
  {
    icon: <Utensils size={32} />,
    title: 'Catering Services',
    desc: 'Exquisite in-house catering for banquet events and premium outdoor catering for external venues and lawns.'
  },
  {
    icon: <TreePalm size={32} />,
    title: 'Outdoor Event Support',
    desc: 'Full coordination and catering for outdoor events at partner venues like Lotus Garden and Royal Garden (1000+ guests).'
  },
];

const milestones = [
  { value: '25+', label: 'Years of Excellence' },
  { value: '1200+', label: 'Weddings Hosted' },
  { value: '500+', label: 'Corporate Events' },
  { value: '15+', label: 'Master Chefs' },
];

const About = () => {
  return (
    <div className="bg-secondary min-h-screen">
      <Seo
        title="About Hotel Green | Luxury Hospitality Since 1998"
        description="Learn about Hotel Green's journey, hospitality values, luxury stays, banquet events, and catering excellence since 1998."
        path="/about"
        keywords="about hotel green, luxury hospitality, hotel story"
      />

      {/* Hero */}
      <section className="bg-accent pt-32 pb-28 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(#c5a059 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <p className="text-primary tracking-[0.4em] uppercase text-xs font-bold mb-4" data-aos="fade-up">Our Story</p>
          <h1 className="text-5xl md:text-7xl font-luxury mb-8" data-aos="fade-down">
            Defining Luxury<br />Since 1998
          </h1>
          <p className="text-lg text-gray-300 font-light leading-relaxed max-w-3xl mx-auto" data-aos="fade-up">
            Hotel Green was founded with a single vision — to create a sanctuary where warmth meets grandeur. Over two and a half decades, we've evolved into the city's premier destination for stays, banquet events, catering, and comprehensive outdoor event coordination.
          </p>
        </div>
      </section>

      {/* Mission + Image */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2" data-aos="fade-right">
            <p className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-4">Our Mission</p>
            <h2 className="text-4xl md:text-5xl font-luxury text-accent mb-8 leading-tight">
              Excellence In<br />Every Detail
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6 text-lg font-light">
              We offer <strong className="text-accent font-medium">stays, banquet events, catering, and support for outdoor events</strong> with full-service coordination. From the thread count of our linens to the precision of our event logistics — every detail is carefully curated.
            </p>
            <p className="text-gray-600 leading-relaxed mb-10 font-light">
              Our philosophy is simple: every guest deserves to feel like royalty. Whether you're checking into a Deluxe Room for a night's rest or entrusting us with your wedding for 1000+ guests, we bring the same dedication to make every experience extraordinary.
            </p>
            <div className="space-y-4">
              {['Premium accommodation across 3 curated room categories', 'Grand indoor banquets for 100–1000+ guests', 'In-house & outdoor professional catering', 'Seamless coordination for external venue events'].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 relative" data-aos="fade-left">
            <img
              src="/assets/restaurant.webp"
              alt="Hotel Green Interior"
              className="w-full h-[500px] object-cover rounded-sm shadow-2xl"
            />
            <div className="absolute -bottom-8 -left-8 bg-primary text-white p-8 shadow-2xl">
              <span className="block text-4xl font-luxury">1998</span>
              <span className="text-xs uppercase tracking-widest">Est.</span>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="py-20 bg-accent text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(#c5a059 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10">
          {milestones.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <span className="text-5xl md:text-6xl font-luxury text-primary block mb-3">{m.value}</span>
              <span className="text-xs text-gray-400 uppercase tracking-widest font-bold">{m.label}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services we offer */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <p className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-4">What We Do</p>
            <h2 className="text-4xl md:text-5xl font-luxury text-accent">Our Core Services</h2>
            <div className="w-20 h-[2px] bg-primary mx-auto mt-6 opacity-40"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-l border-gray-200">
            {services.map((s, i) => (
              <div
                key={i}
                className="p-10 border-b border-r border-gray-200 bg-white group hover:bg-secondary transition-colors duration-300 relative overflow-hidden"
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <div className="absolute bottom-2 right-4 text-gray-100 group-hover:text-primary/10 transition-colors opacity-40" style={{ transform: 'scale(3.5)', transformOrigin: 'bottom right' }}>
                  {s.icon}
                </div>
                <div className="relative z-10">
                  <div className="text-primary mb-6">{s.icon}</div>
                  <h4 className="text-xl font-serif text-accent mb-3">{s.title}</h4>
                  <p className="text-gray-500 text-sm font-light leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers teaser */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1" data-aos="fade-right">
            <p className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-4">Join Our Family</p>
            <h2 className="text-3xl md:text-4xl font-luxury text-accent mb-6">We're Always Looking For Passionate People</h2>
            <p className="text-gray-600 font-light leading-relaxed mb-8">
              At Hotel Green, our team is our greatest asset. If you are passionate about hospitality, culinary excellence, or event management — we'd love to hear from you.
            </p>
            <Link to="/careers" className="btn-luxury inline-flex items-center gap-2">
              View Open Positions <ArrowRight size={18} />
            </Link>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4" data-aos="fade-left">
            {['Hospitality Team', 'Chef & Kitchen', 'Event Planning', 'Front Desk'].map((role, i) => (
              <div key={i} className="bg-secondary p-6 border border-gray-100 text-center hover:border-primary transition-colors">
                <p className="font-serif text-accent font-bold">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-accent text-white text-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(#c5a059 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <h2 className="text-4xl font-luxury mb-6">Let's Create Something Extraordinary</h2>
          <p className="text-gray-300 mb-10 font-light">Whether it's a dream wedding or your first business meeting — we're here for every occasion.</p>
          <Link to="/contact" className="btn-luxury px-14 py-5 inline-flex items-center gap-3">
            Contact Us <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;