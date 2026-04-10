const About = () => {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <section className="bg-accent py-24 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-luxury mb-8" data-aos="fade-down">Defining Luxury Since 1998</h1>
          <p className="text-lg text-gray-400 font-light leading-relaxed" data-aos="fade-up">
            Hotel Green was founded with a single vision: to create a sanctuary where luxury meets heritage. Over the decades, we have evolved into the city's premier destination for exquisite stays and grand celebrations.
          </p>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2" data-aos="fade-right">
            <h2 className="text-primary font-luxury tracking-widest uppercase mb-4">Our Mission</h2>
            <h3 className="text-4xl font-luxury text-accent mb-8">Excellence In Every Detail</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our mission is to provide an unmatched hospitality experience. We believe that true luxury lies in the details—from the thread count of our linens to the precision of our event planning.
            </p>
            <div className="grid grid-cols-2 gap-8 text-center pt-8">
              <div>
                <span className="text-5xl font-luxury text-primary block mb-2">25+</span>
                <span className="text-xs uppercase tracking-widest font-bold text-accent">Years Of Excellence</span>
              </div>
              <div>
                <span className="text-5xl font-luxury text-primary block mb-2">1200+</span>
                <span className="text-xs uppercase tracking-widest font-bold text-accent">Weddings Hosted</span>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2" data-aos="fade-left">
            <img src="/assets/hero-1.png" alt="Hotel Interior" className="rounded-sm shadow-2xl" />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 text-center mb-16">
          <h2 className="text-3xl font-luxury text-accent uppercase tracking-[0.2em]">Our specialized Services</h2>
        </div>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Luxury Stay', desc: 'World-class rooms and suites designed for ultimate comfort.' },
            { title: 'Event Planning', desc: 'End-to-end coordination for weddings and corporate gatherings.' },
            { title: 'Exquisite Dining', desc: 'Culinary masterpieces served in our signature restaurant.' }
          ].map((s, i) => (
            <div key={i} className="bg-white p-12 text-center shadow-sm">
              <h4 className="text-2xl font-luxury text-accent mb-4">{s.title}</h4>
              <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;