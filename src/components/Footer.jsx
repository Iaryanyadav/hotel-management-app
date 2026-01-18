import "./layout.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <h2>Grand Luxe Hotel</h2>
          <p>
            Where Luxury Meets Comfort. <br />
            Experience unparalleled luxury and hospitality.
          </p>

          <div className="socials">
            <span>🌐</span>
            <span>📷</span>
            <span>🐦</span>
          </div>
        </div>

        {/* Column 2 */}
        <div>
          <h3>Quick Links</h3>
          <ul>
            <li>Our Rooms</li>
            <li>Amenities</li>
            <li>Contact Us</li>
            <li>Sign In</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h3>Services</h3>
          <ul>
            <li>Fine Dining</li>
            <li>Spa & Wellness</li>
            <li>Concierge Service</li>
            <li>Airport Transfer</li>
            <li>Event Spaces</li>
          </ul>
        </div>

        {/* Column 4 */}
        <div>
          <h3>Contact</h3>
          <ul>
            <li>📍 123 Ocean Boulevard, Paradise City</li>
            <li>📞 +1 (800) 123-4567</li>
            <li>✉️ reservations@grandluxe.com</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Grand Luxe Hotel. All rights reserved.</p>
        <div>
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}
