import { useStrike } from "../context/StrikeContext";

export default function OrganizerPage() {
  const {
    navigate,
    isOrganizerPage,
    organizerEvents,
    organizerEventsLoading,
    organizerEventsError,
    organizerStats,
    organizerStatsLoading,
    organizerStatsError,
    token,
    userRole,
    loggedInEmail,
    loadOrganizerEvents,
  } = useStrike();

  return (
    <>
        {/* ORGANIZER DASHBOARD - READ ONLY */}
        {isOrganizerPage && token && userRole === "ORGANISER" && (
          <section className="events-section" id="organizer-dashboard">
            <div className="section-heading events-heading">
              <div>
                <span className="section-label">ORGANIZER CONTROL CENTER</span>
                <h2>My <span className="heading-highlight">Events.</span></h2>
                <p>View the events assigned to your organizer account.</p>
              </div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <button type="button" className="refresh-bookings-btn"
                  onClick={loadOrganizerEvents} disabled={organizerEventsLoading}>
                  {organizerEventsLoading ? "Loading..." : "Refresh Events"}
                </button>
                <button type="button" className="text-button"
                  onClick={() => navigate("/")}>Back to Home</button>
              </div>
            </div>

            <div style={{ margin: "24px 0", padding: "18px 22px", border: "1px solid rgba(255,255,255,.14)", borderRadius: "14px" }}>
              <strong>{loggedInEmail}</strong>
              <p style={{ marginBottom: 0, opacity: 0.75 }}>Organizer account · Read-only access</p>
            </div>
{/* ORGANIZER DASHBOARD STATISTICS */}
{organizerStatsLoading ? (
  <p>Loading dashboard statistics...</p>
) : organizerStatsError ? (
  <p className="booking-error">{organizerStatsError}</p>
) : organizerStats ? (
  <div className="organizer-stats-grid">

    <div className="organizer-stat-card">
      <h4>Total Events</h4>
      <h2>{organizerStats.totalEvents}</h2>
    </div>

    <div className="organizer-stat-card">
      <h4>Total Bookings</h4>
      <h2>{organizerStats.totalBookings}</h2>
    </div>

    <div className="organizer-stat-card">
      <h4>Tickets Sold</h4>
      <h2>{organizerStats.ticketsSold}</h2>
    </div>

    <div className="organizer-stat-card">
      <h4>Total Revenue</h4>
      <h2>
        ₹{Number(organizerStats.totalRevenue).toLocaleString("en-IN")}
      </h2>
    </div>

  </div>
) : null}
            {organizerEventsError && <p className="booking-error" role="alert">{organizerEventsError}</p>}

            {organizerEventsLoading ? (
              <div className="no-bookings"><h3>Loading your events...</h3></div>
            ) : organizerEvents.length === 0 ? (
              <div className="no-bookings"><h3>No events assigned yet</h3><p>Contact the administrator if you expected to see an event here.</p></div>
            ) : (
              <div className="event-grid">
                {organizerEvents.map((event) => (
                  <article className="event-card" key={event.id}>
                    <div className="event-card-body">
                      <span className="event-category">EVENT #{event.id}</span>
                      <h3>{event.name || "Untitled Event"}</h3>
                      <div className="event-meta">
                        <span>⌖ {event.venue || "Venue not announced"}</span>
                        <span>Category: {event.category || "N/A"}</span>
                        <span>
  Starts: {event.startDate ? new Date(event.startDate).toLocaleString() : "Not set"}
</span>
<span>
  Ends: {event.endDate ? new Date(event.endDate).toLocaleString() : "Not set"}
</span>
<span>Status: {event.status || "UPCOMING"}</span>
                      </div>
                      <div className="event-card-footer">
                        <div className="event-price">
                          <small>Ticket price</small>
                          <strong>{event.ticketPrice == null ? "TBA" : `₹${event.ticketPrice}`}</strong>
                        </div>
                        <span className="event-category">Read only</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}
    </>
  );
}
