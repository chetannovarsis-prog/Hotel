import { Users, MapPin, Calendar, CheckSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const Events = () => {
  const venues = [
    {
      name: 'Sky Mahal',
      type: 'Indoor',
      capacity: '100–300 Guests',
      bestFor: 'Engagements, Mehendi, Corporate Meetings',
      image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Rani Mahal',
      type: 'Indoor + Outdoor',
      capacity: '300–500 Guests',
      bestFor: 'Sangeet, Weddings, Social Events',
      image: 'https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Raj Sabha',
      type: 'Indoor',
      capacity: '50–150 Guests',
      bestFor: 'Board Meetings, Intimate Gatherings',
      image: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=800'
    },
    {
      name: 'Lotus Garden',
      type: 'Outdoor (Independent)',
      capacity: '500–1000+ Guests',
      bestFor: 'Mega Weddings, Receptions',
      image: '/assets/hero-3.png'
    }
  ];

  const categories = [
    {
      title: 'Weddings',
      items: ['Engagement', 'Mehendi & Haldi', 'Sangeet Night', 'Grand Reception'],
      icon: <Calendar className="text-primary" />
    },
    {
      title: 'Meetings & Corporate',
      items: ['Conferences', 'Seminars', 'Training sessions', 'Award Ceremonies'],
      icon: <Users className="text-primary" />
    },
    {
      title: 'Social Celebrations',
      items: ['Birthdays', 'Anniversaries', 'Baby Showers', 'Reunions'],
      icon: <CheckSquare className="text-primary" />
    }
  ];

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <img src="/assets/hero-2.png" alt="Events" className="absolute inset-0 w-full h-full object-cover" />
        <div className="relative z-20 text-center px-4" data-aos="zoom-out">
          <h1 className="text-5xl md:text-7xl font-luxury mb-4">Elegant Events</h1>
          <p className="text-primary tracking-[0.4em] uppercase font-light">Where Every Celebration Becomes Legendary</p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {categories.map((cat, i) => (
              <div key={i} className="text-center p-10 bg-secondary rounded-sm hover:-translate-y-2 transition-all duration-300" data-aos="fade-up" data-aos-delay={i*100}>
                <div className="w-16 h-16 bg-white flex items-center justify-center rounded-full mx-auto mb-6 shadow-sm">
                  {cat.icon}
                </div>
                <h3 className="text-2xl font-luxury mb-6 text-accent">{cat.title}</h3>
                <ul className="space-y-3 text-gray-600">
                  {cat.items.map(item => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Venues Grid */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-primary font-luxury tracking-widest uppercase mb-2">Our Venues</h2>
            <h3 className="text-4xl font-luxury text-accent">Sophisticated Spaces For Every Occasion</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {venues.map((venue, i) => (
              <div key={i} className="bg-white group overflow-hidden shadow-sm hover:shadow-xl transition-all" data-aos="fade-up">
                <div className="relative h-80 overflow-hidden">
                  <img src={venue.image} alt={venue.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 bg-accent/90 text-white px-4 py-1 text-xs uppercase tracking-widest">
                    {venue.type}
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-3xl font-luxury text-accent">{venue.name}</h4>
                    <span className="flex items-center gap-1 text-primary font-bold text-sm">
                      <Users size={16} /> {venue.capacity}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                    <span className="font-bold text-accent uppercase text-[10px] block mb-1">Best For:</span>
                    {venue.bestFor}
                  </p>
                  {venue.name === 'Lotus Garden' && (
                    <div className="mb-6 p-3 bg-primary/10 border-l-4 border-primary text-[11px] text-accent italic">
                      Note: Lotus Garden is an independently managed partner venue. We offer complete catering and event coordination here.
                    </div>
                  )}
                  <Link to="/contact" className="btn-luxury block text-center text-sm py-4">Enquire for Event</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="py-12 bg-accent text-white border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 text-center text-sm italic text-gray-400">
          * Outdoor venues like Amrit Vatika, Lotus Garden, and Royal Garden are independently owned/managed partners. Hotel Green provides premium catering and seamless event coordination to ensure a consistent luxury experience.
        </div>
      </section>
    </div>
  );
};

export default Events;
