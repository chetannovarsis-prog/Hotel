import { useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import {
  Wifi,
  Tv,
  Coffee,
  Utensils,
  CheckCircle2,
  ArrowRight,
  Car,
  Clock,
  ShieldCheck,
  MapPin,
  Star,
  Info,
  Plane,
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import AutoPlayVideoTile from '../components/AutoPlayVideoTile';
import Seo from '../components/Seo';


// Since Swiper styles are imported in main or Hero, we can just use the components.

const Home = () => {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const rooms = [
    {
      id: 1,
      name: 'Deluxe Room',
      image: '/assets/room-deluxe.png',
      price: '4,500',
      info: 'Comfortable stay with modern amenities, perfect for short visits.'
    },
    {
      id: 2,
      name: 'Premium Room',
      image: '/assets/premium-room.webp',
      price: '6,500',
      info: 'Spacious room with a beautiful city view and premium decor.'
    },
    {
      id: 3,
      name: 'Suite Room',
      image: '/assets/suit-room.webp',
      price: '10,500',
      info: 'The ultimate luxury experience with an expansive living area.'
    }
  ];

  const facilities = [
    { icon: <Wifi size={32} />, title: 'High-Speed Wi-Fi', desc: 'Complimentary premium internet across the hotel.' },
    { icon: <Car size={32} />, title: 'Valet Parking', desc: 'Secure parking with dedicated valet assistance.' },
    { icon: <Coffee size={32} />, title: 'Complimentary Breakfast', desc: 'Start your day with a rich buffet spread.' },
    { icon: <Clock size={32} />, title: '24/7 Room Service', desc: 'Exquisite dining available around the clock.' },
    { icon: <Car size={32} />, title: 'Pick Up & Drop', desc: 'We\'ll pick you up from the airport while you relax.' },
    { icon: <MapPin size={32} />, title: 'Prime Location', desc: 'Situated in the heart of the wedding district.' },
  ];

  const galleryVideos = [
    '/videos/gallery1.mp4',
    '/videos/gallery2.mp4',
    '/videos/gallery3.mp4',
    '/videos/gallery4.mp4',
    '/videos/gallery5.mp4',
    '/videos/gallery6.mp4',
    '/videos/gallery7.mp4'
  ];

  const handleNextVideo = () => {
    setLightboxIndex((prev) => (prev + 1) % galleryVideos.length);
  };

  const handlePrevVideo = () => {
    setLightboxIndex((prev) => (prev - 1 + galleryVideos.length) % galleryVideos.length);
  };

  return (
    <div className="bg-secondary min-h-screen">
      <Seo
        title="Hotel Green | Luxury Stay, Events, Dining & Catering"
        description="Experience luxury rooms, banquet venues, wedding lawns, and premium dining at Hotel Green with complete event and catering services."
        path="/"
        keywords="hotel green, luxury hotel, banquet hall, wedding venue, rooms, dining, catering"
      />
      <Hero />

      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center" data-aos="fade-up">
          <h2 className="text-primary font-luxury text-xl mb-4 tracking-widest uppercase">Welcome To Hotel Green</h2>
          <h3 className="text-4xl md:text-5xl font-luxury text-accent mb-8 leading-tight">
            Comfortable Stay & Elegant Events<br />In The Heart Of The City
          </h3>
          <p className="max-w-3xl mx-auto text-gray-600 leading-relaxed text-lg font-light">
            Whether you're looking for a comfortable stay, planning a corporate meeting, or dreaming of a grand wedding, Hotel Green provides the perfect blend of elegance and exceptional hospitality.
          </p>
        </div>
      </section>

      {/* Rooms Overview */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6" data-aos="fade-right">
            <div>
              <h2 className="text-primary font-luxury tracking-[0.2em] uppercase mb-4 text-sm font-bold">Accommodations</h2>
              <h3 className="text-4xl md:text-5xl font-luxury text-accent">Signature Rooms</h3>
            </div>
            <Link to="/rooms" className="btn-luxury inline-flex items-center gap-2">
              Explore All Rooms <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {rooms.map((room) => (
              <div key={room.id} className="bg-white group cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500 rounded-sm overflow-hidden" data-aos="fade-up" data-aos-delay={room.id * 100}>
                <div className="relative overflow-hidden h-80">
                  <img src={room.image} alt={room.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-6 right-6 bg-white/95 px-4 py-2 text-sm font-bold text-accent tracking-widest shadow-lg">
                    ₹{room.price} / Night
                  </div>
                </div>
                <div className="p-10">
                  <h4 className="text-3xl font-luxury mb-4 text-accent group-hover:text-primary transition-colors">{room.name}</h4>
                  <p className="text-gray-500 text-sm mb-8 leading-relaxed font-light">{room.info}</p>
                  <div className="flex justify-between items-center text-primary border-t border-gray-100 pt-6">
                    <div className="flex gap-4">
                      <Wifi size={20} />
                      <Tv size={20} />
                      <Coffee size={20} />
                    </div>
                    <Link to="/rooms" className="text-xs uppercase tracking-widest font-bold hover:text-accent transition-colors">Details →</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Events & Venues Highlight */}
      <section className="py-24 bg-accent text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2" data-aos="fade-right">
            <h2 className="text-primary font-luxury tracking-[0.2em] uppercase mb-4 text-sm font-bold">Grand Celebrations</h2>
            <h3 className="text-4xl md:text-5xl font-luxury mb-8 leading-tight">Host Spectacular Events Up To 1000+ Guests</h3>
            <p className="text-gray-300 mb-8 leading-relaxed font-light text-lg">
              We specialize in grand outdoor weddings and premium large-scale setups. Partner with us for a seamless, majestic event experience.
            </p>

            <div className="bg-white/5 border border-white/10 p-6 rounded-lg mb-10">
              <h4 className="text-primary font-bold uppercase tracking-widest text-sm mb-4 border-b border-white/10 pb-4">Our Venue Portfolio</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="text-primary shrink-0 mt-1" size={20} />
                  <span className="text-gray-300 font-light text-sm">Indoor Extravaganza: Sky Mahal & Rani Mahal</span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle2 className="text-primary shrink-0 mt-1" size={20} />
                  <span className="text-white font-medium text-sm">Grand Lawn Weddings: Lotus Garden & Royal Garden</span>
                </li>
                <li className="flex items-start gap-4">
                  <Info className="text-primary/60 shrink-0 mt-1" size={18} />
                  <span className="text-gray-400 italic text-xs leading-relaxed">
                    Note: You can join the independently owned Lotus & Royal Gardens based on their availability. We handle complete catering and elite decor.
                  </span>
                </li>
              </ul>
            </div>

            <Link to="/events" className="btn-luxury inline-flex items-center gap-2">
              View Event Spaces <ArrowRight size={18} />
            </Link>
          </div>
          <div className="lg:w-1/2 relative" data-aos="fade-left">
            <div className="relative z-10 rounded-sm overflow-hidden border-8 border-white/10 shadow-2xl">
              <img src="/assets/home.webp" alt="Wedding Event Setup" className="w-full object-cover h-[600px] hover:scale-105 transition-transform duration-1000" />
            </div>

            {/* Design Accent Box */}
            <div className="absolute -bottom-10 -left-10 bg-primary p-8 text-center text-white font-serif z-20 shadow-2xl">
              <span className="block text-4xl mb-2">1000+</span>
              <span className="text-xs uppercase tracking-widest font-sans">Guest Capacity<br />Lawns</span>
            </div>
            <div className="absolute -top-6 -right-6 w-64 h-64 bg-primary/20 -z-10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </section>

      {/* Dining & Catering Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row-reverse items-center gap-20">
          <div className="lg:w-1/2" data-aos="fade-left">
            <h2 className="text-primary font-luxury tracking-[0.2em] uppercase mb-4 text-sm font-bold">Culinary Excellence</h2>
            <h3 className="text-4xl md:text-5xl font-luxury text-accent mb-8 leading-tight">Exquisite Dining & Masters Of Catering</h3>
            <p className="text-gray-600 mb-8 leading-relaxed font-light text-lg">
              Indulge in a sensory culinary journey. From intimate dinners to grand banquets, our master chefs curate menus that elevate every occasion.
            </p>

            <ul className="space-y-6 mb-10">
              <li className="flex items-center gap-4 text-accent font-medium text-lg">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary"><Utensils size={20} /></div>
                The Swad Mahal (Our Signature Restaurant)
              </li>
              <li className="flex items-center gap-4 text-accent font-medium text-lg">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary"><Coffee size={20} /></div>
                Hotel Indoor & Banquet Catering
              </li>
              <li className="flex items-center gap-4 text-accent font-medium text-lg">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary"><Car size={20} /></div>
                Premium Outdoor Catering
              </li>
            </ul>

            <Link to="/dining" className="btn-luxury inline-flex items-center gap-2">Discover Menus <ArrowRight size={18} /></Link>
          </div>
          <div className="lg:w-1/2" data-aos="fade-right">
            <div className="grid grid-cols-2 gap-6 relative">
              <img src="/assets/home3.webp" alt="Restaurant Interior" className="rounded-sm shadow-xl h-64 w-full object-cover" />
              <img src="/assets/home2.webp" alt="Gourmet Food" className="rounded-sm shadow-xl mt-12 h-64 w-full object-cover" />

              {/* Decorative center badge */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-2xl border-4 border-secondary z-10 text-primary">
                <Star size={32} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hotel Facilities / USP */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="mb-16" data-aos="fade-up">
            <h2 className="text-primary font-luxury tracking-[0.2em] uppercase mb-4 text-sm font-bold">Key Highlights</h2>
            <h3 className="text-4xl md:text-5xl font-luxury text-accent">Our Hotel Facilities</h3>
            <div className="w-24 h-1 bg-primary mx-auto mt-6 opacity-30"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
            {facilities.map((fac, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group" data-aos="fade-up" data-aos-delay={idx * 100}>
                <div className="w-20 h-20 rounded-full border border-primary/20 bg-white flex items-center justify-center text-primary mb-6 transition-transform duration-500 group-hover:scale-110 shadow-sm group-hover:shadow-primary/20 group-hover:border-primary">
                  {fac.icon}
                </div>
                <h4 className="text-xl font-serif text-accent mb-3">{fac.title}</h4>
                <p className="text-gray-500 font-light text-sm">{fac.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview : Stories of Luxury */}
      <section className="py-24 bg-primary/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col md:flex-row justify-between items-end gap-6" data-aos="fade-down">
          <div>
            <h2 className="text-primary font-luxury tracking-[0.2em] uppercase mb-4 text-sm font-bold">Gallery Preview</h2>
            <h3 className="text-4xl md:text-5xl font-luxury text-gray-800">Stories of Luxury - Watch Our Journey</h3>
          </div>
          <Link to="/gallery" className="text-primary uppercase tracking-widest font-bold text-xs hover:text-white transition-colors border-b border-primary pb-1">
            View Full Gallery
          </Link>
        </div>

        <div className="w-full relative px-6 md:px-12" data-aos="fade-in">
          <button className="swiper-button-prev-custom absolute left-0 md:left-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-gray-600 hover:bg-primary backdrop-blur-md text-white rounded-full flex items-center justify-center transition-all duration-300 z-10 hidden md:flex border border-white/20">
            <ChevronLeft size={24} />
          </button>

          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={16}
            slidesPerView={1.2}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2.2 },
              1024: { slidesPerView: 3 },
              1440: { slidesPerView: 4 }
            }}
            loop={true}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            className="w-full video-swiper pb-8"
          >
            {galleryVideos.map((vid, i) => (
              <SwiperSlide key={i}>
                <div
                  className="aspect-[9/16] relative group cursor-pointer overflow-hidden rounded-lg shadow-2xl border border-white/5"
                  onClick={() => setLightboxIndex(i)}
                >
                  <AutoPlayVideoTile mp4Url={vid} className="w-full h-full object-cover" />
                  <div className="absolute inset-0  group-hover:bg-black/10 transition-colors duration-500 flex items-center justify-center">
                    <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-50 group-hover:scale-100" size={48} />
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <button className="swiper-button-next-custom absolute right-0 md:right-2 top-1/2 -translate-y-1/2 w-12 h-12 bg-gray-600 hover:bg-primary backdrop-blur-md text-white rounded-full flex items-center justify-center transition-all duration-300 z-10 hidden md:flex border border-white/20">
            <ChevronRight size={24} />
          </button>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/85 backdrop-blur-md"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            onClick={(e) => { e.stopPropagation(); handlePrevVideo(); }}
            className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 bg-white/10 hover:bg-white/25 text-white rounded-full flex items-center justify-center transition-all backdrop-blur-md z-20 border border-white/30"
            aria-label="Previous video"
          >
            <ChevronLeft size={28} />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); handleNextVideo(); }}
            className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 bg-white/10 hover:bg-white/25 text-white rounded-full flex items-center justify-center transition-all backdrop-blur-md z-20 border border-white/30"
            aria-label="Next video"
          >
            <ChevronRight size={28} />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); setLightboxIndex(null); }}
            className="absolute top-4 right-4 md:top-6 md:right-8 w-11 h-11 bg-white/15 hover:bg-white/35 text-white rounded-full flex items-center justify-center transition-all backdrop-blur-md z-30 border border-white/30"
            aria-label="Close lightbox"
          >
            <X size={20} />
          </button>

          <div
            className="relative w-full max-w-xl rounded-[28px] overflow-hidden bg-neutral-950 border border-white/20 shadow-[0_24px_80px_rgba(0,0,0,0.55)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className=" max-h-[88vh]">
              <div className="relative bg-black min-h-[62vh] max-h-[88vh] overflow-hidden flex items-center justify-center">
                <video
                  key={galleryVideos[lightboxIndex]}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="w-full h-full object-contain"
                >
                  <source src={galleryVideos[lightboxIndex]?.replace(/\.mp4(\?.*)?$/i, '.webm$1')} type="video/webm" />
                  <source src={galleryVideos[lightboxIndex]} type="video/mp4" />
                </video>
              </div>

              {/* <div className="hidden md:flex flex-col justify-between bg-[linear-gradient(180deg,#f8f6f1_0%,#efe7d6_100%)] text-accent p-7 border-l border-black/10">
                <div>
                  <p className="text-[10px] tracking-[0.34em] uppercase text-accent/70 mb-3">Stories of Luxury</p>
                  <h3 className="text-2xl font-luxury leading-tight mb-3">Watch Our Journey</h3>
                  <p className="text-sm text-accent/70 leading-relaxed">
                    Signature moments from Hotel Green. Use the side arrows to move through every video.
                  </p>
                </div>

                <div className="border-t border-black/10 pt-5">
                  <p className="text-xs tracking-[0.22em] uppercase text-accent/60 mb-2">Current Clip</p>
                  <p className="text-sm font-medium text-accent/90">Video {lightboxIndex + 1} of {galleryVideos.length}</p>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      )}

      {/* Testimonials */}
      <section className="py-24 bg-white relative">
        {/* Background decorative quote mark */}
        <div className="absolute top-10 left-10 text-[20rem] text-secondary font-serif leading-none opacity-50 pointer-events-none select-none">"</div>

        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center" data-aos="zoom-in">
          <div className="mb-12">
            <h2 className="text-primary font-luxury tracking-[0.2em] uppercase mb-4 text-sm font-bold">Guest Reviews</h2>
            <h3 className="text-4xl font-luxury text-accent">What Our Clients Say</h3>
          </div>

          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 5000 }}
            pagination={{ clickable: true }}
            loop
            className="pb-12"
          >
            {[
              { text: "The service at Hotel Green was exceptional. Our wedding was handled with such professionalism and elegance. The catering by Swad Mahal was the talk of the town!", author: "Rajesh & Sunita Sharma", type: "Wedding Clients" },
              { text: "A truly luxurious stay. The suite room was immaculate, and the valet and 24/7 room service made our corporate retreat perfectly flawless.", author: "Vikram Mehta", type: "Corporate Guest" },
              { text: "Hosting our 25th anniversary at the Sky Mahal Banquet was magical. The decor, the food, and the sheer grandeur of the place left us breathless.", author: "Anita Desai", type: "Event Host" }
            ].map((test, i) => (
              <SwiperSlide key={i}>
                <div className="px-4 md:px-12 pb-10">
                  <div className="flex justify-center mb-8 text-primary">
                    <Star fill="currentColor" size={24} className="mx-1" />
                    <Star fill="currentColor" size={24} className="mx-1" />
                    <Star fill="currentColor" size={24} className="mx-1" />
                    <Star fill="currentColor" size={24} className="mx-1" />
                    <Star fill="currentColor" size={24} className="mx-1" />
                  </div>
                  <p className="text-xl md:text-2xl italic text-gray-700 leading-relaxed mb-10 font-light">
                    "{test.text}"
                  </p>
                  <h5 className="font-bold text-accent uppercase tracking-[0.2em]">{test.author}</h5>
                  <div className="text-sm text-primary mt-2 flex items-center justify-center gap-2">
                    <div className="w-4 h-[1px] bg-primary"></div>
                    <span>{test.type}</span>
                    <div className="w-4 h-[1px] bg-primary"></div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-accent z-0"></div>
        {/* Subtle patterned overlay */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#c5a059 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white" data-aos="fade-up">
          <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
            Plan Your Event With Us <span className="text-primary italic">Today</span>
          </h2>
          <p className="text-lg mb-12 opacity-80 font-light tracking-wide max-w-2xl mx-auto">
            Our expert planners and elite hospitality team are standing by to transform your vision into an unforgettable masterpiece.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/contact" className="px-12 py-5 bg-primary text-white font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-accent transition-all text-sm shadow-xl">
              Enquire Now
            </Link>
            <a href="tel:+919876543210" className="px-12 py-5 bg-transparent border border-white text-white font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-accent transition-all text-sm">
              Call Us Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
