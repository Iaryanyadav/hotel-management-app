import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import "../hotel/hotelRegister.css";

export default function HotelProfileEdit() {
  const navigate = useNavigate();
  const { currentUser, getHotelsByAdmin, updateHotel } = useApp();
  const [myHotels, setMyHotels] = useState([]);
  const [selectedHotelId, setSelectedHotelId] = useState("");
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

  useEffect(() => {
    if (!currentUser || currentUser.userType !== "hotel_admin") {
      navigate("/signin");
      return;
    }

    const hotels = getHotelsByAdmin(currentUser.id);
    setMyHotels(hotels);
    if (hotels.length > 0 && !selectedHotelId) {
      setSelectedHotelId(hotels[0].id);
    }
  }, [currentUser, navigate, getHotelsByAdmin, selectedHotelId]);

  useEffect(() => {
    if (selectedHotelId) {
      const hotel = myHotels.find((h) => h.id === selectedHotelId);
      if (hotel) {
        setFormData({
          name: hotel.name || "",
          description: hotel.description || "",
          address: hotel.address || "",
          city: hotel.city || "",
          state: hotel.state || "",
          pincode: hotel.pincode || "",
          phone: hotel.phone || "",
          email: hotel.email || "",
          amenities: hotel.amenities || [],
          roomTypes: hotel.roomTypes || [],
        });
      }
    }
  }, [selectedHotelId, myHotels]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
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
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      updateHotel(selectedHotelId, formData);
      alert("Hotel profile updated successfully!");
      navigate("/hotel/dashboard");
    } catch (error) {
      alert("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (!currentUser || currentUser.userType !== "hotel_admin") {
    return null;
  }

  if (myHotels.length === 0) {
    return (
      <div className="hotel-register-container">
        <div className="empty-state">
          <h2>No Hotels Found</h2>
          <p>Please register a hotel first</p>
          <button className="btn-primary" onClick={() => navigate("/hotel/register")}>
            Register Hotel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="hotel-register-container">
      <div className="hotel-register-card">
        <div className="register-header">
          <h2>Edit Hotel Profile</h2>
          <p>Update your hotel information</p>
        </div>

        {myHotels.length > 1 && (
          <div className="hotel-selector" style={{ marginBottom: "24px" }}>
            <label>Select Hotel to Edit:</label>
            <select
              value={selectedHotelId}
              onChange={(e) => setSelectedHotelId(e.target.value)}
              style={{ width: "100%", padding: "12px", marginTop: "8px" }}
            >
              {myHotels.map((hotel) => (
                <option key={hotel.id} value={hotel.id}>
                  {hotel.name}
                </option>
              ))}
            </select>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Same form structure as HotelRegister */}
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
                  required
                />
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
                  required
                />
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
                required
              />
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
                  required
                />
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

          <div style={{ display: "flex", gap: "12px", marginTop: "20px" }}>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate("/hotel/dashboard")}
              style={{
                flex: 1,
                padding: "16px",
                background: "#f3f4f6",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="submit-btn"
              disabled={isLoading}
            >
              {isLoading ? "Updating..." : "Update Hotel"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
