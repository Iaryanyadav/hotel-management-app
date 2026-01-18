import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import "./hotelList.css";

export default function HotelList() {
  const navigate = useNavigate();
  const { hotels } = useApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredHotels, setFilteredHotels] = useState(hotels);

  useEffect(() => {
    if (searchTerm) {
      const filtered = hotels.filter(
        (hotel) =>
          hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          hotel.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
          hotel.address.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredHotels(filtered);
    } else {
      setFilteredHotels(hotels);
    }
  }, [searchTerm, hotels]);

  return (
    <div className="hotel-list-container">
      <div className="hotel-list-header">
        <h1>Browse Hotels</h1>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by name, city, or location..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {filteredHotels.length === 0 ? (
        <div className="empty-state">
          <h2>No Hotels Found</h2>
          <p>
            {searchTerm
              ? "Try a different search term"
              : "No hotels are currently available"}
          </p>
        </div>
      ) : (
        <div className="hotels-grid">
          {filteredHotels.map((hotel) => (
            <div key={hotel.id} className="hotel-card">
              <div className="hotel-image">
                <div className="hotel-placeholder">🏨</div>
              </div>
              <div className="hotel-content">
                <h3>{hotel.name}</h3>
                <p className="hotel-location">
                  📍 {hotel.address}, {hotel.city}
                </p>
                {hotel.description && (
                  <p className="hotel-description">{hotel.description}</p>
                )}

                {hotel.amenities && hotel.amenities.length > 0 && (
                  <div className="hotel-amenities">
                    {hotel.amenities.slice(0, 4).map((amenity) => (
                      <span key={amenity} className="amenity-tag">
                        {amenity}
                      </span>
                    ))}
                    {hotel.amenities.length > 4 && (
                      <span className="amenity-tag">
                        +{hotel.amenities.length - 4}
                      </span>
                    )}
                  </div>
                )}

                {hotel.roomTypes && hotel.roomTypes.length > 0 && (
                  <div className="hotel-room-types">
                    <strong>Room Types:</strong> {hotel.roomTypes.join(", ")}
                  </div>
                )}

                <div className="hotel-actions">
                  <button
                    className="btn-primary"
                    onClick={() => navigate(`/hotels/${hotel.id}/book`)}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
