import { useState } from "react";
import { useStrike } from "../context/StrikeContext";
import "./MyBookingsPage.css";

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
    getEventDate,
  } = useStrike();

  const [tab, setTab] = useState("upcoming");
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const tickets = myBookings.map((booking) => {
    const event = events.find((e) => Number(e.id) === Number(booking.eventId));
    const date = getEventDate(event?.startDate || event?.date);
    const lastDay = getEventDate(event?.endDate) || date;
    const cancelled = booking.status?.toUpperCase() === "CANCELLED";
    const past =
      cancelled ||
      event?.status?.toUpperCase() === "COMPLETED" ||
      Boolean(lastDay && lastDay < today);
    return { booking, event, date, cancelled, past };
  });

  const groups = {
    upcoming: tickets.filter((t) => !t.past),
    past: tickets.filter((t) => t.past),
  };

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
                  <>
                    <div className="ticket-tabs">
                      {Object.entries(groups).map(([name, list]) => (
                        <button
                          key={name}
                          type="button"
                          className={tab === name ? "active" : ""}
                          onClick={() => setTab(name)}
                        >
                          {name === "upcoming" ? "Upcoming" : "Past"} ({list.length})
                        </button>
                      ))}
                    </div>

                    {groups[tab].length === 0 && (
                      <p className="ticket-empty">No {tab} bookings.</p>
                    )}

                    <div className="ticket-list">
                      {groups[tab].map(({ booking, event, date, cancelled, past }) => (
                        <article className={past ? "ticket past" : "ticket"} key={booking.id}>
                          <div className="ticket-date">
                            <strong>{date ? date.getDate() : "?"}</strong>
                            <span>
                              {date
                                ? date.toLocaleDateString("en-IN", { month: "short", year: "numeric" })
                                : "Date TBA"}
                            </span>
                          </div>

                          <div className="ticket-info">
                            <span className={cancelled ? "ticket-status cancelled" : "ticket-status"}>
                              {booking.status || "BOOKING"}
                            </span>
                            <h3>{event?.title || `Event #${booking.eventId}`}</h3>
                            <p>{event?.location || "Venue details unavailable"}</p>
                            <p>
                              {booking.ticketCount} {booking.ticketCount === 1 ? "ticket" : "tickets"}
                              {booking.bookingDate && `, booked on ${new Date(booking.bookingDate).toLocaleDateString("en-IN")}`}
                            </p>
                            <code>{booking.bookingReference}</code>

                            {!past && (
                              <button
                                type="button"
                                className="ticket-cancel"
                                onClick={() => handleCancelBooking(booking.bookingReference)}
                                disabled={cancellingReference === booking.bookingReference}
                              >
                                {cancellingReference === booking.bookingReference
                                  ? "Cancelling..."
                                  : "Cancel booking"}
                              </button>
                            )}
                          </div>
                        </article>
                      ))}
                    </div>
                  </>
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
