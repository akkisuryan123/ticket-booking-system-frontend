import { useStrike } from "../context/StrikeContext";
import { categories } from "../utils/events";

export default function AdminPage() {
  const {
    navigate,
    isAdminPage,
    events,
    showAdminDashboard,
    setShowAdminDashboard,
    adminEventId,
    adminEventName,
    setAdminEventName,
    adminEventDescription,
    setAdminEventDescription,
    adminStartDate,
    setAdminStartDate,
    adminEndDate,
    setAdminEndDate,
    adminEventVenue,
    setAdminEventVenue,
    adminEventCategory,
    setAdminEventCategory,
    adminTotalTickets,
    setAdminTotalTickets,
    adminTicketPrice,
    setAdminTicketPrice,
    adminOrganizerId,
    setAdminOrganizerId,
    adminEventImagePreview,
    adminLoading,
    adminMessage,
    adminError,
    token,
    userRole,
    allBookings,
    allBookingsLoading,
    allBookingsError,
    loadAllBookings,
    handleAdminImageChange,
    resetAdminEventForm,
    handleAdminEventSubmit,
    startEditEvent,
    handleAdminDeleteEvent,
  } = useStrike();

  return (
    <>
        {/* ADMIN DASHBOARD - ADMIN ONLY */}
        {isAdminPage && token && userRole === "ADMIN" && showAdminDashboard && (
          <section className="events-section" id="admin-dashboard">
            <div className="section-heading events-heading">
              <div>
                <span className="section-label">ADMIN CONTROL CENTER</span>
                <h2>Manage <span className="heading-highlight">Events.</span></h2>
                <p>Create, update and remove events from STRIKE.</p>
              </div>
              <button
                type="button"
                className="text-button"
                onClick={() => { setShowAdminDashboard(false); navigate("/"); }}
              >
                Hide Dashboard ×
              </button>
            </div>

            <form className="booking-form" onSubmit={handleAdminEventSubmit}
              style={{ maxWidth: "760px", margin: "24px auto", padding: "24px", border: "1px solid rgba(255,255,255,.14)", borderRadius: "16px" }}>
              <h3>{adminEventId === null ? "Create New Event" : `Update Event #${adminEventId}`}</h3>

              <label className="form-field">
                Event Name
                <input value={adminEventName} onChange={(e) => setAdminEventName(e.target.value)}
                  placeholder="Enter event name" required />
              </label>

              <label className="form-field">
                Event Image
                <input
                  type="file"
                  accept="image/*"
                  disabled={adminEventId !== null}
                  onChange={handleAdminImageChange}
                  style={{ display: "block", width: "100%", marginTop: "8px" }}
                />
                <small style={{ display: "block", marginTop: "6px", opacity: 0.75 }}>
                  Choose an image (JPG, PNG, WEBP; maximum 5 MB).
                  {adminEventId !== null && " Image replacement can be enabled once the update API supports multipart upload."}
                </small>
                {adminEventImagePreview && (
                  <img
                    src={adminEventImagePreview}
                    alt="Selected event preview"
                    style={{ display: "block", width: "100%", maxWidth: "320px", maxHeight: "190px", objectFit: "cover", borderRadius: "12px", marginTop: "12px" }}
                  />
                )}
              </label>

              <label className="form-field">
                Description
                <textarea value={adminEventDescription} onChange={(e) => setAdminEventDescription(e.target.value)}
                  placeholder="Enter event description" required rows={3} />
              </label>

              <label className="form-field">
                Venue
                <input value={adminEventVenue} onChange={(e) => setAdminEventVenue(e.target.value)}
                  placeholder="Enter venue" required />
              </label>
               <label className="form-field">
                Category
                <select value={adminEventCategory}
                  onChange={(e) => setAdminEventCategory(e.target.value)} required>
                  <option value="">Select category</option>
                  {categories.filter((category) => category !== "All").map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                  {events.map((event) => event.category).filter((category) =>
                    category && !categories.includes(category)
                  ).filter((category, index, list) => list.indexOf(category) === index).map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </label>

              <label className="form-field">
                Total Tickets
                <input type="number" min="1" step="1" value={adminTotalTickets}
                  onChange={(e) => setAdminTotalTickets(e.target.value)}
                  placeholder="Enter total ticket capacity" required />
              </label>
<label className="form-field">
  Event Start Date & Time
  <input
    type="datetime-local"
    value={adminStartDate}
    onChange={(e) => setAdminStartDate(e.target.value)}
    required
  />
</label>

<label className="form-field">
  Event End Date & Time
  <input
    type="datetime-local"
    value={adminEndDate}
    onChange={(e) => setAdminEndDate(e.target.value)}
    min={adminStartDate || undefined}
    required
  />
</label>
              <label className="form-field">
                Ticket Price (₹)
                <input type="number" min="0" step="0.01" value={adminTicketPrice}
                  onChange={(e) => setAdminTicketPrice(e.target.value)}
                  placeholder="Enter ticket price" required />
              </label>

              {adminEventId === null && (
                <label className="form-field">
                  Organizer ID
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={adminOrganizerId}
                    onChange={(e) => setAdminOrganizerId(e.target.value)}
                    placeholder="Enter the organizer ID"
                    required
                  />
                  <small style={{ display: "block", marginTop: "6px", opacity: 0.75 }}>
                    Enter the Organizer ID created from the Admin organizer module.
                  </small>
                </label>
              )}

              {adminError && <p className="booking-error" role="alert">{adminError}</p>}
              {adminMessage && <p style={{ color: "#36c98f" }} role="status">{adminMessage}</p>}

              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <button className="primary-button" type="submit" disabled={adminLoading}>
                  {adminLoading ? "Saving..." : adminEventId === null ? "Create Event" : "Update Event"}
                </button>
                {adminEventId !== null && (
                  <button type="button" className="text-button" onClick={resetAdminEventForm}>
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>

            {/* ADMIN: ALL CUSTOMER BOOKINGS */}
            <div style={{ maxWidth: "1200px", margin: "40px auto", padding: "24px", border: "1px solid rgba(255,255,255,.14)", borderRadius: "16px" }}>
              <div className="section-heading events-heading">
                <div>
                  <span className="section-label">BOOKING MANAGEMENT</span>
                  <h2>All <span className="heading-highlight">Bookings.</span></h2>
                  <p>View all customer bookings across STRIKE.</p>
                </div>
                <button type="button" className="refresh-bookings-btn"
                  onClick={loadAllBookings} disabled={allBookingsLoading}>
                  {allBookingsLoading ? "Loading..." : "Refresh Bookings"}
                </button>
              </div>

              {allBookingsError && <p className="booking-error" role="alert">{allBookingsError}</p>}

              {allBookingsLoading ? (
                <div className="no-bookings"><h3>Loading all bookings...</h3></div>
              ) : !allBookingsError && allBookings.length === 0 ? (
                <div className="no-bookings"><h3>No bookings found</h3></div>
              ) : allBookings.length > 0 ? (
                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "850px" }}>
                    <thead>
                      <tr>
                        <th style={{ padding: "12px", textAlign: "left" }}>Booking ID</th>
                        <th style={{ padding: "12px", textAlign: "left" }}>Reference</th>
                        <th style={{ padding: "12px", textAlign: "left" }}>User ID</th>
                        <th style={{ padding: "12px", textAlign: "left" }}>Event ID</th>
                        <th style={{ padding: "12px", textAlign: "left" }}>Tickets</th>
                        <th style={{ padding: "12px", textAlign: "left" }}>Booking Date</th>
                        <th style={{ padding: "12px", textAlign: "left" }}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {allBookings.map((booking) => (
                        <tr key={booking.id ?? booking.bookingReference}>
                          <td style={{ padding: "12px" }}>{booking.id ?? "N/A"}</td>
                          <td style={{ padding: "12px" }}>{booking.bookingReference || "N/A"}</td>
                          <td style={{ padding: "12px" }}>{booking.userId ?? "N/A"}</td>
                          <td style={{ padding: "12px" }}>{booking.eventId ?? "N/A"}</td>
                          <td style={{ padding: "12px" }}>{booking.ticketCount ?? "N/A"}</td>
                          <td style={{ padding: "12px" }}>{booking.bookingDate || "N/A"}</td>
                          <td style={{ padding: "12px" }}>{booking.status || "N/A"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </div>

            <div style={{ maxWidth: "1000px", margin: "30px auto" }}>
              <h3>Existing Events ({events.length})</h3>
              {events.length === 0 ? (
                <p>No events available to manage.</p>
              ) : (
                <div className="event-grid">
                  {events.map((event) => (
                    <article className="event-card" key={`admin-${event.id}`}>
                      <div className="event-card-body">
                        <span className="event-category">EVENT #{event.id}</span>
                        <h3>{event.title}</h3>
                        <p>Venue: {event.location}</p>
                        <p>Price: {event.price == null ? "TBA" : `₹${event.price}`}</p>
                        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "16px" }}>
                          <button type="button" className="book-button" onClick={() => startEditEvent(event)}>
                            Edit Event
                          </button>
                          <button type="button" className="cancel-booking-btn"
                            onClick={() => handleAdminDeleteEvent(event)} disabled={adminLoading}>
                            Delete Event
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}
    </>
  );
}
