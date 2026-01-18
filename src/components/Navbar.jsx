import "./layout.css";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { currentUser, logout } = useApp();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        Multi Hotel Booking
      </Link>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        {currentUser?.userType === "customer" && (
          <Link to="/hotels">Browse Hotels</Link>
        )}
        <Link to="/amenities">Amenities</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <div className="nav-actions">
        {currentUser ? (
          <>
            {currentUser.userType === "hotel_admin" ? (
              <>
                <Link to="/hotel/dashboard">
                  <button className="btn-secondary">Dashboard</button>
                </Link>
                <button className="btn-primary" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/profile">
                  <button className="btn-secondary">Profile</button>
                </Link>
                <Link to="/hotels">
                  <button className="btn-primary">Browse Hotels</button>
                </Link>
              </>
            )}
          </>
        ) : (
          <>
            <Link to="/signin">
              <button className="btn-secondary">Sign In</button>
            </Link>
            <Link to="/signup">
              <button className="btn-primary">Sign Up</button>
            </Link>
          </>
        )}
      </div>
    </header>
  );
}
