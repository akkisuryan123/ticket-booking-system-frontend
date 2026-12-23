import { useStrike } from "../context/StrikeContext";

export default function SiteFooter() {
  const {
    navigate,
    exploreEvents,
  } = useStrike();

  return (
    <>
        {/* STRIKE FOOTER */}
        <footer className="strike-footer" id="contact">
          <div className="strike-footer-top">
            <div className="strike-footer-about">
              <a href="/" onClick={(e) => { e.preventDefault(); navigate("/"); }} className="brand strike-footer-brand">
                <span className="brand-icon">S</span>
                <span>
                  STRIKE<span className="brand-highlight">.</span>
                  <small>EVENTS & EXPERIENCES</small>
                </span>
              </a>
              <p>
                Discover extraordinary events, meet incredible people, and
                create memories worth talking about. Your next experience
                starts with STRIKE.
              </p>
            </div>

            <div className="strike-footer-column">
              <h3>Explore</h3>
              <a href="#home">Home</a>
              <a href="#events" onClick={exploreEvents}>Explore Events</a>
              <a href="#categories">Categories</a>
              <a href="#how-it-works">How it works</a>
            </div>

            <div className="strike-footer-column">
              <h3>Contact Us</h3>
              <a href="mailto:Akkisuryan123@gmail.com">Akkisuryan123@gmail.com</a>
              <a href="tel:+918923177245">+91 89231 77245</a>
              <span>India</span>
            </div>

            <div className="strike-footer-column">
              <h3>Need Help?</h3>
              <a href="mailto:Akkisuryan123@gmail.com?subject=STRIKE%20Support">
                Email Support
              </a>
              <a href="#events" onClick={exploreEvents}>Find an Event</a>
              <a href="#contact">Contact STRIKE</a>
            </div>
          </div>

          <div className="strike-footer-bottom">
            <span>© {new Date().getFullYear()} STRIKE Events & Experiences. All rights reserved.</span>
            <span>Made with care for memorable experiences.</span>
          </div>
        </footer>
    </>
  );
}
