import { useStrike } from "../context/StrikeContext";

export default function EventList() {
  const {
    loading,
    error,
    search,
    setSearch,
    activeCategory,
    setActiveCategory,
    activeVenue,
    setActiveVenue,
    dateFilter,
    setDateFilter,
    priceFilter,
    setPriceFilter,
    sortBy,
    setSortBy,
    setSelectedEvent,
    setBookingError,
    setBookingSuccess,
    setBookingConfirmation,
    availableCategories,
    availableVenues,
    filteredEvents,
  } = useStrike();

  return (
    <>
        {/* EVENTS PAGE */}
        <section className="events-section" id="events">
          <div className="section-heading events-heading">
            <div>
              <span className="section-label">THE GOOD STUFF</span>
              <h2>
                Events worth
                <span className="heading-highlight">
                  {" "}showing up for.
                </span>
              </h2>
            </div>

            <div className="event-search">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search events or locations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="event-results">
            <span>
              {loading
                ? "Loading events from database..."
                : error
                  ? "Unable to load events"
                  : `${filteredEvents.length} events from database`}
            </span>

            <span>Discover something different ↘</span>
          </div>

          <div className="strike-filter-panel" aria-label="Filter events">
            <label className="strike-filter-field">
              <span>Category</span>
              <select value={activeCategory} onChange={(e) => setActiveCategory(e.target.value)}>
                {availableCategories.map((category) => <option key={category} value={category}>{category}</option>)}
              </select>
            </label>
            <label className="strike-filter-field">
              <span>Venue</span>
              <select value={activeVenue} onChange={(e) => setActiveVenue(e.target.value)}>
                {availableVenues.map((venue) => <option key={venue} value={venue}>{venue === "All" ? "All venues" : venue}</option>)}
              </select>
            </label>
            <label className="strike-filter-field">
              <span>Date</span>
              <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)}>
                {["All dates", "Today", "Tomorrow", "This weekend"].map((value) => <option key={value}>{value}</option>)}
              </select>
            </label>
            <label className="strike-filter-field">
              <span>Price</span>
              <select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)}>
                {["Any price", "Free", "Under ₹500", "₹500–₹1000", "Above ₹1000"].map((value) => <option key={value}>{value}</option>)}
              </select>
            </label>
            <label className="strike-filter-field">
              <span>Sort by</span>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="recommended">Recommended</option>
                <option value="date">Date: soonest</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
            </label>
            <button type="button" className="strike-clear-filters" onClick={() => {
              setActiveCategory("All"); setActiveVenue("All"); setDateFilter("All dates");
              setPriceFilter("Any price"); setSortBy("recommended"); setSearch("");
            }}>Clear filters</button>
          </div>

          {loading && (
            <div className="empty-state">
              <h3>Loading events...</h3>
              <p>Connecting to your Spring Boot backend.</p>
            </div>
          )}

          {!loading && error && (
            <div className="empty-state">
              <h3>Could not load events</h3>
              <p>{error}</p>

              <button
                className="primary-button"
                onClick={() => window.location.reload()}
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && filteredEvents.length > 0 && (
            <div className="event-grid">
              {filteredEvents.map((event) => (
                <article className="event-card" key={event.id}>
                  <div className="event-image">
                    <img src={event.image} alt={event.title} />

                    <span className="event-tag">
                      {event.tag}
                    </span>

                    <button
                      className="favorite-button"
                      aria-label={`View ${event.title}`}
                      onClick={() => {
                        setBookingError("");
                        setBookingSuccess(null);
                        setBookingConfirmation(null);
                        setSelectedEvent(event);
                      }}
                    >
                      ↗
                    </button>
                  </div>

                  <div className="event-card-body">
                    <span className="event-category">
                      {event.category}
                    </span>

                    <h3>{event.title}</h3>

                    <div className="event-meta">
                      <span>▦ {event.date}</span>
                      <span>⌖ {event.location}</span>
                    </div>

                    <div className="event-card-footer">
                      <div className="event-price">
                        <small>
                          {event.price == null
                            ? "Ticket price"
                            : "Starting from"}
                        </small>

                        <strong>
                          {event.price == null
                            ? "TBA"
                            : `₹${event.price}`}
                        </strong>
                      </div>

                      <button
                        className="book-button"
                        onClick={() => {
                          setBookingError("");
                          setBookingSuccess(null);
                          setBookingConfirmation(null);
                          setSelectedEvent(event);
                        }}
                      >
                        View Details <span>↗</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {!loading &&
            !error &&
            filteredEvents.length === 0 && (
              <div className="empty-state">
                <span>⌕</span>
                <h3>No events found</h3>

                <p>
                  Try another search or select a different category.
                </p>

                <button
                  className="primary-button"
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All");
                    setActiveVenue("All");
                    setDateFilter("All dates");
                    setPriceFilter("Any price");
                    setSortBy("recommended");
                  }}
                >
                  Show All Events
                </button>
              </div>
            )}
        </section>
    </>
  );
}
