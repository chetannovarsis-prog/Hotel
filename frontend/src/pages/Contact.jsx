import { useState } from 'react';
import axios from 'axios';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, Info } from 'lucide-react';

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
);

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: 'Grand Wedding',
    message: '',
    outdoorDisclaimerAccepted: false
  });
  const [status, setStatus] = useState({ loading: false, success: false, error: null });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.outdoorDisclaimerAccepted) {
      alert('Please accept the outdoor venue disclaimer to proceed.');
      return;
    }
    setStatus({ loading: true, success: false, error: null });
    try {
      await axios.post(`${API_BASE_URL}/api/enquiries`, formData);
      setStatus({ loading: false, success: true, error: null });
      setFormData({ name: '', phone: '', email: '', eventType: 'Grand Wedding', message: '', outdoorDisclaimerAccepted: false });
    } catch (err) {
      setStatus({ loading: false, success: false, error: err.response?.data?.message || 'Something went wrong. Please try again.' });
    }
  };

  return (
    <div className="bg-secondary min-h-screen">

      {/* Header */}
      <section className="bg-accent pt-32 pb-24 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(#c5a059 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <p className="text-primary tracking-[0.4em] uppercase text-xs font-bold mb-4">Hotel Green</p>
          <h1 className="text-5xl md:text-7xl font-luxury mb-6">Contact Us</h1>
          <p className="text-gray-300 font-light max-w-xl text-lg leading-relaxed">
            Reach out for a reservation, event enquiry, catering quote, or general information. We're here 24/7.
          </p>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* LEFT: Info + Map */}
          <div className="space-y-10" data-aos="fade-right">
            <div>
              <p className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-4">Get In Touch</p>
              <h2 className="text-4xl font-luxury text-accent mb-6 leading-tight">
                Let's Create<br />Something Special
              </h2>
              <p className="text-gray-600 leading-relaxed font-light">
                Whether it's a dream wedding, a corporate meeting, or a luxury overnight stay — our dedicated team ensures every detail is flawlessly handled. Reach us via any channel below.
              </p>
            </div>

            {/* Contact methods */}
            <div className="grid sm:grid-cols-2 gap-6">
              <a href="tel:+919876543210" className="group flex items-start gap-4 p-6 bg-white border border-gray-100 shadow-sm hover:border-primary hover:shadow-md transition-all">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-accent text-xs uppercase tracking-widest mb-2">Call Us</h4>
                  <p className="text-gray-600 text-sm">+91 98765 43210</p>
                  <p className="text-gray-500 text-xs mt-1">Available 24/7</p>
                </div>
              </a>

              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 p-6 bg-white border border-gray-100 shadow-sm hover:border-[#25D366] hover:shadow-md transition-all">
                <div className="w-12 h-12 bg-[#25D366]/10 rounded-full flex items-center justify-center text-[#25D366] shrink-0 group-hover:bg-[#25D366] group-hover:text-white transition-all">
                  <WhatsAppIcon />
                </div>
                <div>
                  <h4 className="font-bold text-accent text-xs uppercase tracking-widest mb-2">WhatsApp</h4>
                  <p className="text-gray-600 text-sm">+91 98765 43210</p>
                  <p className="text-gray-500 text-xs mt-1">Quick responses</p>
                </div>
              </a>

              <a href="mailto:info@hotelgreen.com" className="group flex items-start gap-4 p-6 bg-white border border-gray-100 shadow-sm hover:border-primary hover:shadow-md transition-all">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                  <Mail size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-accent text-xs uppercase tracking-widest mb-2">Email Us</h4>
                  <p className="text-gray-600 text-sm">info@hotelgreen.com</p>
                  <p className="text-gray-600 text-sm">events@hotelgreen.com</p>
                </div>
              </a>

              <div className="flex items-start gap-4 p-6 bg-white border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                  <Clock size={22} />
                </div>
                <div>
                  <h4 className="font-bold text-accent text-xs uppercase tracking-widest mb-2">Working Hours</h4>
                  <p className="text-gray-600 text-sm">Stay: Open 24/7</p>
                  <p className="text-gray-600 text-sm">Event Desk: 9AM – 8PM</p>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4 p-6 bg-white border border-gray-100 shadow-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
                <MapPin size={22} />
              </div>
              <div>
                <h4 className="font-bold text-accent text-xs uppercase tracking-widest mb-2">Visit Us</h4>
                <p className="text-gray-600 text-sm leading-relaxed">123 Luxury Avenue, Wedding District<br />City – 456789, India</p>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="rounded-sm overflow-hidden shadow-xl border-4 border-white h-72">
              <iframe
                title="Hotel Green Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.5!2d77.5!3d12.97!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzEyLjAiTiA3N8KwMzAnMDAuMCJF!5e0!3m2!1sen!2sin!4v1630000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* RIGHT: Enquiry Form */}
          <div data-aos="fade-left">
            {status.success ? (
              <div className="bg-white p-14 text-center shadow-lg border-t-8 border-primary">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="text-primary" size={40} />
                </div>
                <h3 className="text-3xl font-luxury mb-4 text-accent">Thank You!</h3>
                <p className="text-gray-600 mb-8">Your enquiry has been received. Our team will contact you shortly.</p>
                <button
                  onClick={() => setStatus({ loading: false, success: false, error: null })}
                  className="btn-luxury px-10"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 shadow-2xl border-t-8 border-primary">
                <h3 className="text-3xl font-luxury mb-2 text-accent">Enquire Now</h3>
                <p className="text-gray-500 text-sm mb-8 font-light">Fill in your details and we'll get back to you within 24 hours.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Full Name *</label>
                    <input
                      type="text" name="name" required value={formData.name} onChange={handleChange}
                      placeholder="Your Full Name"
                      className="w-full border-b-2 border-gray-100 focus:border-primary outline-none py-3 px-1 transition-all bg-transparent"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Phone Number *</label>
                    <input
                      type="tel" name="phone" required value={formData.phone} onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className="w-full border-b-2 border-gray-100 focus:border-primary outline-none py-3 px-1 transition-all bg-transparent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Email (Optional)</label>
                    <input
                      type="email" name="email" value={formData.email} onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full border-b-2 border-gray-100 focus:border-primary outline-none py-3 px-1 transition-all bg-transparent"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Enquiry Type</label>
                    <select
                      name="eventType" value={formData.eventType} onChange={handleChange}
                      className="w-full border-b-2 border-gray-100 focus:border-primary outline-none py-3 px-1 transition-all bg-transparent"
                    >
                      <option>Grand Wedding</option>
                      <option>Meeting & Event</option>
                      <option>Grand Celebration</option>
                      <option>Room Reservation</option>
                      <option>Premium Catering</option>
                      <option>Outdoor Event Support</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2 mb-8">
                  <label className="text-xs uppercase tracking-widest font-bold text-gray-500">Message *</label>
                  <textarea
                    name="message" required value={formData.message} onChange={handleChange}
                    placeholder="Tell us about your requirements, dates, guest count..."
                    rows="4"
                    className="w-full border-b-2 border-gray-100 focus:border-primary outline-none py-3 px-1 transition-all resize-none bg-transparent"
                  />
                </div>

                {/* Outdoor disclaimer checkbox */}
                <div className="mb-8 flex items-start gap-4 bg-primary/5 border border-primary/10 p-5 rounded-sm">
                  <input
                    type="checkbox" name="outdoorDisclaimerAccepted"
                    checked={formData.outdoorDisclaimerAccepted} onChange={handleChange}
                    id="disclaimer"
                    className="mt-1 w-4 h-4 accent-primary shrink-0"
                  />
                  <label htmlFor="disclaimer" className="text-sm text-gray-600 leading-relaxed cursor-pointer flex items-start gap-2">
                    <span>
                      I understand that some outdoor venues (e.g., Lotus Garden, Royal Garden) are <strong className="text-accent">independently managed</strong> by partner owners. Hotel Green provides catering, decoration & coordination. Venue booking & billing are handled separately by the venue owners.
                    </span>
                  </label>
                </div>

                {status.error && <p className="text-red-500 text-sm mb-6">{status.error}</p>}

                <button
                  type="submit"
                  disabled={status.loading}
                  className="w-full bg-accent text-white py-5 font-bold uppercase tracking-[0.3em] hover:bg-primary transition-all flex items-center justify-center gap-3 disabled:bg-gray-400 text-sm"
                >
                  {status.loading ? 'Sending...' : <><Send size={18} /> Send Enquiry</>}
                </button>

                {/* Disclaimer note below form */}
                <div className="mt-6 flex items-start gap-3 text-xs text-gray-400">
                  <Info size={14} className="text-primary shrink-0 mt-0.5" />
                  <p>Some outdoor venues are independently owned. We provide catering and support services. Booking & billing handled by venue owners.</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
