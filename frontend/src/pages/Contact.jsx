import { Mail, Phone, MapPin, Globe, Clock } from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm';

const Contact = () => {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="bg-accent py-20 text-white text-center">
        <h1 className="text-5xl font-luxury mb-4" data-aos="fade-down">Contact Us</h1>
        <p className="text-primary tracking-[0.3em] uppercase text-sm" data-aos="fade-up">Get In Touch With Our Experts</p>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Info Side */}
          <div className="lg:w-1/2 space-y-12" data-aos="fade-right">
            <div>
              <h2 className="text-4xl font-luxury text-accent mb-6">Let's Create<br />Something Special</h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Whether it's a dream wedding, a corporate event, or a luxury stay, our team is here to ensure every detail is perfect. Reach out to us for enquiries, bookings, or site visits.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-accent uppercase text-xs tracking-widest mb-1">Call Us</h4>
                  <p className="text-gray-600 text-sm">+91 98765 43210</p>
                  <p className="text-gray-600 text-sm">+91 12345 67890</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-accent uppercase text-xs tracking-widest mb-1">Email Us</h4>
                  <p className="text-gray-600 text-sm">info@hotelgreenpark.com</p>
                  <p className="text-gray-600 text-sm">events@hotelgreenpark.com</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-accent uppercase text-xs tracking-widest mb-1">Visit Us</h4>
                  <p className="text-gray-600 text-sm">123 Luxury Avenue, Wedding District</p>
                  <p className="text-gray-600 text-sm">City - 456789</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-accent uppercase text-xs tracking-widest mb-1">Working Hours</h4>
                  <p className="text-gray-600 text-sm">Open 24 / 7 for Stay</p>
                  <p className="text-gray-600 text-sm">Event Desk: 9AM - 8PM</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full h-80 bg-gray-200 rounded-sm relative overflow-hidden group border-4 border-white shadow-xl">
              <img 
                src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=800" 
                alt="Location Map" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-accent/20 flex items-center justify-center">
                <div className="bg-white px-6 py-3 rounded-sm shadow-lg text-accent font-bold uppercase tracking-widest text-xs">
                  View On Google Maps
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-1/2" data-aos="fade-left">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
