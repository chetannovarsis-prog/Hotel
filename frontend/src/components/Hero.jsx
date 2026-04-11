import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import { Phone, MessageSquare } from 'lucide-react';

const Hero = () => {
  const slides = [
    {
      image: '/assets/hero-1.png',
      title: 'Comfortable Stay',
      subtitle: 'Experience Unmatched Luxury',
    },
    {
      image: '/assets/hero-2.png',
      title: 'Elegant Events',
      subtitle: 'Your Perfect Celebration Starts Here',
    },
    {
      image: '/assets/hero-3.png',
      title: 'Memorable Celebrations',
      subtitle: 'Crafting Stories That Last Forever',
    },
  ];

  return (
    <section className="relative h-screen w-full">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        effect="fade"
        speed={1000}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        navigation
        loop
        className="h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-full w-full">
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="text-center text-white px-4" data-aos="zoom-in">
                  <h1 className="text-5xl md:text-7xl font-luxury mb-4 tracking-wider uppercase">
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl font-light mb-8 tracking-[0.2em] text-primary">
                    {slide.subtitle}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                      href="tel:+919876543210"
                      className="flex items-center justify-center gap-2 bg-white text-accent px-8 py-4 rounded-sm font-bold uppercase tracking-widest hover:bg-primary hover:text-white transition-all"
                    >
                      <Phone size={20} /> Call Now
                    </a>
                    <a
                      href="https://wa.me/919876543210"
                      target="_blank" rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 bg-primary text-white px-8 py-4 rounded-sm font-bold uppercase tracking-widest hover:bg-accent transition-all"
                    >
                      <MessageSquare size={20} /> WhatsApp Now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Hero;
