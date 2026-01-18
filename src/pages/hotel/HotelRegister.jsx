import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import "./hotelRegister.css";

export default function HotelRegister() {
  const navigate = useNavigate();
  const { registerHotel, currentUser } = useApp();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    phone: "",
    email: "",
    amenities: [],
    roomTypes: [],
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const amenitiesList = [
    "WiFi",
    "Pool",
    "Gym",
    "Spa",
    "Restaurant",
    "Parking",
    "Room Service",
    "Air Conditioning",
    "TV",
    "Laundry",
  ];

  const roomTypesList = ["Single", "Double", "Suite", "Deluxe", "Presidential"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  const handleAmenityToggle = (amenity) => {
    setFormData({
      ...formData,
      amenities: formData.amenities.includes(amenity)
        ? formData.amenities.filter((a) => a !== amenity)
        : [...formData.amenities, amenity],
    });
  };

  const handleRoomTypeToggle = (roomType) => {
    setFormData({
      ...formData,
      roomTypes: formData.roomTypes.includes(roomType)
        ? formData.roomTypes.filter((r) => r !== roomType)
        : [...formData.roomTypes, roomType],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Hotel name is required";
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone is required";
    if (formData.roomTypes.length === 0)
      newErrors.roomTypes = "Select at least one room type";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      const newHotel = registerHotel(formData);
      alert("Hotel registered successfully! Redirecting to dashboard...");
      navigate("/hotel/dashboard");
    } catch (error) {
      setErrors({ general: "An error occurred. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  if (!currentUser || currentUser.userType !== "hotel_admin") {
    return (
      <div className="hotel-register-container">
        <div className="access-denied">
          <h2>Access Denied</h2>
          <p>You must be a hotel admin to register a hotel.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="hotel-register-container">
      <div className="hotel-register-card">
        <div className="register-header">
          <h2>Register Your Hotel</h2>
          <p>Fill in the details to list your hotel on our platform</p>
        </div>

        {errors.general && (
          <div className="error-message">{errors.general}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-section">
            <h3>Basic Information</h3>
            <div className="form-row">
              <div className="input-group">
                <label>Hotel Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Grand Luxe Hotel"
                  className={errors.name ? "error" : ""}
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>
            </div>

            <div className="input-group">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your hotel..."
                rows="4"
              ></textarea>
            </div>
          </div>

          <div className="form-section">
            <h3>Contact Information</h3>
            <div className="form-row">
              <div className="input-group">
                <label>Phone *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 9876543210"
                  className={errors.phone ? "error" : ""}
                />
                {errors.phone && (
                  <span className="error-text">{errors.phone}</span>
                )}
              </div>
              <div className="input-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="hotel@example.com"
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Address</h3>
            <div className="input-group">
              <label>Street Address *</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="123 Main Street"
                className={errors.address ? "error" : ""}
              />
              {errors.address && (
                <span className="error-text">{errors.address}</span>
              )}
            </div>
            <div className="form-row">
              <div className="input-group">
                <label>City *</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Mumbai"
                  className={errors.city ? "error" : ""}
                />
                {errors.city && <span className="error-text">{errors.city}</span>}
              </div>
              <div className="input-group">
                <label>State</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  placeholder="Maharashtra"
                />
              </div>
              <div className="input-group">
                <label>Pincode</label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  placeholder="400001"
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h3>Room Types *</h3>
            <div className="checkbox-grid">
              {roomTypesList.map((type) => (
                <label key={type} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.roomTypes.includes(type)}
                    onChange={() => handleRoomTypeToggle(type)}
                  />
                  <span>{type}</span>
                </label>
              ))}
            </div>
            {errors.roomTypes && (
              <span className="error-text">{errors.roomTypes}</span>
            )}
          </div>

          <div className="form-section">
            <h3>Amenities</h3>
            <div className="checkbox-grid">
              {amenitiesList.map((amenity) => (
                <label key={amenity} className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={formData.amenities.includes(amenity)}
                    onChange={() => handleAmenityToggle(amenity)}
                  />
                  <span>{amenity}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="submit-btn"
            disabled={isLoading}
          >
            {isLoading ? "Registering..." : "Register Hotel"}
          </button>
        </form>
      </div>
    </div>
  );
}
