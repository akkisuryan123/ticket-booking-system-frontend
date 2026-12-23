import { useStrike } from "../context/StrikeContext";
import { heroSlides } from "../utils/events";

export default function Hero() {
  const {
    events,
    heroSlideIndex,
    setHeroSlideIndex,
    venueCount,
    exploreEvents,
  } = useStrike();

  return (
    <>
        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow">
              <span className="live-dot"></span>
              YOUR NEXT EXPERIENCE STARTS HERE
            </div>

            <h1>
              Life happens
              <br />
              <span>outside</span> your
              <br />
              comfort zone.
            </h1>

            <h2 className="hero-tagline">Discover. Experience. Celebrate.</h2>

            <p className="hero-description">
              Discover a world of unforgettable experiences with STRIKE.
              From live concerts and music festivals to sports, workshops and
              exciting events, find your next experience, book your tickets
              and make every moment count.
            </p>

            <div className="hero-actions">
              <button
                className="primary-button"
                onClick={exploreEvents}
              >
                Explore Events <span>↗</span>
              </button>

              <a href="#how-it-works" className="text-button">
                <span aria-hidden="true">▷</span> Discover How It Works
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>{events.length}</strong>
                <span>Experiences</span>
              </div>

              <div>
                <strong>{venueCount}</strong>
                <span>Venues</span>
              </div>

              <div>
                <strong>100%</strong>
                <span>Digital tickets</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image">
              <img
                key={heroSlides[heroSlideIndex].image}
                className="hero-slide-image"
                src={heroSlides[heroSlideIndex].image}
                alt={heroSlides[heroSlideIndex].alt}
                fetchPriority="high"
              />

              <div className="image-overlay"></div>

              <div className="floating-label">
                <span className="floating-icon">✦</span>
                <div>
                  <strong>Your City. Your Events. Your Moments.</strong>
                  <small>{heroSlides[heroSlideIndex].label}</small>
                </div>
              </div>

              <div className="image-number">
                <span>{String(heroSlideIndex + 1).padStart(2, "0")}</span> / {String(heroSlides.length).padStart(2, "0")}
              </div>

              <div className="hero-slide-dots" aria-label="Choose featured event image">
                {heroSlides.map((slide, index) => (
                  <button
                    key={slide.image}
                    type="button"
                    className={index === heroSlideIndex ? "active" : ""}
                    aria-label={`Show ${slide.alt}`}
                    aria-pressed={index === heroSlideIndex}
                    onClick={() => setHeroSlideIndex(index)}
                  />
                ))}
              </div>
            </div>

            <div className="hero-orbit orbit-one"></div>
            <div className="hero-orbit orbit-two"></div>

            <span className="hero-spark spark-one">✳</span>
            <span className="hero-spark spark-two">✦</span>
          </div>
        </section>
    </>
  );
}
