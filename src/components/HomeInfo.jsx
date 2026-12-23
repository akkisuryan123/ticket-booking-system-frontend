import { useStrike } from "../context/StrikeContext";

export default function HomeInfo() {
  const {
    exploreEvents,
  } = useStrike();

  return (
    <>
                {/* HOW IT WORKS */}
        <section className="how-section" id="how-it-works">
          <span className="section-label">SIMPLE AS IT GETS</span>
          <h2>Your next plan, in three steps.</h2>

          <div className="steps-grid">
            <div className="step-card">
              <span className="step-number">01</span>
              <div className="step-icon">⌕</div>
              <h3>Find your event</h3>
              <p>
                Explore experiences and find something you love.
              </p>
            </div>

            <div className="step-card">
              <span className="step-number">02</span>
              <div className="step-icon">↗</div>
              <h3>Book your tickets</h3>
              <p>
                Choose your event and reserve your spot.
              </p>
            </div>

            <div className="step-card">
              <span className="step-number">03</span>
              <div className="step-icon">✦</div>
              <h3>Show up & enjoy</h3>
              <p>
                Get your digital ticket and make memories.
              </p>
            </div>
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="bottom-cta">
          <div>
            <span className="section-label">
              YOUR NEXT STORY AWAITS
            </span>

            <h2>Don't just hear about it. Be there.</h2>

            <p>
              Find your people. Find your next experience.
            </p>
          </div>

          <button
            className="primary-button"
            onClick={exploreEvents}
          >
            Find Your Event <span>↗</span>
          </button>
        </section>
    </>
  );
}
