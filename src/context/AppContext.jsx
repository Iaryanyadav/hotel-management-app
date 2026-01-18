import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [hotels, setHotels] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);

  // Load data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    const savedHotels = localStorage.getItem('hotels');
    const savedBookings = localStorage.getItem('bookings');
    const savedUsers = localStorage.getItem('users');

    if (savedUser) setCurrentUser(JSON.parse(savedUser));
    if (savedHotels) setHotels(JSON.parse(savedHotels));
    if (savedBookings) setBookings(JSON.parse(savedBookings));
    if (savedUsers) setUsers(JSON.parse(savedUsers));
  }, []);

  // Save to localStorage whenever state changes
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('hotels', JSON.stringify(hotels));
  }, [hotels]);

  useEffect(() => {
    localStorage.setItem('bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  const login = (email, password) => {
    const user = users.find(
      (u) => u.email === email && u.password === password
    );
    if (user) {
      setCurrentUser(user);
      return { success: true, user };
    }
    return { success: false, error: 'Invalid email or password' };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const registerUser = (userData) => {
    const newUser = {
      ...userData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setUsers((prev) => [...prev, newUser]);
    return newUser;
  };

  const registerHotel = (hotelData) => {
    const newHotel = {
      ...hotelData,
      id: Date.now().toString(),
      adminId: currentUser?.id,
      createdAt: new Date().toISOString(),
    };
    setHotels((prev) => [...prev, newHotel]);
    return newHotel;
  };

  const updateHotel = (hotelId, hotelData) => {
    setHotels((prev) =>
      prev.map((hotel) => (hotel.id === hotelId ? { ...hotel, ...hotelData } : hotel))
    );
  };

  const createBooking = (bookingData) => {
    const newBooking = {
      ...bookingData,
      id: Date.now().toString(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [...prev, newBooking]);
    return newBooking;
  };

  const updateBooking = (bookingId, bookingData) => {
    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === bookingId ? { ...booking, ...bookingData } : booking
      )
    );
  };

  const updateUser = (userId, userData) => {
    setUsers((prev) =>
      prev.map((user) => (user.id === userId ? { ...user, ...userData } : user))
    );
    if (currentUser?.id === userId) {
      setCurrentUser((prev) => ({ ...prev, ...userData }));
    }
  };

  const getHotelsByAdmin = (adminId) => {
    return hotels.filter((hotel) => hotel.adminId === adminId);
  };

  const getBookingsByHotel = (hotelId) => {
    return bookings.filter((booking) => booking.hotelId === hotelId);
  };

  const getBookingsByCustomer = (customerId) => {
    return bookings.filter((booking) => booking.customerId === customerId);
  };

  const value = {
    currentUser,
    hotels,
    bookings,
    users,
    login,
    logout,
    registerUser,
    registerHotel,
    updateHotel,
    createBooking,
    updateBooking,
    updateUser,
    getHotelsByAdmin,
    getBookingsByHotel,
    getBookingsByCustomer,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
