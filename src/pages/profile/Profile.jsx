import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import "./profile.css";

export default function Profile() {
  const navigate = useNavigate();
  const { currentUser, updateUser, logout, getBookingsByCustomer } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [myBookings, setMyBookings] = useState([]);

  useEffect(() => {
    if (!currentUser) {
      navigate("/signin");
      return;
    }

    setFormData({
      name: currentUser.name || "",
      email: currentUser.email || "",
      phone: currentUser.phone || "",
      address: currentUser.address || "",
    });

    const bookings = getBookingsByCustomer(currentUser.id);
    setMyBookings(bookings);
  }, [currentUser, navigate, getBookingsByCustomer]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    updateUser(currentUser.id, formData);
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  if (!currentUser) {
    return null;
  }

  return (
    <div className="profile-container">
      <div className="profile-wrapper">
        <div className="profile-sidebar">
          <div className="profile-avatar">
            <div className="avatar-circle">
              {currentUser.name.charAt(0).toUpperCase()}
            </div>
            <h2>{currentUser.name}</h2>
            <p>{currentUser.email}</p>
          </div>

          <nav className="profile-nav">
            <button
              className={`nav-item ${!isEditing ? "active" : ""}`}
              onClick={() => setIsEditing(false)}
            >
              My Bookings
            </button>
            <button
              className={`nav-item ${isEditing ? "active" : ""}`}
              onClick={() => setIsEditing(true)}
            >
              Edit Profile
            </button>
            <button className="nav-item" onClick={handleLogout}>
              Logout
            </button>
          </nav>
        </div>

        <div className="profile-content">
          {!isEditing ? (
            <div className="bookings-section">
              <h1>My Bookings</h1>
              {myBookings.length === 0 ? (
                <div className="empty-state">
                  <p>You don't have any bookings yet.</p>
                  <button
                    className="btn-primary"
                    onClick={() => navigate("/hotels")}
                  >
                    Browse Hotels
                  </button>
                </div>
              ) : (
                <div className="bookings-grid">
                  {myBookings.map((booking) => (
                    <div key={booking.id} className="booking-card">
                      <div className="booking-header">
                        <h3>{booking.hotelName}</h3>
                        <span
                          className={`status-badge status-${booking.status}`}
                        >
                          {booking.status}
                        </span>
                      </div>
                      <div className="booking-details">
                        <p>
                          <strong>Room:</strong> {booking.roomType}
                        </p>
                        <p>
                          <strong>Check-in:</strong> {booking.checkIn}
                        </p>
                        <p>
                          <strong>Check-out:</strong> {booking.checkOut}
                        </p>
                        <p>
                          <strong>Guests:</strong> {booking.guests}
                        </p>
                        <p>
                          <strong>Amount:</strong> ₹{booking.amount}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="edit-section">
              <h1>Edit Profile</h1>
              <div className="edit-form">
                <div className="input-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="input-group">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled
                  />
                  <small>Email cannot be changed</small>
                </div>

                <div className="input-group">
                  <label>Phone</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 9876543210"
                  />
                </div>

                <div className="input-group">
                  <label>Address</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Your address"
                    rows="3"
                  ></textarea>
                </div>

                <div className="form-actions">
                  <button className="btn-secondary" onClick={() => setIsEditing(false)}>
                    Cancel
                  </button>
                  <button className="btn-primary" onClick={handleSave}>
                    Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
