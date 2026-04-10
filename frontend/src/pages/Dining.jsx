import { Utensils, Coffee, ChefHat, Wine } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dining = () => {
  return (
    <div className="pt-24">
      <section className="relative h-[60vh] flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1200" alt="Dining" className="absolute inset-0 w-full h-full object-cover" />
        <div className="relative z-20 text-center px-4" data-aos="scale-up">
          <h1 className="text-5xl md:text-7xl font-luxury mb-4">Fine Dining</h1>
          <p className="text-primary tracking-[0.4em] uppercase font-light">Culinary Excellence At Swad Mahal</p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2" data-aos="fade-right">
            <h2 className="text-4xl font-luxury text-accent mb-6">Swad Mahal Restaurant</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Swad Mahal is more than just a restaurant; it’s a tribute to authentic Indian flavors and international cuisines. Our master chefs use the freshest local ingredients to create dishes that delight the palate.
            </p>
            <p className="text-gray-600 leading-relaxed mb-10">
              From grand breakfast buffets to intimate candlelight dinners, we offer a range of dining experiences tailored to your mood.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="flex items-center gap-3">
                <div className="text-primary"><Clock size={24} /></div>
                <div>
                  <h5 className="font-bold text-accent text-xs uppercase tracking-widest">Open Daily</h5>
                  <p className="text-gray-500 text-xs text-sm">7:00 AM - 11:30 PM</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-primary"><ChefHat size={24} /></div>
                <div>
                  <h5 className="font-bold text-accent text-xs uppercase tracking-widest">Expert Chefs</h5>
                  <p className="text-gray-500 text-xs text-sm">Gourmet Experience</p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2" data-aos="fade-left">
            <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800" alt="Food Display" className="rounded-sm shadow-2xl" />
          </div>
        </div>
      </section>

      {/* Catering Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 text-center mb-16">
          <h2 className="text-primary font-luxury tracking-widest uppercase mb-2">Beyond The Restaurant</h2>
          <h3 className="text-4xl font-luxury text-accent">Professional Catering Services</h3>
        </div>

        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-10 shadow-sm border-t-4 border-primary" data-aos="fade-up">
            <div className="w-14 h-14 bg-primary/10 flex items-center justify-center rounded-full mb-6 text-primary">
              <Utensils size={28} />
            </div>
            <h4 className="text-2xl font-luxury mb-4 text-accent">Indoor Catering</h4>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              We provide exquisite catering for events hosted within our banquet halls. Choose from a wide variety of menus covering traditional Indian, Continental, and Oriental cuisines.
            </p>
            <ul className="text-sm text-gray-500 space-y-2">
              <li>• Customized Wedding Menus</li>
              <li>• Corporate Buffet Lunches</li>
              <li>• High-tea Arrangements</li>
            </ul>
          </div>

          <div className="bg-white p-10 shadow-sm border-t-4 border-primary" data-aos="fade-up" data-aos-delay="200">
            <div className="w-14 h-14 bg-primary/10 flex items-center justify-center rounded-full mb-6 text-primary">
              <Globe size={28} />
            </div>
            <h4 className="text-2xl font-luxury mb-4 text-accent">Outdoor Catering</h4>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Hosting an event at one of our partner outdoor venues or your own space? Our specialized outdoor catering team ensures the same quality and service anywhere you need.
            </p>
            <ul className="text-sm text-gray-500 space-y-2">
              <li>• Live Food Counters</li>
              <li>• Designer Crockery & Cutlery</li>
              <li>• Professional Service Staff</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center bg-white">
        <div className="max-w-3xl mx-auto px-4" data-aos="fade-up">
          <h2 className="text-3xl font-luxury text-accent mb-8">Ready to savor the experience?</h2>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="btn-luxury">Reserve a Table</button>
            <Link to="/contact" className="border border-accent px-8 py-3 text-accent font-semibold hover:bg-accent hover:text-white transition-all">Enquire for Catering</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

const Clock = ({ size }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const Globe = ({ size }) => <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>;

export default Dining;
