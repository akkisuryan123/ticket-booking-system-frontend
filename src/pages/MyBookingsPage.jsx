import { useStrike } from "../context/StrikeContext";

export default function MyBookingsPage() {
  const {
    navigate,
    events,
    token,
    myBookings,
    bookingsLoading,
    bookingsError,
    showMyBookings,
    setShowMyBookings,
    cancellingReference,
    loadMyBookings,
    handleCancelBooking,
  } = useStrike();

  return (
    <>
      {/* MY BOOKINGS PAGE */}
      {token && showMyBookings && (
        <div
          className="booking-modal-overlay"
          onClick={() => { setShowMyBookings(false); navigate("/"); }}
        >
          <div
            className="booking-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="my-bookings-title"
            onClick={(e) => e.stopPropagation()}
          >
            {/* HEADER */}
            <div className="booking-modal-header">
              <div>
                <span className="section-label">
                  YOUR STRIKE ACTIVITY
                </span>
                <h2 id="my-bookings-title">My Bookings</h2>
                <p>Your event bookings, all in one place.</p>
              </div>

              <button
                type="button"
                className="booking-close-btn"
                onClick={() => { setShowMyBookings(false); navigate("/"); }}
                aria-label="Close bookings"
              >
                ×
              </button>
            </div>

            {/* BOOKING CONTENT */}
            <div className="booking-modal-body">

              {bookingsLoading && (
                <div className="no-bookings">
                  <h3>Loading your bookings...</h3>
                </div>
              )}

              {!bookingsLoading && bookingsError && (
                <div className="no-bookings">
                  <h3>Could not load bookings</h3>
                  <p>{bookingsError}</p>
                  <button
                    className="refresh-bookings-btn"
                    onClick={loadMyBookings}
                  >
                    Try Again
                  </button>
                </div>
              )}

              {!bookingsLoading &&
                !bookingsError &&
                myBookings.length === 0 && (
                  <div className="no-bookings">
                    <h3>No bookings yet</h3>
                    <p>Your confirmed bookings will appear here.</p>
                  </div>
                )}

              {!bookingsLoading &&
                !bookingsError &&
                myBookings.length > 0 && (
                  <div className="booking-modal-grid">
                    {myBookings.map((booking) => {
                      const bookedEvent = events.find(
                        (event) =>
                          Number(event.id) === Number(booking.eventId)
                      );

                      return (
                        <div
                          className="booking-card"
                          key={booking.id}
                        >
                          <span className="booking-status">
                            {booking.status || "BOOKING"}
                          </span>

                          <h3>
                            {bookedEvent?.title ||
                              `Event #${booking.eventId}`}
                          </h3>

                          <p>
                            ⌖ {bookedEvent?.location ||
                              "Venue details unavailable"}
                          </p>

                          <p>
                            ▦ {bookedEvent?.date || "Date TBA"}
                          </p>

                          <p>
                            Tickets: {booking.ticketCount}
                          </p>

                          <p>
                            Booking date: {booking.bookingDate || "N/A"}
                          </p>

                          <div className="booking-reference">
                            Reference: {booking.bookingReference}
                          </div>
                          {booking.status?.toUpperCase() !== "CANCELLED" && (
  <button
    type="button"
    className="cancel-booking-btn"
    onClick={() =>
      handleCancelBooking(booking.bookingReference)
    }
    disabled={cancellingReference === booking.bookingReference}
  >
    {cancellingReference === booking.bookingReference
      ? "Cancelling..."
      : "Cancel Booking"}
  </button>
)}
                        </div>

                        
                      );
                    })}
                  </div>
                )}
            </div>

            {/* FOOTER */}
            <div className="booking-modal-footer">
             <button
  type="button"
  className="refresh-bookings-btn"
  onClick={loadMyBookings}
  disabled={bookingsLoading}
  aria-busy={bookingsLoading}
>
  <span
    className={bookingsLoading ? "refresh-icon spinning" : "refresh-icon"}
    aria-hidden="true"
  >
    ↻
  </span>
  {bookingsLoading ? "Refreshing bookings..." : "Refresh bookings"}
</button>

              <button
                type="button"
                className="close-bookings-btn"
                onClick={() => { setShowMyBookings(false); navigate("/"); }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
