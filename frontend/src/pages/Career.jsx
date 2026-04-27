import Seo from '../components/Seo';

// --- CAREER PAGE ---
const Career = () => {
  const jobs = [
    { title: 'Event Coordinator', department: 'Events', type: 'Full-time' },
    { title: 'Front Desk Executive', department: 'Hospitality', type: 'Full-time' },
    { title: 'Sous Chef', department: 'Catering/Swad Mahal', type: 'Full-time' },
    { title: 'Housekeeping Supervisor', department: 'Management', type: 'Full-time' },
  ];

  return (
    <div className="pt-24 min-h-screen bg-white">
      <Seo
        title="Career Opportunities | Hotel Green"
        description="Discover current job openings at Hotel Green and apply to join our luxury hospitality and events team."
        path="/career"
        keywords="career opportunities, hotel jobs, hotel green"
      />
      <section className="bg-accent py-20 text-white text-center px-4">
        <h1 className="text-5xl font-luxury mb-4" data-aos="fade-down">Join Our Team</h1>
        <p className="text-primary tracking-[0.3em] uppercase text-sm" data-aos="fade-up">Grow Your Career with Hotel Green</p>
      </section>

      <section className="py-20 max-w-5xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-luxury text-accent mb-6">Current Openings</h2>
          <p className="text-gray-600">We are always looking for passionate individuals to join our luxury hospitality family.</p>
        </div>

        <div className="space-y-6">
          {jobs.map((job, i) => (
            <div key={i} className="flex flex-col md:flex-row justify-between items-center p-8 bg-secondary rounded-sm hover:shadow-lg transition-all border-l-4 border-transparent hover:border-primary">
              <div className="text-center md:text-left mb-6 md:mb-0">
                <h3 className="text-xl font-bold text-accent mb-1">{job.title}</h3>
                <p className="text-sm text-gray-500 uppercase tracking-widest">{job.department} | {job.type}</p>
              </div>
              <button className="btn-luxury text-sm px-8">Apply Now</button>
            </div>
          ))}
        </div>

        <div className="mt-20 p-12 bg-accent text-white rounded-sm text-center">
          <h3 className="text-2xl font-luxury mb-4">Don't see a matching role?</h3>
          <p className="text-gray-400 mb-8">Send your resume to careers@hotelgreenpark.com and we'll keep you in our talent pool.</p>
          <a href="mailto:careers@hotelgreenpark.com" className="text-primary font-bold hover:underline">Send Resume →</a>
        </div>
      </section>
    </div>
  );
};

export default Career;
