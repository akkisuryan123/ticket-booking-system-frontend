import { useStrike } from "../context/StrikeContext";

export default function Footer() {
  const {
    navigate,
  } = useStrike();

  return (
    <>

      {/* FOOTER */}
      <footer className="footer" id="footer">
        <a href="/" onClick={(e) => { e.preventDefault(); navigate("/"); }} className="brand">
          <span className="brand-icon">S</span>
          <span>
            STRIKE<span className="brand-highlight">.</span>
            <small>EVENTS & EXPERIENCES</small>
          </span>
        </a>

        <p>Made for moments that matter.</p>
        <span>© 2026 Strike Events</span>
      </footer>
    </>
  );
}
