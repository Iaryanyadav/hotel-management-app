import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Amenities from "./pages/Amenities";
import Contact from "./pages/Contact";
import SignIn from "./auth/SignIn";
import SignUp from "./auth/SignUp";
import Profile from "./pages/profile/Profile";
import HotelRegister from "./pages/hotel/HotelRegister";
import HotelDashboard from "./pages/hotel/HotelDashboard";
import HotelProfileEdit from "./pages/hotel/HotelProfileEdit";
import HotelList from "./pages/hotels/HotelList";
import BookRoom from "./pages/booking/BookRoom";
import Payment from "./pages/payment/Payment";


function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/amenities" element={<Amenities />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/hotels" element={<HotelList />} />
        <Route path="/hotels/:id/book" element={<BookRoom />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/hotel/register" element={<HotelRegister />} />
        <Route path="/hotel/dashboard" element={<HotelDashboard />} />
        <Route path="/hotel/profile-edit" element={<HotelProfileEdit />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
