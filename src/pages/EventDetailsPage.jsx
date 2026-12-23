import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useStrike } from "../context/StrikeContext";
import "./EventDetailsPage.css";

export default function EventDetailsPage() {
  const { id } = useParams();
  const {
    events, loading, getEventDate, navigate, setSelectedEvent,
    setBookingError, setBookingSuccess, setBookingConfirmation,
  } = useStrike();
  const [details, setDetails] = useState({});
  const event = events.find((e) => String(e.id) === id);

  useEffect(() => {
    window.scrollTo(0, 0);
    setDetails({});
    fetch("/api/events")
      .then((res) => (res.ok ? res.json() : []))
      .then((list) => setDetails(list.find((e) => String(e.id) === id) || {}))
      .catch(() => {});
  }, [id]);

  if (loading) return <p className="details-status">Loading event...</p>;
  if (!event) return <p className="details-status">Event not found.</p>;

  const date = getEventDate(event.startDate || event.date);
  const ticketsLeft = details.availableTickets ?? details.availableSeats;
  const closed = ["COMPLETED", "CANCELLED"].includes(String(event.status).toUpperCase());
  const soldOut = ticketsLeft === 0;

  const book = () => {
    setBookingError("");
    setBookingSuccess(null);
    setBookingConfirmation(null);
    setSelectedEvent(event);
  };

  return (
    <div className="details">
      <button type="button" className="details-back" onClick={() => navigate("/")}>
        ← Back to events
      </button>
      <img className="details-image" src={event.image} alt={event.title} />

      <div className="details-layout">
        <div>
          <span className="details-tag">{event.category}</span>
          <h1>{event.title}</h1>
          <h2>About this event</h2>
          <p>{details.description || "The organiser has not added a description yet."}</p>
          <h2>Venue</h2>
          <p>{event.location}</p>
          <iframe
            title="Venue map"
            loading="lazy"
            src={"https://maps.google.com/maps?output=embed&q=" + encodeURIComponent(event.location)}
          />
        </div>

        <aside className="details-box">
          <p>Date<strong>{date ? date.toLocaleDateString("en-IN", { dateStyle: "full" }) : "To be announced"}</strong></p>
          <p>Price<strong>{event.price == null ? "To be announced" : "₹" + event.price}</strong></p>
          {ticketsLeft != null && <p>Tickets left<strong>{ticketsLeft}</strong></p>}
          <button type="button" className="primary-button" onClick={book} disabled={closed || soldOut}>
            {closed ? "Booking closed" : soldOut ? "Sold out" : "Book tickets"}
          </button>
        </aside>
      </div>
    </div>
  );
}
