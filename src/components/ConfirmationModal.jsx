import { useStrike } from "../context/StrikeContext";

export default function ConfirmationModal() {
  const {
    bookingConfirmation,
    setBookingConfirmation,
    openMyBookings,
  } = useStrike();

  return (
    <>
      {/* PAYMENT SUCCESS / BOOKING DETAILS */}
      {bookingConfirmation && (
        <div
          className="modal-backdrop"
          onClick={() => setBookingConfirmation(null)}
        >
          <div
            className="event-modal booking-confirmation-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-confirmation-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="booking-success">
              <span className="section-label">PAYMENT SUCCESSFUL</span>
              <h2 id="booking-confirmation-title">Your booking is confirmed!</h2>
              <p>Your payment was verified and your ticket booking is complete.</p>

              <div className="booking-confirmation-details" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "12px", margin: "22px 0", textAlign: "left" }}>
                <div style={{ padding: "12px", borderRadius: "10px", background: "#da1111bc" }}><span>Event</span><strong style={{ display: "block", overflowWrap: "anywhere" }}>{bookingConfirmation.eventName}</strong></div>
                <div style={{ padding: "12px", borderRadius: "10px", background: "#e615150f" }}><span>Venue</span><strong style={{ display: "block", overflowWrap: "anywhere" }}>{bookingConfirmation.eventVenue}</strong></div>
                <div style={{ padding: "12px", borderRadius: "10px", background: "#ef1b1b0f" }}><span>Booking Reference</span><strong style={{ display: "block", overflowWrap: "anywhere" }}>{bookingConfirmation.bookingReference}</strong></div>
                <div style={{ padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,.06)" }}><span>Booking Status</span><strong style={{ display: "block" }}>{bookingConfirmation.bookingStatus}</strong></div>
                <div style={{ padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,.06)" }}><span>Tickets</span><strong style={{ display: "block" }}>{bookingConfirmation.ticketCount}</strong></div>
                <div style={{ padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,.06)" }}><span>Amount Paid</span><strong style={{ display: "block" }}>₹{Number(bookingConfirmation.amount || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}</strong></div>
                <div style={{ padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,.06)" }}><span>Payment ID</span><strong style={{ display: "block", overflowWrap: "anywhere" }}>{bookingConfirmation.paymentId || "Verified"}</strong></div>
                <div style={{ padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,.06)" }}><span>Confirmed At</span><strong style={{ display: "block" }}>{bookingConfirmation.confirmedAt}</strong></div>
              </div>

              <p className="booking-confirmation-note">
                Your booking is saved. You can find it anytime under My Bookings.
                Check your email for the digital ticket and QR code if email delivery is enabled.
              </p>

              <div className="booking-confirmation-actions">
                <button
                  type="button"
                  className="primary-button modal-done"
                  onClick={() => {
                    setBookingConfirmation(null);
                    openMyBookings();
                  }}
                >
                  View My Bookings
                </button>
                <button
                  type="button"
                  className="text-button"
                  onClick={() => setBookingConfirmation(null)}
                >
                  Continue Exploring Events
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
