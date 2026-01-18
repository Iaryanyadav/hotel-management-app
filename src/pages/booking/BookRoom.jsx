import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import "./bookRoom.css";

export default function BookRoom() {
  const navigate = useNavigate();
  const { id: hotelId } = useParams();
  const { hotels, currentUser, createBooking } = useApp();
  const [hotel, setHotel] = useState(null);
  const [formData, setFormData] = useState({
    roomType: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!currentUser) {
      navigate("/signin");
      return;
    }

    const foundHotel = hotels.find((h) => h.id === hotelId);
    if (!foundHotel) {
      navigate("/hotels");
      return;
    }
    setHotel(foundHotel);
    if (foundHotel.roomTypes && foundHotel.roomTypes.length > 0) {
      setFormData((prev) => ({ ...prev, roomType: foundHotel.roomTypes[0] }));
    }
  }, [hotelId, hotels, navigate, currentUser]);

  const calculatePrice = () => {
    const basePrice = {
      Single: 2000,
      Double: 3500,
      Suite: 6000,
      Deluxe: 8000,
      Presidential: 15000,
    };
    const pricePerNight = basePrice[formData.roomType] || 3000;

    if (formData.checkIn && formData.checkOut) {
      const checkIn = new Date(formData.checkIn);
      const checkOut = new Date(formData.checkOut);
      const nights = Math.ceil((checkOut - checkIn) / (1000 * 60 * 60 * 24));
      return nights > 0 ? nights * pricePerNight : pricePerNight;
    }
    return pricePerNight;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.checkIn || !formData.checkOut) {
      alert("Please select check-in and check-out dates");
      return;
    }

    const checkIn = new Date(formData.checkIn);
    const checkOut = new Date(formData.checkOut);
    if (checkOut <= checkIn) {
      alert("Check-out date must be after check-in date");
      return;
    }

    const bookingData = {
      hotelId: hotel.id,
      hotelName: hotel.name,
      customerId: currentUser.id,
      customerName: currentUser.name,
      ...formData,
      amount: calculatePrice(),
    };

    navigate("/payment", { state: { bookingData } });
  };

  if (!hotel) {
    return <div className="book-room-container">Loading...</div>;
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="book-room-container">
      <div className="book-room-wrapper">
        <div className="booking-form-section">
          <h1>Book Your Stay</h1>
          <div className="hotel-info-card">
            <h2>{hotel.name}</h2>
            <p>📍 {hotel.address}, {hotel.city}</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>Room Type *</label>
              <select
                name="roomType"
                value={formData.roomType}
                onChange={handleChange}
                required
              >
                {hotel.roomTypes?.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <div className="input-group">
                <label>Check-in Date *</label>
                <input
                  type="date"
                  name="checkIn"
                  value={formData.checkIn}
                  onChange={handleChange}
                  min={today}
                  required
                />
              </div>

              <div className="input-group">
                <label>Check-out Date *</label>
                <input
                  type="date"
                  name="checkOut"
                  value={formData.checkOut}
                  onChange={handleChange}
                  min={formData.checkIn || today}
                  required
                />
              </div>
            </div>

            <div className="input-group">
              <label>Number of Guests *</label>
              <input
                type="number"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                min="1"
                max="10"
                required
              />
            </div>

            <button type="submit" className="btn-primary" disabled={isLoading}>
              Continue to Payment
            </button>
          </form>
        </div>

        <div className="booking-summary">
          <h2>Booking Summary</h2>
          <div className="summary-item">
            <span>Room Type:</span>
            <span>{formData.roomType || "Select room type"}</span>
          </div>
          <div className="summary-item">
            <span>Check-in:</span>
            <span>{formData.checkIn || "Select date"}</span>
          </div>
          <div className="summary-item">
            <span>Check-out:</span>
            <span>{formData.checkOut || "Select date"}</span>
          </div>
          <div className="summary-item">
            <span>Guests:</span>
            <span>{formData.guests}</span>
          </div>
          <div className="summary-divider"></div>
          <div className="summary-item total">
            <span>Total Amount:</span>
            <span>₹{calculatePrice()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
