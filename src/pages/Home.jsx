import "./home.css";
import Rooms from "./subpages/Rooms.jsx";
import Amenities from "./subpages/Amenities.jsx";

export default function Hero() {
  return (
    <>
      <section className="hero">
        <div className="hero-overlay" />

        <div className="hero-content">
          <span className="welcome">WELCOME TO</span>
          <h1>Grand Luxe Hotel</h1>

          <p>
            Where Luxury Meets Comfort. Discover a world of elegance, comfort,
            and unforgettable experiences.
          </p>

          <div className="rating">
            ⭐⭐⭐⭐⭐ <span>4.9 (2847 reviews)</span>
          </div>

          <div className="hero-buttons">
            <button className="btn-primary">Explore Rooms →</button>
            <button className="btn-outline">Contact Us</button>
          </div>
        </div>
        
      </section>

      <section>
          <Rooms />
          <Amenities />
      </section>

      <section className="cta">
        <h1>Ready to Experience Luxury?</h1>
        <span>Book your stay today and discover why our guests return time and time again. Exceptional service, stunning accommodations, and unforgettable memories await.</span>
        <button className="btn-primary">Book Your Stay Now →</button>
      </section>
    </>
  );
}
