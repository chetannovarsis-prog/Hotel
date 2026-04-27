import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { roomsData } from './Rooms';
import { Wifi, Tv, Maximize, Users, Wind, Coffee, Phone, CheckCircle2, ArrowLeft, ArrowRight, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import Seo from '../components/Seo';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const RoomDetail = () => {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const [activeImg, setActiveImg] = useState(0);

  const room = roomsData.find(r => r.id === roomId);
  const currentIdx = roomsData.findIndex(r => r.id === roomId);
  const prevRoom = roomsData[currentIdx - 1];
  const nextRoom = roomsData[currentIdx + 1];

  if (!room) {
    return (
      <div className="pt-32 text-center py-20">
        <Seo
          title="Room Not Found | Hotel Green"
          description="The room you are looking for could not be found. Explore all available rooms at Hotel Green."
          path="/rooms"
          noindex={true}
        />
        <h2 className="text-3xl font-luxury text-accent mb-4">Room Not Found</h2>
        <Link to="/rooms" className="btn-luxury">← Back to Rooms</Link>
      </div>
    );
  }

  const roomSchema = {
    '@context': 'https://schema.org',
    '@type': 'HotelRoom',
    name: room.name,
    description: room.description,
    occupancy: {
      '@type': 'QuantitativeValue',
      name: room.occupancy,
    },
    floorSize: {
      '@type': 'QuantitativeValue',
      value: room.size,
    },
    bed: room.features?.[0] || 'Premium Bed',
    image: room.images,
  };

  return (
    <div className="bg-secondary min-h-screen">
      <Seo
        title={`${room.name} | Hotel Green`}
        description={room.description.slice(0, 155)}
        path={`/rooms/${room.id}`}
        image={room.image}
        type="product"
        keywords={`${room.name}, hotel room, hotel green rooms, luxury stay`}
        structuredData={roomSchema}
      />
      {/* Header */}
      <section className="bg-accent pt-32 pb-16 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(#c5a059 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* Breadcrumb */}
          <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-gray-400 mb-8">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <span>›</span>
            <Link to="/rooms" className="hover:text-primary transition-colors">Rooms</Link>
            <span>›</span>
            <span className="text-primary">{room.name}</span>
          </div>

          {/* Stars + title — Screenshot 2 style */}
          <div className="flex text-primary mb-3">
            {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" className="mr-1" />)}
          </div>
          <p className="text-primary tracking-[0.3em] uppercase text-xs font-bold mb-3">Luxury Hotel</p>
          <h1 className="text-5xl md:text-7xl font-luxury">{room.name}</h1>
          <p className="text-gray-300 mt-4 text-lg font-light italic">{room.tagline}</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-16">
          
          {/* LEFT: Images + Details (2/3 width) */}
          <div className="lg:col-span-2 space-y-10">

            {/* Image Gallery */}
            <div>
              <div className="relative overflow-hidden rounded-sm h-[500px] group">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeImg}
                    src={room.images[activeImg]}
                    alt={room.name}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Price badge */}
                <div className="absolute top-6 right-6 bg-primary text-white px-5 py-2 font-bold text-lg shadow-xl">
                  ₹{room.price.toLocaleString()} <span className="text-xs font-normal">/ Night</span>
                </div>

                {/* Nav arrows */}
                {room.images.length > 1 && (
                  <>
                    <button
                      onClick={() => setActiveImg(p => (p - 1 + room.images.length) % room.images.length)}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-primary hover:text-white text-accent flex items-center justify-center shadow-lg transition-all"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      onClick={() => setActiveImg(p => (p + 1) % room.images.length)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-primary hover:text-white text-accent flex items-center justify-center shadow-lg transition-all"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3 mt-4">
                {room.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImg(i)}
                    className={`h-20 w-28 rounded-sm overflow-hidden border-2 transition-all ${
                      activeImg === i ? 'border-primary shadow-md' : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <p className="text-gray-600 leading-relaxed font-light text-lg border-l-4 border-primary pl-6 italic">
                {room.description}
              </p>
            </div>

            {/* Check-in / Check-out — Screenshot 2 style */}
            <div className="grid md:grid-cols-2 gap-0 border border-gray-100 rounded-sm overflow-hidden">
              <div className="p-8 bg-white border-r border-gray-100">
                <h3 className="text-xl font-luxury text-accent mb-6 flex items-center gap-3">
                  <span className="w-6 h-[2px] bg-primary inline-block"></span>
                  Check-in
                </h3>
                <ul className="space-y-3">
                  {room.checkin.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-gray-600">
                      <CheckCircle2 size={16} className="text-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-8 bg-white">
                <h3 className="text-xl font-luxury text-accent mb-6 flex items-center gap-3">
                  <span className="w-6 h-[2px] bg-primary inline-block"></span>
                  Check-out
                </h3>
                <ul className="space-y-3">
                  {room.checkout.map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-gray-600">
                      <CheckCircle2 size={16} className="text-primary shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Special Instructions */}
            <div className="bg-white p-8 border border-gray-100 rounded-sm">
              <h3 className="text-xl font-luxury text-accent mb-4">Special Check-in Instructions</h3>
              <p className="text-gray-600 text-sm font-light leading-relaxed">{room.specialInstructions}</p>
            </div>

            {/* Pets */}
            <div className="bg-white p-8 border border-gray-100 rounded-sm">
              <h3 className="text-xl font-luxury text-accent mb-4">Pets</h3>
              <p className="text-gray-600 text-sm font-light">{room.pets}</p>
            </div>

            {/* Children and Extra Beds */}
            <div className="bg-white p-8 border border-gray-100 rounded-sm">
              <h3 className="text-xl font-luxury text-accent mb-4">Children and Extra Beds</h3>
              <p className="text-gray-600 text-sm font-light leading-relaxed">{room.children}</p>
            </div>
          </div>

          {/* RIGHT: Sticky Sidebar — Screenshot 2 style */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">

              {/* Amenities box */}
              <div className="bg-white border border-gray-100 rounded-sm p-8 shadow-sm">
                <h3 className="text-xl font-luxury text-accent mb-6 pb-4 border-b border-gray-100">Amenities</h3>
                <ul className="space-y-5">
                  {room.amenities.map((am, i) => (
                    <li key={i} className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="text-primary">{am.icon}</span>
                      {am.label}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Features */}
              <div className="bg-white border border-gray-100 rounded-sm p-8 shadow-sm">
                <h3 className="text-xl font-luxury text-accent mb-6 pb-4 border-b border-gray-100">Room Features</h3>
                <ul className="space-y-3">
                  {room.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick info */}
              <div className="bg-white border border-gray-100 rounded-sm p-8 shadow-sm space-y-4">
                <div className="flex items-center gap-3 text-sm text-gray-700 pb-3 border-b border-gray-50">
                  <Maximize size={18} className="text-primary" />
                  <span className="font-medium">Size:</span> <span>{room.size}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-700">
                  <Users size={18} className="text-primary" />
                  <span className="font-medium">Occupancy:</span> <span>{room.occupancy}</span>
                </div>
              </div>

              {/* Price + CTA */}
              <div className="bg-accent text-white rounded-sm p-8 shadow-xl">
                <div className="text-4xl font-luxury text-primary mb-1">₹{room.price.toLocaleString()}</div>
                <p className="text-gray-400 text-xs uppercase tracking-widest mb-8">Per Night</p>

                <div className="space-y-4">
                  <a
                    href="tel:+919876543210"
                    className="w-full flex items-center justify-center gap-3 bg-primary text-white py-4 font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-accent transition-all"
                  >
                    <Phone size={18} /> Call Now
                  </a>
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white py-4 font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-accent transition-all"
                  >
                    <WhatsAppIcon /> WhatsApp Now
                  </a>
                  <Link
                    to="/contact"
                    className="w-full flex items-center justify-center gap-3 border border-white/20 text-gray-300 py-4 font-bold uppercase tracking-widest text-xs hover:border-primary hover:text-primary transition-all"
                  >
                    Enquire Online
                  </Link>
                </div>
              </div>

              {/* Back link */}
              <Link
                to="/rooms"
                className="flex items-center gap-3 text-sm text-gray-500 hover:text-accent transition-colors group"
              >
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                Back to All Rooms
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Other Rooms nav */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-2xl font-luxury text-accent mb-10 text-center">Explore Other Rooms</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {prevRoom && (
              <Link to={`/rooms/${prevRoom.id}`} className="group flex items-center gap-6 p-6 border border-gray-100 hover:border-primary hover:shadow-lg transition-all bg-secondary rounded-sm">
                <img src={prevRoom.image} alt={prevRoom.name} className="w-24 h-20 object-cover rounded-sm shrink-0" />
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">← Previous</p>
                  <h4 className="text-xl font-luxury text-accent group-hover:text-primary transition-colors">{prevRoom.name}</h4>
                  <p className="text-primary font-bold mt-1">₹{prevRoom.price.toLocaleString()} / Night</p>
                </div>
              </Link>
            )}
            {nextRoom && (
              <Link to={`/rooms/${nextRoom.id}`} className="group flex items-center justify-end gap-6 p-6 border border-gray-100 hover:border-primary hover:shadow-lg transition-all bg-secondary rounded-sm text-right">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-widest mb-1">Next →</p>
                  <h4 className="text-xl font-luxury text-accent group-hover:text-primary transition-colors">{nextRoom.name}</h4>
                  <p className="text-primary font-bold mt-1">₹{nextRoom.price.toLocaleString()} / Night</p>
                </div>
                <img src={nextRoom.image} alt={nextRoom.name} className="w-24 h-20 object-cover rounded-sm shrink-0" />
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default RoomDetail;
