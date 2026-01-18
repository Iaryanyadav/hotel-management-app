import "../home.css";

export default function Amenities() {
  return (
    <section className="amenities">
      <span className="tag">EXPERIENCE</span>
      <h2>World-Class Amenities</h2>
      <p>Indulge in exceptional facilities designed for comfort.</p>

      <div className="amenity-grid">
        <div className="amenity-card pool">
          <h3>🌊 Infinity Pool</h3>
          <p>Relax in our stunning infinity pool overlooking the ocean.</p>
        </div>

        <div className="amenity-card dining">
          <h3>🍽 Fine Dining</h3>
          <p>Experience world-class cuisine at our restaurant.</p>
        </div>

        <div className="amenity-card spa">
          <h3>✨ Luxury Spa</h3>
          <p>Rejuvenate your body and mind in serenity.</p>
        </div>
      </div>
    </section>
  );
}
