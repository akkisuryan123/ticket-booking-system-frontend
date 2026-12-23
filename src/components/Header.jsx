import { useStrike } from "../context/StrikeContext";

export default function Header() {
  const {
    navigate,
    setShowAdminDashboard,
    search,
    setSearch,
    setActiveCategory,
    token,
    userRole,
    loggedInEmail,
    showAccountMenu,
    setShowAccountMenu,
    selectedCity,
    setSelectedCity,
    showCityMenu,
    setShowCityMenu,
    setShowLogin,
    setLoginView,
    setLoginError,
    setLoginMessage,
    handleLogout,
    logoutLoading,
    openMyBookings,
  } = useStrike();

  return (
    <>
      {/* BOOKING-STYLE TWO-ROW NAVBAR */}
      <header className="strike-header">
        <div className="strike-topbar">
          <a href="/" onClick={(e) => { e.preventDefault(); navigate("/"); }} className="brand strike-brand">
            <span className="brand-icon">S</span>
            <span>STRIKE<span className="brand-highlight">.</span><small>EVENTS & EXPERIENCES</small></span>
          </a>
          <label className="strike-global-search">
            <span aria-hidden="true">⌕</span>
            <input type="search" value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for Events, Concerts, Sports and Activities"
              aria-label="Search events and locations" />
          </label>
          <div className="strike-city-wrap">
            <button type="button" className="strike-city-button"
              onClick={() => setShowCityMenu((open) => !open)} aria-expanded={showCityMenu}>
              <span>⌖</span> {selectedCity} <span className="city-chevron">⌄</span>
            </button>
            {showCityMenu && <div className="strike-city-menu">
              {["Delhi", "Mumbai", "Bengaluru", "Hyderabad", "Pune"].map((city) => (
                <button type="button" key={city}
                  className={selectedCity === city ? "selected" : ""}
                  onClick={() => { setSelectedCity(city); setShowCityMenu(false); }}>{city}</button>
              ))}
            </div>}
          </div>
          {!token ? <button type="button" className="strike-signin"
            onClick={() => { setLoginError(""); setLoginMessage(""); setLoginView("login"); setShowLogin(true); }}>
            Sign in
          </button> : <span className="strike-signed-in" title={loggedInEmail}>
            Hi, {loggedInEmail.split("@")[0]}
          </span>}
          <div className="nav-auth-actions">
            <div className="account-menu">
              <button type="button" className="hamburger-btn strike-hamburger"
                onClick={() => setShowAccountMenu(!showAccountMenu)}
                aria-label="Open account menu" aria-expanded={showAccountMenu}>☰</button>
              {showAccountMenu && <div className="account-dropdown">
                {token ? <>
                  <div className="account-email">{loggedInEmail}</div>
                  {userRole === "ADMIN" && <button type="button" onClick={() => {
                    setShowAccountMenu(false); setShowAdminDashboard(true); navigate("/admin");
                  }}>Admin Dashboard</button>}
                  {userRole === "ORGANISER" && <button type="button" onClick={() => {
                    setShowAccountMenu(false); navigate("/organizer");
                  }}>Organizer Dashboard</button>}
                  {userRole !== "ORGANISER" && <button type="button" onClick={() => { setShowAccountMenu(false); openMyBookings(); }}>My Bookings</button>}
               <button type="button" onClick={handleLogout} disabled={logoutLoading}>
                    {logoutLoading && <span className="btn-spinner" aria-hidden="true" />}
                    {logoutLoading ? "Logging out..." : "Logout"}
                  </button>
                </> : <button type="button" onClick={() => {
                  setShowAccountMenu(false); setLoginError(""); setLoginMessage("");
                  setLoginView("login"); setShowLogin(true);
                }}>Login</button>}
              </div>}
            </div>
          </div>
        </div>
        <div className="strike-subbar">
          <nav className="strike-subnav" aria-label="Main categories">
            <a href="/" onClick={(e) => { e.preventDefault(); navigate("/"); }}>Home</a>
            <a href="/events" onClick={(e) => { e.preventDefault(); navigate("/events"); }}>Events</a>
            {["Music", "Sports", "Workshops"].map((category) => (
              <a key={category} href="/events" onClick={(e) => {
                e.preventDefault();
                setActiveCategory(category);
                navigate("/events");
              }}>{category}</a>
            ))}
          </nav>
          <nav className="strike-subnav strike-subnav-right" aria-label="More links">
            <a href="/#how-it-works" onClick={(e) => { e.preventDefault(); navigate("/"); setTimeout(() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" }), 80); }}>How it works</a>
            <a href="/events" onClick={(e) => { e.preventDefault(); navigate("/events"); }}>Explore all</a>
          </nav>
        </div>
      </header>
    </>
  );
}
