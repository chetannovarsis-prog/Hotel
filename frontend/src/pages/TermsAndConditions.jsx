import Seo from '../components/Seo';

const TermsAndConditions = () => {
  return (
    <div className="bg-secondary min-h-screen">
      <Seo
        title="Terms and Conditions | Hotel Green"
        description="Read Hotel Green's terms and conditions for bookings, events, catering, partner venues, payments, and website use."
        path="/terms-and-conditions"
        keywords="hotel terms and conditions, booking policy, event terms"
      />

      <section className="bg-accent pt-32 pb-20 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(#c5a059 1px, transparent 1px)', backgroundSize: '40px 40px' }}
        />
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <p className="text-primary tracking-[0.35em] uppercase text-xs font-bold mb-4">Legal</p>
          <h1 className="text-5xl md:text-6xl font-luxury mb-6">Terms and Conditions</h1>
          <p className="text-gray-300 font-light max-w-3xl mx-auto leading-relaxed">
            These terms govern your access to Hotel Green services, including room stays, banquet bookings, catering,
            outdoor event support, and website usage.
          </p>
          <p className="text-gray-400 text-sm mt-6">Last updated: 27 April 2026</p>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-white border border-gray-100 shadow-sm rounded-sm p-8 md:p-12 space-y-10 text-gray-600 leading-relaxed font-light">
            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">1. Acceptance of Terms</h2>
              <p>
                By using this website or booking services with Hotel Green, you agree to these Terms and Conditions and
                our Privacy Policy.
              </p>
            </article>

            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">2. Reservations and Bookings</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>All bookings are subject to availability and confirmation.</li>
                <li>Rates, inclusions, and taxes are as displayed or communicated at booking time.</li>
                <li>Valid identification may be required at check-in and during event confirmation.</li>
              </ul>
            </article>

            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">3. Payments and Deposits</h2>
              <p>
                Advance payments or deposits may be required for room reservations, banquet events, and catering orders.
                Final payment timelines will be shared in your booking confirmation.
              </p>
            </article>

            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">4. Cancellation and Refunds</h2>
              <p>
                Cancellation and refund eligibility depends on the service type, booking date, and package selected.
                Applicable deductions or non-refundable components will be communicated during booking.
              </p>
            </article>

            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">5. Event and Venue Terms</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Event timelines, setup windows, and guest count must be finalized in advance.</li>
                <li>Any damage to hotel property by guests, vendors, or decorators may be chargeable.</li>
                <li>Sound, safety, and local authority guidelines must be followed.</li>
              </ul>
            </article>

            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">6. Partner Venue Disclaimer</h2>
              <p>
                Certain outdoor venues, including Lotus Garden and Royal Garden, are independently owned and managed.
                Hotel Green may provide catering, decor, and coordination support, while venue booking, rental, and billing
                are handled by the respective venue owners.
              </p>
            </article>

            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">7. Guest Conduct</h2>
              <p>
                Guests are expected to maintain decorum and comply with property rules. Hotel Green reserves the right to
                refuse service or remove any person for unsafe or unlawful behavior.
              </p>
            </article>

            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">8. Website Use</h2>
              <p>
                You agree not to misuse this website, attempt unauthorized access, or upload harmful content. All website
                content is owned or licensed by Hotel Green and may not be copied without permission.
              </p>
            </article>

            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">9. Limitation of Liability</h2>
              <p>
                Hotel Green is not liable for indirect, incidental, or consequential losses arising from use of this website
                or services, except where required by law.
              </p>
            </article>

            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">10. Changes to Terms</h2>
              <p>
                We may update these Terms and Conditions at any time. The latest version will remain available on this page.
              </p>
            </article>

            <article className="space-y-4">
              <h2 className="text-2xl font-serif text-accent">11. Contact</h2>
              <p>
                For booking terms or legal queries, contact info@hotelgreenpark.com or +91 98765 43210.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsAndConditions;
