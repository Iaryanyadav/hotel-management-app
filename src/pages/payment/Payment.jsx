import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import "./payment.css";

export default function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  const { createBooking } = useApp();
  const [bookingData, setBookingData] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [cardData, setCardData] = useState({
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
  });
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (!location.state?.bookingData) {
      navigate("/hotels");
      return;
    }
    setBookingData(location.state.bookingData);
  }, [location, navigate]);

  const handleCardInput = (e) => {
    const { name, value } = e.target;
    let formattedValue = value;

    if (name === "cardNumber") {
      formattedValue = value.replace(/\s/g, "").replace(/(.{4})/g, "$1 ").trim();
      if (formattedValue.length > 19) return;
    }
    if (name === "expiryDate") {
      formattedValue = value.replace(/\D/g, "").replace(/(.{2})/, "$1/").slice(0, 5);
    }
    if (name === "cvv") {
      formattedValue = value.replace(/\D/g, "").slice(0, 3);
    }

    setCardData({ ...cardData, [name]: formattedValue });
  };

  const handlePayment = async () => {
    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }

    if (paymentMethod === "card" || paymentMethod === "debit") {
      if (!cardData.cardNumber || !cardData.cardName || !cardData.expiryDate || !cardData.cvv) {
        alert("Please fill all card details");
        return;
      }
    }

    setIsProcessing(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const newBooking = createBooking({
        ...bookingData,
        paymentMethod,
        paymentStatus: paymentMethod === "pay_at_venue" ? "pending" : "completed",
        status: "confirmed",
      });

      alert("Booking confirmed! Redirecting to your profile...");
      navigate("/profile");
    } catch (error) {
      alert("Payment failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (!bookingData) {
    return <div className="payment-container">Loading...</div>;
  }

  return (
    <div className="payment-container">
      <div className="payment-wrapper">
        <div className="payment-form-section">
          <h1>Complete Payment</h1>

          <div className="booking-summary-card">
            <h3>{bookingData.hotelName}</h3>
            <div className="summary-row">
              <span>Room:</span>
              <span>{bookingData.roomType}</span>
            </div>
            <div className="summary-row">
              <span>Check-in:</span>
              <span>{bookingData.checkIn}</span>
            </div>
            <div className="summary-row">
              <span>Check-out:</span>
              <span>{bookingData.checkOut}</span>
            </div>
            <div className="summary-row total">
              <span>Total Amount:</span>
              <span>₹{bookingData.amount}</span>
            </div>
          </div>

          <div className="payment-methods">
            <h2>Select Payment Method</h2>

            <div className="payment-options">
              <label
                className={`payment-option ${
                  paymentMethod === "card" ? "selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <div className="payment-option-content">
                  <span className="payment-icon">💳</span>
                  <span>Credit Card</span>
                </div>
              </label>

              <label
                className={`payment-option ${
                  paymentMethod === "debit" ? "selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="debit"
                  checked={paymentMethod === "debit"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <div className="payment-option-content">
                  <span className="payment-icon">💳</span>
                  <span>Debit Card</span>
                </div>
              </label>

              <label
                className={`payment-option ${
                  paymentMethod === "gpay" ? "selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="gpay"
                  checked={paymentMethod === "gpay"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <div className="payment-option-content">
                  <span className="payment-icon">📱</span>
                  <span>Google Pay</span>
                </div>
              </label>

              <label
                className={`payment-option ${
                  paymentMethod === "phonepay" ? "selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="phonepay"
                  checked={paymentMethod === "phonepay"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <div className="payment-option-content">
                  <span className="payment-icon">📱</span>
                  <span>PhonePe</span>
                </div>
              </label>

              <label
                className={`payment-option ${
                  paymentMethod === "pay_at_venue" ? "selected" : ""
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  value="pay_at_venue"
                  checked={paymentMethod === "pay_at_venue"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <div className="payment-option-content">
                  <span className="payment-icon">🏨</span>
                  <span>Pay at Venue</span>
                </div>
              </label>
            </div>

            {(paymentMethod === "card" || paymentMethod === "debit") && (
              <div className="card-details">
                <h3>Card Details</h3>
                <div className="input-group">
                  <label>Card Number</label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={cardData.cardNumber}
                    onChange={handleCardInput}
                    placeholder="1234 5678 9012 3456"
                    maxLength="19"
                  />
                </div>
                <div className="input-group">
                  <label>Cardholder Name</label>
                  <input
                    type="text"
                    name="cardName"
                    value={cardData.cardName}
                    onChange={handleCardInput}
                    placeholder="John Doe"
                  />
                </div>
                <div className="form-row">
                  <div className="input-group">
                    <label>Expiry Date</label>
                    <input
                      type="text"
                      name="expiryDate"
                      value={cardData.expiryDate}
                      onChange={handleCardInput}
                      placeholder="MM/YY"
                      maxLength="5"
                    />
                  </div>
                  <div className="input-group">
                    <label>CVV</label>
                    <input
                      type="text"
                      name="cvv"
                      value={cardData.cvv}
                      onChange={handleCardInput}
                      placeholder="123"
                      maxLength="3"
                    />
                  </div>
                </div>
              </div>
            )}

            {(paymentMethod === "gpay" || paymentMethod === "phonepay") && (
              <div className="upi-details">
                <p className="info-message">
                  You will be redirected to {paymentMethod === "gpay" ? "Google Pay" : "PhonePe"} for payment
                </p>
              </div>
            )}

            {paymentMethod === "pay_at_venue" && (
              <div className="pay-at-venue-info">
                <p className="info-message">
                  You can pay directly at the hotel during check-in. Your booking is confirmed.
                </p>
              </div>
            )}

            <button
              className="pay-button"
              onClick={handlePayment}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <>
                  <span className="spinner"></span>
                  Processing...
                </>
              ) : (
                `Pay ₹${bookingData.amount}`
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
