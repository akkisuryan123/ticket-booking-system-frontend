import { useStrike } from "../context/StrikeContext";

export default function BookingModal() {
  const {
    selectedEvent,
    setSelectedEvent,
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    ticketCount,
    setTicketCount,
    bookingLoading,
    bookingError,
    setBookingError,
    bookingSuccess,
    setBookingSuccess,
    token,
    loggedInEmail,
    showMyBookings,
    setShowLogin,
    setLoginView,
    setLoginError,
    loadMyBookings,
    handleBooking,
  } = useStrike();

  return (
    <>
      {/* EVENT DETAILS AND BOOKING MODAL */}
      {selectedEvent && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="event-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedEvent(null)}
              aria-label="Close"
            >
              ×
            </button>

            {bookingSuccess ? (
              <div className="booking-success">
                <span className="section-label">
                  BOOKING CONFIRMED
                </span>

                <h2>You're all booked!</h2>

                <p>
                  Booking Reference:
                  <strong>
                    {" "}{bookingSuccess.bookingReference}
                  </strong>
                </p>

               <p>Status: {bookingSuccess.bookingStatus || bookingSuccess.status}</p>

                <p>
                  Check your email for your digital ticket and QR code.
                </p>

                <button
                  className="primary-button modal-done"
                  onClick={() => {
                    setSelectedEvent(null);
                    setBookingSuccess(null);
                    setBookingError("");
                    setName("");
                    setEmail(loggedInEmail);
                    setPhone("");
                    setTicketCount(1);

                    if (showMyBookings) {
                      loadMyBookings();
                    }
                  }}
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <span className="section-label">EVENT DETAILS</span>

                <h2 id="modal-title">{selectedEvent.title}</h2>

                <p>
                  {selectedEvent.category} · {selectedEvent.location}
                </p>

                <p>Date: {selectedEvent.date}</p>

                <div className="preview-note">
                  <strong>Ready to book?</strong>
                  <p>
                    Enter your details and select your ticket quantity.
                  </p>
                </div>

                {!token && (
                  <div className="preview-note">
                    <strong>Login required</strong>
                    <p>Please login first to confirm your booking.</p>

                    <button
                      type="button"
                      className="primary-button"
                      onClick={() => {
                        setLoginError("");
                        setLoginView("login");
                        setShowLogin(true);
                      }}
                    >
                      Login to Continue
                    </button>
                  </div>
                )}

                <form
                  className="booking-form"
                  onSubmit={handleBooking}
                >
                  <label className="form-field">
                    Full Name
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </label>

                  <label className="form-field">
                    Email Address
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      required
                    />
                  </label>

                  <label className="form-field">
                    Mobile Number
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Enter your mobile number"
                      required
                    />
                  </label>

                  <label className="form-field">
                    Number of Tickets
                    <input
                      type="number"
                      min="1"
                      value={ticketCount}
                      onChange={(e) => setTicketCount(e.target.value)}
                      required
                    />
                  </label>

                  {bookingError && (
                    <p className="booking-error" role="alert">
                      {bookingError}
                    </p>
                  )}

                  <button
                    className="primary-button modal-done"
                    type="submit"
                    disabled={bookingLoading}
                  >
                   {bookingLoading
        ? "Creating order..."
                : "Proceed to Payment"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
