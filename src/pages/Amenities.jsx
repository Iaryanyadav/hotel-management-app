import "./amenities.css";

export default function Amenities() {
  return (
    <>
      <section className="amenities-hero">
        <p className="section-tag">EXPERIENCE</p>
        <h2>World-Class Amenities</h2>
        <p className="section-desc">
          Discover our exceptional facilities designed for your ultimate comfort,
          relaxation, and pleasure.
        </p>
      </section>

      <section className="amenities-wrapper">
        <div className="amenity-row">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
            alt="Infinity Pool"
          />
          <div className="amenity-content">
            <h3>Infinity Pool</h3>
            <p>
              Our stunning infinity pool offers breathtaking ocean views and a
              serene atmosphere.
            </p>
            <ul>
              <li>Ocean views</li>
              <li>Sun loungers</li>
              <li>Poolside bar</li>
              <li>Towel service</li>
            </ul>
          </div>
        </div>

        <div className="amenity-row reverse">
          <div className="amenity-content">
            <h3>Luxury Spa & Wellness</h3>
            <p>
              Rejuvenate your body and mind at our full-service spa with holistic
              treatments.
            </p>
            <ul>
              <li>Massage therapy</li>
              <li>Sauna & steam</li>
              <li>Facial treatments</li>
              <li>Yoga classes</li>
            </ul>
          </div>
          <img
            src="https://images.unsplash.com/photo-1540555700478-4be289fbecef"
            alt="Spa"
          />
        </div>
      </section>

      {/* ADDITIONAL SERVICES */}
      <section className="services">
        <h2>Additional Services</h2>
        <p className="section-desc">Everything you need for a perfect stay</p>

        <div className="services-grid">
          <div className="service-card">🏋️‍♂️<h4>Fitness Center</h4><p>24/7 access to modern equipment</p></div>
          <div className="service-card">🛎️<h4>Concierge Service</h4><p>Personalized guest assistance</p></div>
          <div className="service-card">🚗<h4>Valet Parking</h4><p>Complimentary valet parking</p></div>
          <div className="service-card">📶<h4>High-Speed WiFi</h4><p>Free WiFi across the property</p></div>
          <div className="service-card">☕<h4>Coffee Lounge</h4><p>Premium coffee & pastries</p></div>
          <div className="service-card">🍷<h4>Wine Bar</h4><p>Curated selection of wines</p></div>
          <div className="service-card">🏖️<h4>Beach Access</h4><p>Private beach with loungers</p></div>
        </div>
      </section>
    </>
  );
}