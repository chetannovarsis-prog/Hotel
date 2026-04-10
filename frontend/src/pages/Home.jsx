import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import { Wifi, Tv, Coffee, Utensils, Calendar, Camera, Star, CheckCircle2 } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';

const Home = () => {
  const rooms = [
    {
      id: 1,
      name: 'Deluxe Room',
      image: '/assets/room-deluxe.png',
      price: '4,500',
      info: 'Comfortable stay with modern amenities.'
    },
    {
      id: 2,
      name: 'Premium Room',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80&w=800',
      price: '6,500',
      info: 'Spacious room with a beautiful city view.'
    },
    {
      id: 3,
      name: 'Luxury Suite',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800',
      price: '10,500',
      info: 'The ultimate luxury experience with premium decor.'
    }
  ];

  return (
    <div>
      <Hero />

      {/* Intro Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center" data-aos="fade-up">
          <h2 className="text-primary font-luxury text-xl mb-4 tracking-widest uppercase">Welcome To Hotel Green</h2>
          <h3 className="text-4xl md:text-5xl font-luxury text-accent mb-8 leading-tight">
            Luxury Stay & grand Weddings<br />In The Heart Of The City
          </h3>
          <p className="max-w-3xl mx-auto text-gray-600 leading-relaxed text-lg">
            Whether you're looking for a comfortable stay, planning a corporate meeting, or dreaming of a grand wedding, Hotel Green provides the perfect blend of elegance and hospitality.
          </p>
        </div>
      </section>

      {/* Featured Rooms */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12" data-aos="fade-right">
            <div>
              <h2 className="text-primary font-luxury tracking-widest uppercase mb-2">Accommodations</h2>
              <h3 className="text-4xl font-luxury text-accent">Rooms & Suites</h3>
            </div>
            <Link to="/rooms" className="text-primary font-semibold hover:underline flex items-center gap-2 mb-2">
              View All Rooms →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {rooms.map((room) => (
              <div key={room.id} className="bg-white group cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500" data-aos="fade-up" data-aos-delay={room.id * 100}>
                <div className="relative overflow-hidden h-72">
                  <img src={room.image} alt={room.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 text-sm font-bold text-accent">
                    ₹{room.price} / Night
                  </div>
                </div>
                <div className="p-8">
                  <h4 className="text-2xl font-luxury mb-4 text-accent">{room.name}</h4>
                  <p className="text-gray-500 text-sm mb-6 leading-relaxed">{room.info}</p>
                  <div className="flex gap-4 text-primary border-t pt-6">
                    <Wifi size={18} />
                    <Tv size={18} />
                    <Coffee size={18} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events & Venues Highlight */}
      <section className="py-20 bg-accent text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2" data-aos="fade-right">
            <h2 className="text-primary font-luxury tracking-widest uppercase mb-4">Events & Venues</h2>
            <h3 className="text-4xl md:text-5xl font-luxury mb-8">Host Grand Weddings Up To 1000+ Guests</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Our spectacular venues, including Sky Mahal and Rani Mahal, provide the perfect backdrop for your most cherished moments. 
              We also offer catering and coordination for premium outdoor venues like Lotus Garden and Royal Garden.
            </p>
            <ul className="space-y-4 mb-10">
              <li className="flex items-center gap-3"><CheckCircle2 className="text-primary" /> Indoor Venues (Sky Mahal, Rani Mahal)</li>
              <li className="flex items-center gap-3"><CheckCircle2 className="text-primary" /> Outdoor Partner Venues (Lotus Garden)</li>
              <li className="flex items-center gap-3"><CheckCircle2 className="text-primary" /> Custom Decor & In-house Catering</li>
            </ul>
            <Link to="/events" className="btn-luxury inline-block">Explore Venues</Link>
          </div>
          <div className="lg:w-1/2 relative" data-aos="fade-left">
            <div className="relative z-10 rounded-sm overflow-hidden border-8 border-white/10">
              <img src="/assets/hero-3.png" alt="Wedding Event" className="w-full" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-64 h-64 bg-primary/20 -z-10"></div>
          </div>
        </div>
      </section>

      {/* Dining Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row-reverse items-center gap-16">
          <div className="lg:w-1/2" data-aos="fade-left">
            <h2 className="text-primary font-luxury tracking-widest uppercase mb-4">Dining Experience</h2>
            <h3 className="text-4xl md:text-5xl font-luxury text-accent mb-8">Swad Mahal Restaurant</h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Indulge in a culinary journey at Swad Mahal, where we serve authentic flavors prepared by master chefs. 
              We also provide premium indoor and outdoor catering services for all types of events.
            </p>
            <Link to="/dining" className="btn-luxury inline-block">View Menu</Link>
          </div>
          <div className="lg:w-1/2" data-aos="fade-right">
            <div className="grid grid-cols-2 gap-4">
              <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=400" alt="Restaurant 1" className="rounded-sm shadow-lg h-48 w-full object-cover" />
              <img src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=400" alt="Restaurant 2" className="rounded-sm shadow-lg mt-8 h-48 w-full object-cover" />
              <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=400" alt="Food 1" className="rounded-sm shadow-lg h-48 w-full object-cover" />
              <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=400" alt="Food 2" className="rounded-sm shadow-lg mt-8 h-48 w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 text-center mb-16" data-aos="fade-up">
          <h2 className="text-primary font-luxury tracking-widest uppercase mb-4">Guest Reviews</h2>
          <h3 className="text-4xl font-luxury text-accent">What Our Clients Say</h3>
        </div>
        
        <div className="max-w-4xl mx-auto px-4" data-aos="zoom-in">
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 4000 }}
            pagination={{ clickable: true }}
            loop
            className="pb-16"
          >
            {[1, 2, 3].map((i) => (
              <SwiperSlide key={i}>
                <div className="text-center bg-white p-12 shadow-xl border-t-8 border-primary">
                  <div className="flex justify-center mb-6 text-primary">
                    <Star fill="currentColor" />
                    <Star fill="currentColor" />
                    <Star fill="currentColor" />
                    <Star fill="currentColor" />
                    <Star fill="currentColor" />
                  </div>
                  <p className="text-xl italic text-gray-700 leading-relaxed mb-8">
                    "The service at Hotel Green was exceptional. Our wedding was handle with such professionalism and elegance. The food by Swad Mahal was the talk of the town!"
                  </p>
                  <h5 className="font-bold text-accent uppercase tracking-widest">— Rajesh & Sunita Sharma</h5>
                  <p className="text-sm text-primary mt-1">Wedding Clients</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary opacity-90 z-0"></div>
        <img src="/assets/hero-2.png" className="absolute inset-0 w-full h-full object-cover mix-blend-multiply z-0" alt="CTA BG" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-center text-white" data-aos="fade-up">
          <h2 className="text-4xl md:text-6xl font-luxury mb-8">Plan Your Dream Event With Us Today</h2>
          <p className="text-xl mb-12 opacity-90 font-light tracking-wide max-w-2xl mx-auto">
            Our expert event planners and hospitality team are ready to assist you in creating memorable celebrations.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/contact" className="px-10 py-5 bg-accent text-white font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-accent transition-all text-sm">
              Enquire Now
            </Link>
            <a href="tel:+919876543210" className="px-10 py-5 bg-white text-accent font-bold uppercase tracking-[0.2em] hover:bg-accent hover:text-white transition-all text-sm">
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
