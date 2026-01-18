import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import "./hotelDashboard.css";

export default function HotelDashboard() {
  const navigate = useNavigate();
  const { currentUser, getHotelsByAdmin, getBookingsByHotel } = useApp();
  const [myHotels, setMyHotels] = useState([]);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (!currentUser || currentUser.userType !== "hotel_admin") {
      navigate("/signin");
      return;
    }

    const hotels = getHotelsByAdmin(currentUser.id);
    setMyHotels(hotels);
    if (hotels.length > 0) {
      setSelectedHotel(hotels[0]);
    }
  }, [currentUser, navigate, getHotelsByAdmin]);

  useEffect(() => {
    if (selectedHotel) {
      const hotelBookings = getBookingsByHotel(selectedHotel.id);
      setBookings(hotelBookings);
    }
  }, [selectedHotel, getBookingsByHotel]);

  const getStatusColor = (status) => {
    switch (status) {
      case "confirmed":
        return "#10b981";
      case "pending":
        return "#f59e0b";
      case "cancelled":
        return "#ef4444";
      default:
        return "#6b7280";
    }
  };

  if (!currentUser || currentUser.userType !== "hotel_admin") {
    return null;
  }

  return (
    <div className="hotel-dashboard-container">
      <div className="dashboard-header">
        <h1>Hotel Dashboard</h1>
        <div className="header-actions">
          {myHotels.length === 0 && (
            <button
              className="btn-primary"
              onClick={() => navigate("/hotel/register")}
            >
              Register Hotel
            </button>
          )}
          <button
            className="btn-secondary"
            onClick={() => navigate("/hotel/profile-edit")}
          >
            Edit Hotel Profile
          </button>
        </div>
      </div>

      {myHotels.length === 0 ? (
        <div className="empty-state">
          <h2>No Hotels Registered</h2>
          <p>Register your hotel to start receiving bookings</p>
          <button
            className="btn-primary"
            onClick={() => navigate("/hotel/register")}
          >
            Register Your First Hotel
          </button>
        </div>
      ) : (
        <div className="dashboard-content">
          <div className="hotels-selector">
            <label>Select Hotel:</label>
            <select
              value={selectedHotel?.id || ""}
              onChange={(e) => {
                const hotel = myHotels.find((h) => h.id === e.target.value);
                setSelectedHotel(hotel);
              }}
            >
              {myHotels.map((hotel) => (
                <option key={hotel.id} value={hotel.id}>
                  {hotel.name}
                </option>
              ))}
            </select>
          </div>

          {selectedHotel && (
            <>
              <div className="hotel-info-card">
                <h2>{selectedHotel.name}</h2>
                <p>{selectedHotel.address}, {selectedHotel.city}</p>
                <p>Phone: {selectedHotel.phone}</p>
              </div>

              <div className="bookings-section">
                <h2>Bookings ({bookings.length})</h2>
                {bookings.length === 0 ? (
                  <div className="empty-bookings">
                    <p>No bookings yet. Your bookings will appear here.</p>
                  </div>
                ) : (
                  <div className="bookings-table">
                    <table>
                      <thead>
                        <tr>
                          <th>Customer</th>
                          <th>Room Type</th>
                          <th>Check-in</th>
                          <th>Check-out</th>
                          <th>Guests</th>
                          <th>Amount</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bookings.map((booking) => (
                          <tr key={booking.id}>
                            <td>{booking.customerName}</td>
                            <td>{booking.roomType}</td>
                            <td>{booking.checkIn}</td>
                            <td>{booking.checkOut}</td>
                            <td>{booking.guests}</td>
                            <td>₹{booking.amount}</td>
                            <td>
                              <span
                                className="status-badge"
                                style={{
                                  backgroundColor: getStatusColor(booking.status) + "20",
                                  color: getStatusColor(booking.status),
                                }}
                              >
                                {booking.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
