import { useEffect, useState } from "react";
import { useStrike } from "../context/StrikeContext";
import "./HomeShowcase.css";

export default function HomeShowcase() {
  const {
    events, loading, error, navigate, getEventDate, exploreEvents, setActiveCategory,
    setSelectedEvent, setBookingError, setBookingSuccess, setBookingConfirmation,
  } = useStrike();
  const [slide, setSlide] = useState(0);

  const live = events.filter(
    (e) => !["COMPLETED", "CANCELLED"].includes(String(e.status).toUpperCase())
  );
  const banners = live.slice(0, 5);
  const current = banners[slide % (banners.length || 1)];

  useEffect(() => {
    if (banners.length < 2) return;
    const timer = setTimeout(() => setSlide((s) => (s + 1) % banners.length), 5000);
    return () => clearTimeout(timer);
  }, [slide, banners.length]);

  const open = (event) => {
    setBookingError("");
    setBookingSuccess(null);
    setBookingConfirmation(null);
    setSelectedEvent(event);
  };

  const formatDate = (e) => {
    const date = getEventDate(e.startDate || e.date);
    return date
      ? date.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })
      : "Date TBA";
  };

  const formatPrice = (price) =>
    price == null ? "Price TBA" : Number(price) === 0 ? "Free" : `₹${price} onwards`;

  if (loading) return <p className="show-status" id="home">Loading events...</p>;
  if (error) return <p className="show-status" id="home">{error}</p>;
  if (!current) return <p className="show-status" id="home">No upcoming events yet.</p>;

  const rows = [
    ["Recommended for you", "All", live.slice(0, 10)],
    ...[...new Set(live.map((e) => e.category))].map((category) => [
      category, category, live.filter((e) => e.category === category),
    ]),
  ];

  return (
    <div id="home">
      <section className="show-banner">
        <img src={current.image} alt="" />
        <div className="show-banner-text">
          <p>{formatDate(current)}, {current.location}</p>
          <h1>{current.title}</h1>
          <button type="button" className="primary-button" onClick={() => open(current)}>
            Book tickets
          </button>
        </div>
        <div className="show-dots">
          {banners.map((e, i) => (
            <button key={e.id} type="button" aria-label={`Show ${e.title}`}
              className={e.id === current.id ? "active" : ""} onClick={() => setSlide(i)} />
          ))}
        </div>
      </section>

      <div id="events">
        {rows.map(([title, category, list]) => (
          <section className="show-row" key={title}>
            <div className="show-row-head">
              <h2>{title}</h2>
              <button type="button" onClick={() => { setActiveCategory(category); exploreEvents(); }}>
                See all
              </button>
            </div>
            <div className="show-track">
              {list.map((e) => (
                <button type="button" className="show-card" key={e.id} onClick={() => navigate("/events/" + e.id)}>
                  <img src={e.image} alt="" loading="lazy" />
                  <span className="show-date">{formatDate(e)}</span>
                  <strong>{e.title}</strong>
                  <span>{e.location}</span>
                  <span>{formatPrice(e.price)}</span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}