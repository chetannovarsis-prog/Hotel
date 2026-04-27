import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Mail, ArrowRight, CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { toast } from 'react-toastify';
import Seo from '../components/Seo';

const openings = [
  {
    role: 'Front Desk Executive',
    dept: 'Hospitality',
    type: 'Full-time',
    exp: '1â€“3 years',
    desc: 'Be the first smile our guests see. Handle check-ins, reservations, and guest queries with warmth and precision.'
  },
  {
    role: 'Senior Chef â€“ Indian Cuisine',
    dept: 'Culinary / Swad Mahal',
    type: 'Full-time',
    exp: '4â€“7 years',
    desc: 'Lead our Swad Mahal kitchen with authentic regional expertise. Design seasonal menus and manage kitchen operations.'
  },
  {
    role: 'Event Coordinator',
    dept: 'Events & Banquets',
    type: 'Full-time',
    exp: '2â€“5 years',
    desc: 'Plan and execute flawless weddings, corporate events, and banquets â€” from first enquiry to final farewell.'
  },
  {
    role: 'Outdoor Catering Supervisor',
    dept: 'Catering',
    type: 'Full-time',
    exp: '2â€“4 years',
    desc: 'Manage outdoor catering operations for large-scale events at partner venues (Lotus Garden, Royal Garden and more).'
  },
  {
    role: 'Marketing Executive (Digital)',
    dept: 'Marketing',
    type: 'Full-time',
    exp: '1â€“3 years',
    desc: 'Drive Hotel Green\'s digital presence through SEO, social media, and campaign management. Hotel/hospitality background preferred.'
  },
  {
    role: 'Housekeeping Attendant',
    dept: 'Rooms & Accommodation',
    type: 'Full-time',
    exp: 'Fresher welcome',
    desc: 'Maintain our world-class rooms to the highest standards of cleanliness and luxury presentation.'
  },
];

const perks = [
  'Competitive salary & performance bonuses',
  'Meals during shifts at Swad Mahal',
  'Accommodation allowance for eligible roles',
  'Training & skill development programs',
  'Festival & event bonuses',
  'Positive, team-first work culture',
];

const Careers = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState('');
  const [loading, setLoading] = useState(false);
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    message: ''
  });

  const handleApply = (role) => {
    setSelectedRole(role);
    setFormData({ ...formData, position: role });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(`${API_BASE_URL}/api/careers`, {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        position: selectedRole,
        message: formData.message
      });

      toast.success('Application submitted successfully! Check your email for confirmation.');
      setIsModalOpen(false);
      setFormData({ name: '', email: '', phone: '', position: '', message: '' });
    } catch (error) {
      toast.error('Failed to submit application. Please try again.');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-secondary min-h-screen">
      <Seo
        title="Careers at Hotel Green"
        description="Join Hotel Green's hospitality team across front desk, culinary, events, marketing, and operations roles."
        path="/careers"
        keywords="hotel jobs, hospitality careers, hotel green careers"
      />

      {/* Hero */}
      <section className="bg-accent pt-32 pb-24 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(#c5a059 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <p className="text-primary tracking-[0.4em] uppercase text-xs font-bold mb-4">Join Our Family</p>
          <h1 className="text-5xl md:text-7xl font-luxury mb-6">Careers at<br />Hotel Green</h1>
          <p className="text-gray-300 font-light max-w-2xl text-lg leading-relaxed">
            We are always looking for passionate, dedicated individuals who believe that hospitality is more than a job â€” it's a calling.
          </p>
        </div>
      </section>

      {/* Culture section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div data-aos="fade-right">
            <p className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-4">Why Hotel Green?</p>
            <h2 className="text-4xl font-luxury text-accent mb-8 leading-tight">
              Grow With The Best<br />In Hospitality
            </h2>
            <p className="text-gray-600 font-light leading-relaxed mb-8 text-lg">
              At Hotel Green, every team member plays a vital role in delivering unforgettable guest experiences. We invest in our people â€” providing training, mentorship, and a culture where excellence is celebrated.
            </p>
            <ul className="space-y-4">
              {perks.map((p, i) => (
                <li key={i} className="flex items-start gap-4">
                  <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-sm">{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div data-aos="fade-left">
            <img
              src="/assets/restaurant.png"
              alt="Hotel Green Team"
              className="w-full h-[500px] object-cover rounded-sm shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16" data-aos="fade-up">
            <p className="text-primary font-bold text-xs uppercase tracking-[0.3em] mb-4">We're Hiring</p>
            <h2 className="text-4xl font-luxury text-accent">Open Positions</h2>
            <div className="w-20 h-[2px] bg-primary mx-auto mt-6 opacity-40" />
          </div>

          <div className="space-y-6">
            {openings.map((job, i) => (
              <div
                key={i}
                className="bg-white border border-gray-100 p-8 shadow-sm hover:border-primary hover:shadow-lg transition-all duration-400 group"
                data-aos="fade-up"
                data-aos-delay={i * 80}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex-1">
                    <div className="flex flex-wrap gap-3 mb-4">
                      <span className="bg-primary/10 text-primary text-[9px] font-bold uppercase tracking-[2px] px-3 py-1 rounded-full">{job.dept}</span>
                      <span className="bg-accent/5 text-accent text-[9px] font-bold uppercase tracking-[2px] px-3 py-1 rounded-full">{job.type}</span>
                      <span className="bg-gray-100 text-gray-500 text-[9px] font-bold uppercase tracking-[2px] px-3 py-1 rounded-full">Exp: {job.exp}</span>
                    </div>
                    <h3 className="text-xl font-serif text-accent mb-3 group-hover:text-primary transition-colors">{job.role}</h3>
                    <p className="text-gray-500 text-sm font-light leading-relaxed">{job.desc}</p>
                  </div>
                  <button
                    onClick={() => handleApply(job.role)}
                    className="shrink-0 flex items-center gap-2 bg-primary text-white px-8 py-3 font-bold uppercase tracking-widest text-xs hover:bg-accent transition-all"
                  >
                    Apply Now <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* General application */}
          <div className="mt-16 bg-accent text-white p-12 text-center" data-aos="fade-up">
            <Briefcase size={40} className="text-primary mx-auto mb-6" />
            <h3 className="text-3xl font-luxury mb-4">Don't See Your Role?</h3>
            <p className="text-gray-300 mb-8 font-light max-w-xl mx-auto">
              We're always open to talented individuals. Submit your details and we'll reach out when a suitable opportunity arises.
            </p>
            <button
              onClick={() => {
                setSelectedRole('General Application');
                setFormData({ ...formData, position: 'General Application' });
                setIsModalOpen(true);
              }}
              className="inline-flex items-center gap-3 bg-primary text-white px-12 py-4 font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-accent transition-all"
            >
              <Mail size={18} /> Submit Your Details
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-luxury text-accent mb-6">Questions About Working With Us?</h2>
          <p className="text-gray-600 mb-8 font-light">Reach out to our HR team â€” we'd love to start a conversation.</p>
          <Link to="/contact" className="btn-luxury inline-flex items-center gap-2">
            Contact HR Team <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Application Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[2rem] w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="sticky top-0 px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-white">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-accent">Apply for Position</h3>
                  <p className="text-sm text-gray-500 mt-1">{selectedRole}</p>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 hover:text-accent transition-all"
                >
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-8 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-2 block">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-700 mb-2 block">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all"
                    placeholder="+91 98765 43210"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-700 mb-2 block">Cover Letter</label>
                  <textarea
                    rows="5"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none transition-all resize-none"
                    placeholder="Tell us why you'd be a great fit for this role..."
                  />
                </div>

                <p className="text-xs text-gray-500">
                  By submitting this application, you acknowledge that your information will be used to process your career application and we may contact you about future opportunities.
                </p>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-6 py-3 border border-gray-200 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-accent transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Submitting...' : 'Submit Application'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Careers;
