import "./contact.css";

export default function ContactFaq() {
  return (
    <>
      {/* CONTACT HEADER */}
      <section className="contact-hero">
        <p className="section-tag">GET IN TOUCH</p>
        <h1>Contact Us</h1>
        <p className="section-desc">
          Have questions or special requests? Our team is here to help make your stay exceptional.
        </p>
      </section>

      {/* CONTACT CONTENT */}
      <section className="contact-wrapper">
        <div className="contact-form">
          <h3>Send us a Message</h3>

          <div className="form-row">
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Email Address" />
          </div>

          <input type="text" placeholder="How can we help?" />
          <textarea placeholder="Tell us more about your inquiry..." />

          <button>✈️ Send Message</button>
        </div>

        <div className="contact-info">
          <h3>Contact Information</h3>

          <div className="info-item">📍<div><strong>Address</strong><p>123 Ocean Boulevard, Paradise City, PC 12345</p></div></div>
          <div className="info-item">📞<div><strong>Phone</strong><p>+1 (800) 123-4567</p></div></div>
          <div className="info-item">✉️<div><strong>Email</strong><p>reservations@grandluxe.com</p></div></div>
          <div className="info-item">🕒<div><strong>Front Desk</strong><p>Open 24/7</p></div></div>

          <div className="map-box">
            📍
            <p className="map-title">Interactive Map</p>
            <p>123 Ocean Boulevard, Paradise City</p>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="faq">
        <h2>Frequently Asked Questions</h2>
        <p className="faq-desc">Quick answers to common questions</p>

        <div className="faq-list">
          <div className="faq-item">
            <h4>What time is check-in and check-out?</h4>
            <p>Check-in is at 3:00 PM and check-out is at 11:00 AM. Early check-in and late check-out may be available upon request.</p>
          </div>

          <div className="faq-item">
            <h4>Is parking available?</h4>
            <p>Yes, we offer complimentary valet parking for all hotel guests.</p>
          </div>

          <div className="faq-item">
            <h4>Do you allow pets?</h4>
            <p>We welcome pets in select rooms. Please contact us in advance to arrange your pet-friendly accommodation.</p>
          </div>

          <div className="faq-item">
            <h4>What is your cancellation policy?</h4>
            <p>Free cancellation is available up to 48 hours before check-in. Cancellations within 48 hours may incur a charge.</p>
          </div>
        </div>
      </section>
    </>
  );
}

