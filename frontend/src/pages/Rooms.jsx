import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Wifi, Tv, Maximize, Users, Wind, Coffee, Phone, MessageSquare, CheckCircle2, ArrowRight, Clock, Utensils, Car, ShieldCheck, Star } from 'lucide-react';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

// ─── Static room data ───────────────────────────────────────────────────────
export const roomsData = [
  {
    id: 'deluxe',
    name: 'Deluxe Room',
    tagline: 'Comfort Meets Elegance',
    price: 4500,
    size: '350 sq.ft',
    occupancy: '2 Adults, 1 Child',
    image: '/assets/room-deluxe.png',
    images: [
      '/assets/room-deluxe.png',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&q=80',
    ],
    description: 'Our Deluxe Rooms are thoughtfully designed for the sophisticated traveller seeking comfort without compromise. Featuring plush bedding, refined furnishings, and premium amenities, these rooms ensure a restful and indulgent stay. The warm, contemporary interiors are complemented by soft lighting that creates the perfect ambience for rest and relaxation.',
    features: ['High-speed Wi-Fi', '42-inch Smart TV', 'Air Conditioning', 'In-room Safe', 'Mini Fridge', 'Luxury Toiletries', 'Daily Housekeeping', 'Wake-up Service'],
    amenities: [
      { icon: <Users size={18} />, label: '1–2 Persons' },
      { icon: <Wifi size={18} />, label: 'Free Wi-Fi' },
      { icon: <Maximize size={18} />, label: '350 sq.ft Room' },
      { icon: <Coffee size={18} />, label: 'Complimentary Breakfast' },
      { icon: <Wind size={18} />, label: 'Air Conditioning' },
      { icon: <Tv size={18} />, label: 'Smart TV' },
    ],
    checkin: ['Check-in from 12:00 PM', 'Early check-in subject to availability'],
    checkout: ['Check-out before 11:00 AM', 'Express check-out available'],
    pets: 'Pets not allowed.',
    children: 'Children are welcome and stay for free when using existing bedding. Extra beds available at ₹500 per night.',
    specialInstructions: 'Guests will receive a confirmation message 24 hours before arrival with check-in details. Our front desk team is available 24/7 for any assistance.',
  },
  {
    id: 'premium',
    name: 'Premium Room',
    tagline: 'City Views & Premium Comfort',
    price: 6500,
    size: '450 sq.ft',
    occupancy: '2 Adults, 2 Children',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1631049421450-348ccd7f8949?auto=format&fit=crop&q=80',
    ],
    description: 'Step into expansive luxury with our Premium Rooms, crafted for guests who demand the very finest. Generously sized with a panoramic city view, these rooms feature high-end finishes, premium bedding, and a dedicated workspace — ideal for both the discerning leisure traveller and the business executive seeking a sophisticated retreat.',
    features: ['Panoramic City View', 'King-size Bed', 'Premium Mini Bar', 'High-speed Wi-Fi', 'Smart TV 55-inch', 'Air Conditioning', 'Luxe Bathroom with Bathtub', 'Concierge Service'],
    amenities: [
      { icon: <Users size={18} />, label: '1–4 Persons' },
      { icon: <Wifi size={18} />, label: 'High-Speed Wi-Fi' },
      { icon: <Maximize size={18} />, label: '450 sq.ft Room' },
      { icon: <Coffee size={18} />, label: 'Complimentary Breakfast' },
      { icon: <Wind size={18} />, label: 'Air Conditioning' },
      { icon: <Tv size={18} />, label: '55" Smart TV' },
    ],
    checkin: ['Check-in from 12:00 PM', 'Early check-in subject to availability'],
    checkout: ['Check-out before 11:00 AM', 'Express check-out available'],
    pets: 'Pets not allowed.',
    children: 'Children are welcome and stay for free when using existing bedding. Rollaway/extra beds available at ₹500 per night.',
    specialInstructions: 'Guests will receive a confirmation message 24 hours before arrival. Our front desk team and dedicated concierge are available 24/7.',
  },
  {
    id: 'suite',
    name: 'Suite Room',
    tagline: 'The Pinnacle of Luxury',
    price: 10500,
    size: '650 sq.ft',
    occupancy: '2 Adults, 2 Children',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80',
    ],
    description: 'Our crown jewel. The Royal Suite is a masterpiece of refined opulence — an expansive private sanctuary featuring a separate living area, a king-size canopy bed, a private dining nook, and a marble bathroom with a soaking tub and rain shower. This is the Hotel Green experience at its absolute finest, tailored for those who never settle for the ordinary.',
    features: ['Separate Living Room', 'King-size Canopy Bed', 'Private Dining Area', 'Marble Bathroom with Tub', 'High-speed Wi-Fi', '65-inch Smart TV', 'Premium Mini Bar & Pantry', 'Dedicated Butler Service'],
    amenities: [
      { icon: <Users size={18} />, label: '1–4 Persons' },
      { icon: <Wifi size={18} />, label: 'High-Speed Wi-Fi' },
      { icon: <Maximize size={18} />, label: '650 sq.ft Suite' },
      { icon: <Coffee size={18} />, label: 'Butler & Breakfast' },
      { icon: <Wind size={18} />, label: 'Climate Control' },
      { icon: <Tv size={18} />, label: '65" Smart TV' },
    ],
    checkin: ['Check-in from 11:00 AM (Priority)', 'Guaranteed early check-in'],
    checkout: ['Flexible check-out up to 12:00 PM', 'Late check-out on request'],
    pets: 'Pets not allowed.',
    children: 'Children welcome. Rollaway beds and cribs available complimentary for Suite guests.',
    specialInstructions: 'A dedicated butler will greet you upon arrival. Please share any special requirements or preferences in advance for a fully personalized experience.',
  }
];

const facilities = [
  { icon: <Car size={28} />, title: 'Pick Up & Drop', desc: 'Complimentary airport transfers available on request.' },
  { icon: <ShieldCheck size={28} />, title: 'Parking Space', desc: 'Secure, in-house parking available for all guests.' },
  { icon: <Clock size={28} />, title: 'Room Service', desc: 'Round-the-clock in-room dining from our kitchens.' },
  { icon: <Utensils size={28} />, title: 'Restaurant', desc: 'The Swad Mahal — authentic cuisine by master chefs.' },
  { icon: <Wifi size={28} />, title: 'High-Speed Wi-Fi', desc: 'Premium wired and wireless internet throughout.' },
  { icon: <Coffee size={28} />, title: 'Breakfast', desc: 'Daily complimentary breakfast buffet for all guests.' },
];

// ─── Room Listing Page ────────────────────────────────────────────────────────
const Rooms = () => {
  return (
    <div className="bg-secondary min-h-screen">
      {/* Header */}
      <section className="bg-accent pt-32 pb-20 text-white text-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(#c5a059 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
        <div className="relative z-10">
          <p className="text-primary tracking-[0.4em] uppercase text-xs font-bold mb-4" data-aos="fade-up">Hotel Green</p>
          <h1 className="text-5xl md:text-7xl font-luxury mb-6" data-aos="fade-down">Rooms & Suites</h1>
          <p className="text-gray-300 tracking-[0.2em] font-light max-w-xl mx-auto" data-aos="fade-up">
            Experience unmatched comfort in our thoughtfully designed rooms and suites, offering modern amenities.
          </p>
        </div>
      </section>

      {/* Rooms Grid — Screenshot 1 style: image with overlay text */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-primary font-luxury tracking-[0.2em] uppercase mb-4 text-sm font-bold">Our Accommodations</h2>
          <h3 className="text-4xl md:text-5xl font-luxury text-accent">Our Rooms & Suites</h3>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto font-light">
            Each room is a private sanctuary, thoughtfully crafted to provide the highest levels of comfort and refined elegance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {roomsData.map((room, idx) => (
            <motion.div
              key={room.id}
              whileHover={{ y: -8 }}
              className="group relative rounded-sm overflow-hidden shadow-xl cursor-pointer"
              data-aos="fade-up"
              data-aos-delay={idx * 150}
            >
              {/* Background Image */}
              <div className="h-[480px] relative overflow-hidden">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
              </div>

              {/* Text overlay at bottom — Screenshot 1 style */}
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="text-3xl font-luxury mb-2">{room.name}</h3>
                <div className="text-primary font-bold text-lg mb-4">₹{room.price.toLocaleString()} / Night</div>
                <p className="text-gray-300 text-sm font-light leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-3">
                  {room.description}
                </p>
                <Link
                  to={`/rooms/${room.id}`}
                  className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-accent transition-all"
                >
                  View Details <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Hotel Facilities — Screenshot 3 style */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16" data-aos="fade-up">
            <p className="text-primary font-luxury tracking-[0.25em] uppercase text-sm font-bold mb-3">Our Services</p>
            <h3 className="text-4xl md:text-5xl font-luxury text-accent">Hotel Facilities</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-gray-100">
            {facilities.map((fac, idx) => (
              <div
                key={idx}
                className="relative p-12 border-b border-r border-gray-100 group hover:bg-secondary transition-colors duration-300"
                data-aos="fade-up"
                data-aos-delay={idx * 80}
              >
                {/* Decorative large background icon */}
                <div className="absolute bottom-4 right-4 text-gray-100 group-hover:text-primary/10 transition-colors">
                  <div style={{ transform: 'scale(4)', transformOrigin: 'bottom right', opacity: 0.4 }}>
                    {fac.icon}
                  </div>
                </div>
                <div className="relative z-10">
                  <div className="text-primary mb-6">{fac.icon}</div>
                  <h4 className="text-xl font-serif text-accent mb-3">{fac.title}</h4>
                  <p className="text-gray-500 text-sm font-light leading-relaxed">{fac.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-accent text-white text-center relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(#c5a059 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-luxury mb-6">Reserve Your Perfect Stay</h2>
          <p className="text-gray-300 mb-10 font-light text-lg">Contact our reservations team for availability, special packages, and personalized offers.</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="tel:+919876543210" className="btn-luxury flex items-center justify-center gap-3 px-10 py-4">
              <Phone size={20} /> Call Now
            </a>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 px-10 py-4 bg-[#25D366] text-white font-bold uppercase tracking-widest hover:bg-white hover:text-accent transition-all text-sm">
              <WhatsAppIcon /> WhatsApp Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Rooms;
