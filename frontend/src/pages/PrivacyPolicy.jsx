import Seo from '../components/Seo';

const PrivacyPolicy = () => {
  return (
    <div className="bg-secondary min-h-screen">
      <Seo
        title="Privacy Policy | Hotel Green"
        description="Read Hotel Green's privacy policy for website usage, enquiries, reservations, and event-related communications."
        path="/privacy-policy"
        keywords="hotel privacy policy, data privacy, enquiry privacy"
      />

      <section className="bg-accent pt-32 pb-20 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(#c5a059 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <p className="text-primary tracking-[0.35em] uppercase text-xs font-bold mb-4">Legal</p>
          <h1 className="text-5xl md:text-6xl font-luxury mb-6">Privacy Policy</h1>
          <p className="text-gray-300 font-light max-w-3xl mx-auto leading-relaxed">
            Hotel Green values your trust. This policy explains how we collect, use, and protect your personal information
            when you use our website, submit enquiries, book rooms, or engage our event services.
          </p>
          <p className="text-gray-400 text-sm mt-6">Last updated: 27 April 2026</p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-white border border-gray-100 shadow-sm rounded-sm p-8 md:p-12 space-y-10 text-gray-600 leading-relaxed font-light">
            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">1. Information We Collect</h2>
              <p>
                We may collect personal information such as your name, phone number, email address, event requirements,
                stay preferences, and any message you submit through contact or enquiry forms.
              </p>
              <p>
                We may also collect non-personal data like browser type, device information, approximate location, and
                pages visited to improve website performance and user experience.
              </p>
            </article>

            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">2. How We Use Your Information</h2>
              <p>We use your information to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Respond to room, dining, wedding, and event enquiries.</li>
                <li>Confirm reservations and coordinate requested services.</li>
                <li>Share booking updates, service details, and support communication.</li>
                <li>Improve our hospitality experience, website quality, and internal operations.</li>
                <li>Comply with legal, regulatory, and safety requirements.</li>
              </ul>
            </article>

            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">3. Sharing of Information</h2>
              <p>
                Hotel Green does not sell your personal information. We only share data with trusted service providers,
                legal authorities (when required), or verified partner venues where coordination is necessary for your event.
              </p>
            </article>

            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">4. Cookies and Tracking</h2>
              <p>
                We may use cookies and analytics tools to understand traffic patterns, remember preferences, and optimize
                site performance. You can control cookie usage through your browser settings.
              </p>
            </article>

            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">5. Data Security</h2>
              <p>
                We use reasonable technical and organizational safeguards to protect your data. While we strive for strong
                security, no online transmission or storage method can be guaranteed as fully secure.
              </p>
            </article>

            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">6. Data Retention</h2>
              <p>
                We retain enquiry and booking information only as long as necessary for guest services, legal obligations,
                and business records.
              </p>
            </article>

            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">7. Your Rights</h2>
              <p>
                You may request access, correction, or deletion of your personal information by contacting us. We will
                process valid requests in line with applicable law.
              </p>
            </article>

            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">8. Third-Party Links</h2>
              <p>
                Our website may include links to third-party services or partner websites. We are not responsible for the
                privacy practices of external platforms.
              </p>
            </article>

            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">9. Policy Updates</h2>
              <p>
                We may revise this Privacy Policy from time to time. Changes are effective once published on this page.
              </p>
            </article>

            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">10. Contact</h2>
              <p>
                For privacy-related requests, contact us at info@hotelgreenpark.com or call +91 98765 43210.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
