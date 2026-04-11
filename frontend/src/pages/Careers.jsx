import { Link } from 'react-router-dom';
import { Briefcase, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';

const openings = [
  {
    role: 'Front Desk Executive',
    dept: 'Hospitality',
    type: 'Full-time',
    exp: '1–3 years',
    desc: 'Be the first smile our guests see. Handle check-ins, reservations, and guest queries with warmth and precision.'
  },
  {
    role: 'Senior Chef – Indian Cuisine',
    dept: 'Culinary / Swad Mahal',
    type: 'Full-time',
    exp: '4–7 years',
    desc: 'Lead our Swad Mahal kitchen with authentic regional expertise. Design seasonal menus and manage kitchen operations.'
  },
  {
    role: 'Event Coordinator',
    dept: 'Events & Banquets',
    type: 'Full-time',
    exp: '2–5 years',
    desc: 'Plan and execute flawless weddings, corporate events, and banquets — from first enquiry to final farewell.'
  },
  {
    role: 'Outdoor Catering Supervisor',
    dept: 'Catering',
    type: 'Full-time',
    exp: '2–4 years',
    desc: 'Manage outdoor catering operations for large-scale events at partner venues (Lotus Garden, Royal Garden and more).'
  },
  {
    role: 'Marketing Executive (Digital)',
    dept: 'Marketing',
    type: 'Full-time',
    exp: '1–3 years',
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
  return (
    <div className="bg-secondary min-h-screen">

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
            We are always looking for passionate, dedicated individuals who believe that hospitality is more than a job — it's a calling.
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
              At Hotel Green, every team member plays a vital role in delivering unforgettable guest experiences. We invest in our people — providing training, mentorship, and a culture where excellence is celebrated.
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
                  <a
                    href={`mailto:careers@hotelgreen.com?subject=Application for ${job.role}`}
                    className="shrink-0 flex items-center gap-2 bg-primary text-white px-8 py-3 font-bold uppercase tracking-widest text-xs hover:bg-accent transition-all"
                  >
                    Apply Now <ArrowRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* General application */}
          <div className="mt-16 bg-accent text-white p-12 text-center" data-aos="fade-up">
            <Briefcase size={40} className="text-primary mx-auto mb-6" />
            <h3 className="text-3xl font-luxury mb-4">Don't See Your Role?</h3>
            <p className="text-gray-300 mb-8 font-light max-w-xl mx-auto">
              We're always open to talented individuals. Send us your CV and we'll reach out when a suitable opportunity arises.
            </p>
            <a
              href="mailto:careers@hotelgreen.com?subject=General Application"
              className="inline-flex items-center gap-3 bg-primary text-white px-12 py-4 font-bold uppercase tracking-widest text-xs hover:bg-white hover:text-accent transition-all"
            >
              <Mail size={18} /> Send Your CV
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-luxury text-accent mb-6">Questions About Working With Us?</h2>
          <p className="text-gray-600 mb-8 font-light">Reach out to our HR team — we'd love to start a conversation.</p>
          <Link to="/contact" className="btn-luxury inline-flex items-center gap-2">
            Contact HR Team <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Careers;
