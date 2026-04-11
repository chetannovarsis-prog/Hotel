import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  MapPin, 
  Calendar, 
  Star, 
  Info, 
  CheckCircle2, 
  ArrowRight,
  Heart,
  Presentation,
  PartyPopper
} from 'lucide-react';

const Events = () => {
  const [activeTab, setActiveTab] = useState('weddings');

  const categories = {
    weddings: {
      title: 'Grand Weddings',
      icon: <Heart size={20} />,
      items: ['Engagement', 'Haldi', 'Sangeet', 'Carnival', 'Marriage Functions', 'Reception'],
      description: 'Step into a world of timeless romance and regal splendor. From intimate haldi ceremonies to grand receptions, we orchestrate every detail of your royal union.'
    },
    meetings: {
      title: 'Meetings & Events',
      icon: <Presentation size={20} />,
      items: ['Corporate Meetings', 'Business summits', 'Government meetings', 'Conferences', 'Training'],
      description: 'Excellence in every interaction. Our sophisticated venues provide the perfect backdrop for high-stakes decisions and impactful corporate gatherings.'
    },
    celebrations: {
      title: 'Grand Celebrations',
      icon: <PartyPopper size={20} />,
      items: ['Birthday Functions', 'Anniversaries', 'Retirement Parties', 'Large gatherings', 'Social events'],
      description: 'Mark life\'s most precious milestones with flair. We transform your personal celebrations into luminous memories that last a lifetime.'
    }
  };

  const venues = {
    indoor: [
      { 
        name: 'Sky Mahal Banquet', 
        capacity: '100–300 Guests', 
        tag: 'Indoor Premium',
        desc: 'A luminous space with grand chandeliers and panoramic views, perfect for intimate gala nights.',
        image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80'
      },
      { 
        name: 'Rani Mahal Banquet', 
        capacity: '300–500 Guests', 
        tag: 'Regal Indoor',
        desc: 'Traditional elegance meets modern luxury. An expansive space designed for grand marital ceremonies.',
        image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80'
      },
      { 
        name: 'Raj Sabha Hall', 
        capacity: 'Corporate Setup', 
        tag: 'Conference & Meetings',
        desc: 'Designed for focus and impact, offering state-of-the-art technical facilitates for elite gatherings.',
        image: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80'
      }
    ],
    outdoor: [
      { 
        name: 'The Amrit Vatika', 
        capacity: 'Hotel Premises', 
        tag: 'Lush Outdoor',
        desc: 'A manicured lawn within the hotel grounds, ideal for starlit haldi or cocktail evenings.',
        image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80'
      },
      { 
        name: 'Rani Mahal (Indoor + Outdoor)', 
        capacity: '300–600 Guests', 
        tag: 'Fluid Experience',
        desc: 'Seamless transition between the regal indoor hall and our fresh outdoor gardens.',
        image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80'
      },
      { 
        name: 'Lotus Garden', 
        capacity: '1000+ Guests', 
        tag: 'Partner Venue',
        desc: 'Spacious partner lawn venue for grand-scale outdoor weddings and mega events.',
        image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWx8ZW58MHx8MHx8fDA%3D'
      },
      { 
        name: 'Royal Garden', 
        capacity: '1000+ Guests', 
        tag: 'Partner Venue',
        desc: 'Vast starlit setups with premium tenting facilities for the most prestigious gatherings.',
        image: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80'
      }
    ]
  };

  const scrollToEnquiry = () => {
    const section = document.getElementById('enquire');
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-secondary min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80" 
            className="w-full h-full object-cover"
            alt="Event Hero"
          />
          <div className="absolute inset-0 bg-accent/60" /> {/* Darker overlay for better text contrast */}
        </div>
        
        <div className="relative text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 border border-primary/30 rounded-full mb-6"
          >
            <Star size={14} className="text-primary" />
            <span className="text-[10px] text-primary uppercase tracking-[3px] font-bold">Unforgettable Experiences</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-serif text-white mb-6 leading-tight drop-shadow-2xl"
          >
            Curated Venues for <br />
            <span className="text-primary italic">Grand Occasions</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-gray-100 text-lg md:text-xl font-light max-w-2xl mx-auto mb-10 drop-shadow-md"
          >
            We help you plan grand outdoor weddings and large-scale events at premium venues, blending regal hospitality with modern luxury.
          </motion.p>
          
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
            onClick={scrollToEnquiry}
            className="btn-luxury px-12 py-5 rounded-full font-bold uppercase tracking-[2px] text-xs flex items-center gap-3 mx-auto"
          >
            Enquire for Event <ArrowRight size={18} />
          </motion.button>
        </div>
      </section>

      {/* Experiential Tabs */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-20 bg-white p-3 rounded-full shadow-xl shadow-primary/5 max-w-3xl mx-auto border border-gray-100">
          {Object.entries(categories).map(([key, cat]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex-1 flex items-center justify-center gap-3 px-8 py-5 rounded-full transition-all duration-500 font-bold uppercase tracking-[1px] text-[11px] ${
                activeTab === key ? 'bg-primary text-white shadow-lg' : 'text-gray-500 hover:text-primary hover:bg-gray-50'
              }`}
            >
              {cat.icon} {cat.title}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.5 }}
            className="grid lg:grid-cols-2 gap-20 items-center"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-serif text-accent mb-6 leading-tight">
                Tailored for <span className="text-primary italic">{categories[activeTab].title}</span>
              </h2>
              <p className="text-gray-600 font-light italic text-lg leading-relaxed mb-10">
                "{categories[activeTab].description}"
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                {categories[activeTab].items.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors duration-500">
                      <CheckCircle2 size={16} className="text-primary group-hover:text-white" />
                    </div>
                    <span className="text-sm font-bold text-accent uppercase tracking-widest">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative h-[600px] rounded-[3rem] overflow-hidden group shadow-2xl">
              <img 
                src={venues[activeTab === 'meetings' ? 'indoor' : 'outdoor'][0].image} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                alt="Feature"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-accent/80 via-transparent to-transparent" />
              <div className="absolute bottom-12 left-12 right-12">
                 <div className="bg-primary text-white px-4 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-[2px] inline-block mb-4 shadow-lg">
                   Featured Venue
                 </div>
                 <h3 className="text-3xl font-serif text-white">{venues[activeTab === 'meetings' ? 'indoor' : 'outdoor'][0].name}</h3>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Venue Architecture */}
      <section className="py-32 bg-white">
        <div className="px-6 max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-serif text-accent mb-6 underline decoration-primary decoration-1 underline-offset-[12px]">Portfolio of Venues</h2>
            <p className="text-primary uppercase tracking-[4px] text-[10px] font-bold">Curated Spaces for Every Narrative</p>
          </div>

          <div className="space-y-32">
            {/* Indoor Venues */}
            <div>
              <div className="flex items-center gap-6 mb-12">
                 <div className="h-[1px] bg-accent/10 flex-grow" />
                 <h3 className="text-xl font-serif text-accent tracking-widest italic uppercase">Indoor Banquets</h3>
                 <div className="h-[1px] bg-accent/10 flex-grow" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {venues.indoor.map((v, i) => (
                  <VenueCard key={i} {...v} />
                ))}
              </div>
            </div>

            {/* Outdoor Venues */}
            <div>
              <div className="flex items-center gap-6 mb-12">
                 <div className="h-[1px] bg-accent/10 flex-grow" />
                 <h3 className="text-xl font-serif text-accent tracking-widest italic uppercase">Outdoor Gardens</h3>
                 <div className="h-[1px] bg-accent/10 flex-grow" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {venues.outdoor.map((v, i) => (
                  <VenueCard key={i} {...v} />
                ))}
              </div>
            </div>
          </div>

          {/* Partner Disclaimer */}
          <div className="mt-32 p-12 bg-secondary border border-primary/10 rounded-[2.5rem] shadow-sm">
            <div className="flex flex-col md:flex-row gap-10 items-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20 flex-shrink-0">
                <Info size={30} className="text-primary" />
              </div>
              <div>
                <h4 className="text-2xl font-serif text-accent mb-4">Partner Venue Cooperation</h4>
                <p className="text-gray-600 font-light leading-relaxed">
                  Venues like <span className="text-primary font-medium italic">Lotus Garden</span> and <span className="text-primary font-medium italic">Royal Garden</span> are independently owned—booking & billing handled directly by the partner teams. Hotel Green Park provides elite catering, thematic decoration, luxury accommodation, and seamless event coordination to ensure a holistic experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-secondary">
        <div className="max-w-5xl mx-auto bg-white rounded-[3rem] p-16 md:p-24 border border-gray-100 shadow-2xl relative overflow-hidden group">
          <div className="relative z-10 text-center">
             <h2 className="text-4xl md:text-5xl font-serif text-accent mb-8">Ready to Design Your <br /> <span className="text-primary italic">Grand Narrative?</span></h2>
             <p className="text-gray-600 mb-12 max-w-xl mx-auto font-light">
               Connect with our master event coordinators to scout the perfect venue and curate your custom experience package.
             </p>
             <button 
               onClick={scrollToEnquiry}
               className="btn-luxury px-12 py-5 rounded-full font-bold uppercase tracking-[2px] text-xs flex items-center gap-3 mx-auto group-hover:scale-105 transition-transform duration-500"
             >
               Enquire for Event <ArrowRight size={18} />
             </button>
          </div>
          
          {/* Design Accent */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full" />
        </div>
      </section>
    </div>
  );
};

const VenueCard = ({ name, capacity, tag, desc, image }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="group bg-secondary border border-primary/5 rounded-[2rem] overflow-hidden flex flex-col h-full shadow-sm hover:shadow-xl transition-all duration-500"
  >
    <div className="h-64 relative overflow-hidden">
      <img src={image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={name} />
      <div className="absolute top-6 left-6">
        <span className="bg-primary/90 backdrop-blur-md text-white px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-[2px] shadow-lg">
          {tag}
        </span>
      </div>
    </div>
    <div className="p-8 flex-grow flex flex-col">
      <h4 className="text-2xl font-serif text-accent mb-3">{name}</h4>
      <div className="flex items-center gap-2 text-primary mb-6">
        <Users size={14} />
        <span className="text-[11px] font-bold uppercase tracking-widest">{capacity}</span>
      </div>
      <p className="text-sm text-gray-600 font-light leading-relaxed mb-8 flex-grow">
        {desc}
      </p>
      <div className="flex items-center gap-2 text-primary/60 text-[10px] uppercase font-bold tracking-[2px]">
        Explore Layout <ArrowRight size={12} />
      </div>
    </div>
  </motion.div>
);

export default Events;
