import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Wifi, Tv, Coffee, Maximize, Users, Phone, MessageSquare, Utensils } from 'lucide-react';

const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/api/rooms`);
        setRooms(response.data);
      } catch (error) {
        console.error('Error fetching rooms:', error);
        setError('Failed to load rooms. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, [API_BASE_URL]);

  const fallbackRooms = [
    {
      id: 'f1',
      name: 'Deluxe Room',
      images: ['/assets/room-deluxe.png'],
      price: 4500,
      size: '350 sq.ft',
      occupancy: '2 Adults, 1 Child',
      features: ['High-speed WiFi', '42-inch Smart TV', 'Air Conditioning'],
      description: 'Experience true elegance in our deluxe room, meticulously designed to provide the highest level of comfort.'
    },
    {
      id: 'f2',
      name: 'Premium Room',
      images: ['https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800'],
      price: 6500,
      size: '450 sq.ft',
      occupancy: '2 Adults, 2 Children',
      features: ['Panoramic City View', 'Premium Mini Bar', 'Complimentary Breakfast'],
      description: 'Experience true elegance in our premium room, meticulously designed to provide the highest level of comfort.'
    }
  ];

  const displayRooms = rooms.length > 0 ? rooms : fallbackRooms;

  return (
    <div className="pt-24">
      {/* Header */}
      <section className="bg-accent py-20 text-white text-center">
        <h1 className="text-5xl font-luxury mb-4" data-aos="fade-down">Rooms & Suites</h1>
        <p className="text-primary tracking-[0.3em] uppercase text-sm" data-aos="fade-up">Luxury Redefined</p>
      </section>

      {/* Rooms List */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        {loading ? (
          <div className="flex justify-center py-20"><div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>
        ) : error ? (
          <div className="text-center py-20 text-red-500">{error}</div>
        ) : (
          <div className="space-y-24">
            {displayRooms.map((room, index) => (
              <div 
                key={room.id} 
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}
                data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
              >
                <div className="lg:w-1/2 w-full h-[400px] overflow-hidden rounded-sm relative group">
                  <img src={room.images ? room.images[0] : (room.image || 'https://via.placeholder.com/800x400')} alt={room.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute bottom-0 left-0 bg-primary text-white px-6 py-2 font-bold">
                    ₹{room.price} / Night
                  </div>
                </div>
                
                <div className="lg:w-1/2 w-full space-y-6">
                  <div className="inline-block px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest rounded-full">
                    {room.type}
                  </div>
                  <h2 className="text-4xl font-luxury text-accent">{room.name}</h2>
                  <p className="text-gray-600 leading-relaxed italic">
                    {room.description || `Experience true elegance in our ${room.name.toLowerCase()}, meticulously designed to provide the highest level of comfort and sophistication.`}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 border-y py-6">
                    <div className="flex items-center gap-3 text-gray-700">
                      <Maximize size={20} className="text-primary" />
                      <span>{room.size} {room.size?.includes('sq') ? '' : 'sq.ft'}</span>
                    </div>
                    <div className="flex items-center gap-3 text-gray-700">
                      <Users size={20} className="text-primary" />
                      <span>{room.occupancy}</span>
                    </div>
                  </div>
  
                  {room.features && room.features.length > 0 && (
                    <div>
                      <h4 className="font-bold text-accent uppercase tracking-widest text-sm mb-4">Features:</h4>
                      <div className="grid grid-cols-2 gap-y-3">
                        {room.features.map(f => (
                          <div key={f} className="flex items-center gap-2 text-sm text-gray-500">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                            {f}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
  
                  <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <a href="tel:+919876543210" className="btn-luxury flex items-center justify-center gap-2 text-sm">
                      <Phone size={18} /> Call Now
                    </a>
                    <a href="https://wa.me/919876543210" className="border border-accent px-8 py-3 text-accent font-semibold hover:bg-[#25D366] hover:border-[#25D366] hover:text-white transition-all flex items-center justify-center gap-2 text-sm group">
                      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" className="text-[#25D366] group-hover:text-white transition-colors">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                      </svg>
                       WhatsApp Now
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Facilities CTA */}
      <section className="bg-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-luxury text-accent mb-12">Standard Hotel Facilities</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: <Wifi />, name: 'Free WiFi' },
              { icon: <Coffee />, name: 'Coffee Shop' },
              { icon: <Utensils />, name: 'Restaurant' },
              { icon: <Maximize />, name: 'Fitness Center' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center p-8 bg-white shadow-sm hover:shadow-md transition-all">
                <div className="text-primary mb-4 p-4 bg-primary/5 rounded-full">{item.icon}</div>
                <span className="font-bold uppercase tracking-widest text-xs text-accent">{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Rooms;
