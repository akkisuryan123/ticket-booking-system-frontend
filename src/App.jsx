import { useEffect, useState } from "react";
import { BrowserRouter, useLocation, useNavigate } from "react-router-dom";
import "./App.css";

const categories = ["All", "Music", "Comedy", "Sports", "Workshops", "Performances", "Food & Drink", "Conferences", "Adventure & Activities", "Exhibitions", "Kids"];

const eventImages = [
  "/images/event-diwali-celebration.jpg",
  "/images/event-delhi-music-fest.jpg",
  "/images/event-neon-dj-night.jpg",
  "/images/event-startup-connect.jpg",
  "/images/event-ai-future-tech-summit.jpg",
  "/images/event-code-warriors-hackathon.jpg",
  "/images/event-standup-comedy-night.jpg",
  "/images/event-laugh-out-loud-live.jpg",
  "/images/event-career-growth-seminar.jpg",
  "/images/event-fullstack-bootcamp.jpg",
  "/images/event-entrepreneurs-meetup.jpg",
  "/images/event-edm-festival-india.jpg",
  "/images/event-cyber-security-workshop.jpg",
  "/images/event-photography-masterclass.jpg",
  "/images/event-youth-leadership-summit.jpg",
  "/images/event-spring-beats-concert.jpg",
];

const eventImageByKeyword = [
  { keywords: ["jibhi", "manali", "camping", "trek"], image: "/images/jibhi.png" },
  { keywords: ["diwali"], image: "/images/event-diwali-celebration.jpg" },
  { keywords: ["delhi music fest"], image: "/images/event-delhi-music-fest.jpg" },
  { keywords: ["neon dj"], image: "/images/event-neon-dj-night.jpg" },
  { keywords: ["startup connect"], image: "/images/event-startup-connect.jpg" },
  { keywords: ["ai future tech"], image: "/images/event-ai-future-tech-summit.jpg" },
  { keywords: ["code warriors", "hackathon"], image: "/images/event-code-warriors-hackathon.jpg" },
  { keywords: ["stand-up", "stand up comedy"], image: "/images/event-standup-comedy-night.jpg" },
  { keywords: ["laugh out loud"], image: "/images/event-laugh-out-loud-live.jpg" },
  { keywords: ["career growth"], image: "/images/event-career-growth-seminar.jpg" },
  { keywords: ["full stack", "bootcamp"], image: "/images/event-fullstack-bootcamp.jpg" },
  { keywords: ["entrepreneurs meetup"], image: "/images/event-entrepreneurs-meetup.jpg" },
  { keywords: ["edm festival"], image: "/images/event-edm-festival-india.jpg" },
  { keywords: ["cyber security"], image: "/images/event-cyber-security-workshop.jpg" },
  { keywords: ["photography"], image: "/images/event-photography-masterclass.jpg" },
  { keywords: ["youth leadership"], image: "/images/event-youth-leadership-summit.jpg" },
  { keywords: ["spring beats"], image: "/images/event-spring-beats-concert.jpg" },
];

function getEventImage(name, index = 0) {
  const title = (name || "").trim().toLowerCase();
  const match = eventImageByKeyword.find((entry) =>
    entry.keywords.some((keyword) => title.includes(keyword))
  );
  return match?.image || eventImages[index % eventImages.length];
}

const heroSlides = [
  { image: "/images/hero-live-concert.jpg", alt: "Live music concert and festival", label: "Live concerts. Unforgettable nights." },
  { image: "/images/hero-dj-night.jpg", alt: "Neon DJ music festival", label: "Feel the beat. Own the night." },
  { image: "/images/hero-tech-conference.jpg", alt: "Technology conference and startup event", label: "Ideas, innovation and new connections." },
  { image: "/images/hero-mountain-escape.jpg", alt: "Mountain getaway in the Himalayas", label: "Escape the ordinary. Explore more." },
];

function StrikeApp() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;
  const isHomePage = currentPath === "/" || currentPath === "/home";
  const isEventsPage = currentPath === "/events";
  const isBookingsPage = currentPath === "/bookings";
  const isAdminPage = currentPath === "/admin";
  const isOrganizerPage = currentPath === "/organizer";

  const [events, setEvents] = useState([]);
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Automatically rotate the homepage hero through different STRIKE event themes.
  useEffect(() => {
    const slideTimer = window.setInterval(() => {
      setHeroSlideIndex((current) => (current + 1) % heroSlides.length);
    }, 5000);

    return () => window.clearInterval(slideTimer);
  }, []);

  // ADMIN EVENT MANAGEMENT
  const [showAdminDashboard, setShowAdminDashboard] = useState(false);
  const [adminEventId, setAdminEventId] = useState(null);
  const [adminEventName, setAdminEventName] = useState("");
  const [adminEventDescription, setAdminEventDescription] = useState("");
  const [adminStartDate, setAdminStartDate] = useState("");
const [adminEndDate, setAdminEndDate] = useState("");
// setAdminStartDate("");
// setAdminEndDate("");
  const [adminEventVenue, setAdminEventVenue] = useState("");
  const [adminEventCategory, setAdminEventCategory] = useState("");
  const [adminTotalTickets, setAdminTotalTickets] = useState("");
  const [adminTicketPrice, setAdminTicketPrice] = useState("");
  const [adminOrganizerId, setAdminOrganizerId] = useState("");
  const [organizerEvents, setOrganizerEvents] = useState([]);
  const [organizerEventsLoading, setOrganizerEventsLoading] = useState(false);
  const [organizerEventsError, setOrganizerEventsError] = useState("");
  const [organizerStats, setOrganizerStats] = useState(null);
const [organizerStatsLoading, setOrganizerStatsLoading] = useState(false);
const [organizerStatsError, setOrganizerStatsError] = useState("");
  // Admin event image upload state
  const [adminEventImage, setAdminEventImage] = useState(null);
  const [adminEventImagePreview, setAdminEventImagePreview] = useState("");
  const [adminLoading, setAdminLoading] = useState(false);
  const [adminMessage, setAdminMessage] = useState("");
  const [adminError, setAdminError] = useState("");

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeVenue, setActiveVenue] = useState("All");
  const [dateFilter, setDateFilter] = useState("All dates");
  const [priceFilter, setPriceFilter] = useState("Any price");
  const [sortBy, setSortBy] = useState("recommended");
  const [selectedEvent, setSelectedEvent] = useState(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [ticketCount, setTicketCount] = useState(1);

  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(null);
  // Keep payment confirmation independent from the event booking modal.
  const [bookingConfirmation, setBookingConfirmation] = useState(null);

  // LOGIN AND JWT STATE
  const [token, setToken] = useState(() => sessionStorage.getItem("token") || "");
  const [userRole, setUserRole] = useState(
  () => sessionStorage.getItem("userRole") || ""
);

  const [loggedInEmail, setLoggedInEmail] = useState(
    () => sessionStorage.getItem("userEmail") || ""
  );

  // LOGGED-IN USER ID
  const [userId, setUserId] = useState(
    () => sessionStorage.getItem("userId") || ""
  );

  // MY BOOKINGS STATE
  const [myBookings, setMyBookings] = useState([]);
  const [bookingsLoading, setBookingsLoading] = useState(false);
  const [bookingsError, setBookingsError] = useState("");
  const [showMyBookings, setShowMyBookings] = useState(false);

  // ADMIN: ALL BOOKINGS
  const [allBookings, setAllBookings] = useState([]);
  const [allBookingsLoading, setAllBookingsLoading] = useState(false);
  const [allBookingsError, setAllBookingsError] = useState("");
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Delhi");
  const [showCityMenu, setShowCityMenu] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);
const [cancellingReference, setCancellingReference] = useState("");
  const [showLogin, setShowLogin] = useState(false);
  const [loginView, setLoginView] = useState("login");

  // REGISTRATION STATE
  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPhone, setRegisterPhone] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [registerLoading, setRegisterLoading] = useState(false);
  const [registerError, setRegisterError] = useState("");

  // LOGIN STATE
  const [loginType, setLoginType] = useState("USER");
  const [loginMethod, setLoginMethod] = useState("password");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loginMessage, setLoginMessage] = useState("");

  // Support direct navigation and refresh on each STRIKE page.
  useEffect(() => {
    if (isBookingsPage) {
      if (token) {
        setShowMyBookings(true);
        loadMyBookings();
      } else {
        setShowMyBookings(false);
        setShowLogin(true);
        navigate("/", { replace: true });
      }
    } else {
      setShowMyBookings(false);
    }

    if (isAdminPage) {
      if (token && userRole === "ADMIN") {
        setShowAdminDashboard(true);
        loadAllBookings();
      } else {
        setShowAdminDashboard(false);
        navigate("/", { replace: true });
      }
    } else {
      setShowAdminDashboard(false);
    }

    if (isOrganizerPage) {
      if (!token || userRole !== "ORGANISER") {
        navigate("/", { replace: true });
        setShowLogin(true);
        setLoginType("ORGANISER");
        setLoginMethod("password");
      } else {
        loadOrganizerEvents();
        loadOrganizerStats();
      }
    }
  }, [currentPath, token, userRole]);

  // FETCH EVENTS
  useEffect(() => {
    async function loadEvents() {
      try {
        setLoading(true);
        setError("");

        // Public endpoint: events must load whether the visitor is logged in or not.
        const response = await fetch("/api/events", {
          method: "GET",
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          throw new Error(`API request failed: ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid events response from backend");
        }

        const mappedEvents = data.map((item, index) => ({
          id: item.id ?? index,
          title: item.name ?? "Untitled Event",
          startDate: item.startDate ?? "",
endDate: item.endDate ?? "",
status: item.status ?? "UPCOMING",
          category: item.category ?? "Events",
          date: item.date ?? item.eventDate ?? "Date TBA",
          location: item.venue || "Venue not announced",
         price: item.ticketPrice ?? null,
          // tag: "DATABASE EVENT",
          // image: eventImages[index % eventImages.length],
          image: item.imageUrl || getEventImage(item.name, index),
        }));

        setEvents(mappedEvents);
      } catch (err) {
        console.error("Error loading events:", err);
        setError("Backend not working.");
      } finally {
        setLoading(false);
      }
    }

    loadEvents();
  }, []);

  // EVENT DISCOVERY FILTERS
  const availableCategories = [
    "All",
    ...new Set([
      ...categories.filter((category) => category !== "All"),
      ...events.map((event) => event.category).filter(Boolean),
    ]),
  ];
  const availableVenues = [
    "All",
    ...new Set(events.map((event) => event.location)
      .filter((venue) => venue && venue !== "Venue not announced")),
  ];
  const getEventDate = (value) => {
    if (!value || value === "Date TBA") return null;
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
  };
  const filteredEvents = events
    .filter((event) => {
      const matchesCategory = activeCategory === "All" ||
        String(event.category || "").toLowerCase() === activeCategory.toLowerCase();
      const matchesVenue = activeVenue === "All" || event.location === activeVenue;
      const query = search.trim().toLowerCase();
      const matchesSearch = !query ||
        [event.title, event.location, event.category]
          .some((value) => String(value || "").toLowerCase().includes(query));
      const hasPrice = event.price !== null && event.price !== undefined && event.price !== "";
      const price = Number(event.price);
      const matchesPrice = priceFilter === "Any price" ||
        (hasPrice && priceFilter === "Free" && price === 0) ||
        (hasPrice && priceFilter === "Under ₹500" && price >= 0 && price < 500) ||
        (hasPrice && priceFilter === "₹500–₹1000" && price >= 500 && price <= 1000) ||
        (hasPrice && priceFilter === "Above ₹1000" && price > 1000);

      const eventDate = getEventDate(event.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      let matchesDate = dateFilter === "All dates";
      if (dateFilter === "Today") matchesDate = !!eventDate && eventDate.toDateString() === today.toDateString();
      if (dateFilter === "Tomorrow") matchesDate = !!eventDate && eventDate.toDateString() === tomorrow.toDateString();
      if (dateFilter === "This weekend" && eventDate) {
        const saturday = new Date(today);
        saturday.setDate(today.getDate() + ((6 - today.getDay() + 7) % 7));
        const monday = new Date(saturday);
        monday.setDate(saturday.getDate() + 2);
        matchesDate = eventDate >= saturday && eventDate < monday;
      }
      return matchesCategory && matchesVenue && matchesSearch && matchesPrice && matchesDate;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return Number(a.price ?? Infinity) - Number(b.price ?? Infinity);
      if (sortBy === "price-high") return Number(b.price ?? -Infinity) - Number(a.price ?? -Infinity);
      if (sortBy === "date") return (getEventDate(a.date)?.getTime() ?? Infinity) -
        (getEventDate(b.date)?.getTime() ?? Infinity);
      return 0;
    });

  const venueCount = new Set(
    events
      .map((event) => event.location)
      .filter((venue) => venue !== "Venue not announced")
  ).size;

  // COMPLETE LOGIN AND STORE JWT + USER ID + ROLE
  const completeLogin = (result, userEmail, expectedLoginType) => {
    if (!result.token) {
      throw new Error("Login response does not contain a token.");
    }

    if (result.userId == null) {
      throw new Error("Login response does not contain userId.");
    }

    if (!result.role) {
      throw new Error("Login response does not contain user role.");
    }

    // Extra frontend check. Backend role verification remains authoritative.
    if (result.role.toUpperCase() !== expectedLoginType) {
      throw new Error("You are not authorized for this login type.");
    }

    sessionStorage.setItem("token", result.token);
    sessionStorage.setItem("userEmail", userEmail);
    sessionStorage.setItem("userId", String(result.userId));
    sessionStorage.setItem("userRole", result.role.toUpperCase());

    setToken(result.token);
    setLoggedInEmail(userEmail);
    setUserId(String(result.userId));
    setUserRole(result.role.toUpperCase());
    setEmail(userEmail);

    setShowLogin(false);
    setLoginPassword("");
    setOtp("");
    setOtpSent(false);
    setLoginError("");
    setLoginMessage("");

    if (result.role.toUpperCase() === "ORGANISER") {
      navigate("/organizer");
    }
  };

  // PASSWORD LOGIN
  const handlePasswordLogin = async (e) => {
    e.preventDefault();

    setLoginLoading(true);
    setLoginError("");
    setLoginMessage("");

    try {
      const response = await fetch("/api/user/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: loginEmail.trim(),
          password: loginPassword,
          loginType: loginType,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message || `Login failed: ${response.status}`
        );
      }

      completeLogin(result, loginEmail.trim(), loginType);
    } catch (err) {
      setLoginError(err.message || "Password login failed.");
    } finally {
      setLoginLoading(false);
    }
  };

  // SEND EMAIL OTP
  const handleSendOtp = async () => {
    if (!loginEmail.trim()) {
      setLoginError("Please enter your email address.");
      return;
    }

    setLoginLoading(true);
    setLoginError("");
    setLoginMessage("");

    try {
      const response = await fetch("/api/user/otp/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: loginEmail.trim(),
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message || `OTP sending failed: ${response.status}`
        );
      }

      setOtpSent(true);
      setLoginMessage(
        result.message ||
          "OTP sent successfully. Please check your email."
      );
    } catch (err) {
      setLoginError(err.message || "Unable to send OTP.");
    } finally {
      setLoginLoading(false);
    }
  };

  // VERIFY EMAIL OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    setLoginLoading(true);
    setLoginError("");
    setLoginMessage("");

    try {
      const response = await fetch("/api/user/otp/verify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: loginEmail.trim(),
          otp: otp.trim(),
          loginType: loginType,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message || `OTP verification failed: ${response.status}`
        );
      }

      completeLogin(result, loginEmail.trim(), loginType);
    } catch (err) {
      setLoginError(err.message || "OTP verification failed.");
    } finally {
      setLoginLoading(false);
    }
  };

  // CREATE NEW USER ACCOUNT
  const handleRegister = async (e) => {
    e.preventDefault();
    setRegisterError("");

    if (registerPassword.length < 8) {
      setRegisterError("Password must be at least 8 characters.");
      return;
    }

    if (registerPassword !== confirmPassword) {
      setRegisterError("Password and confirm password do not match.");
      return;
    }

    setRegisterLoading(true);

    try {
      const response = await fetch("/api/user/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: registerName.trim(),
          email: registerEmail.trim(),
          phone: registerPhone.trim(),
          password: registerPassword,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message ||
            result.error ||
            `Account creation failed: ${response.status}`
        );
      }

      setLoginEmail(registerEmail.trim());
      setLoginMethod("password");
      setLoginView("login");
      setLoginError("");
      setLoginMessage(
        result.message || "Account created successfully. Please login."
      );

      setRegisterName("");
      setRegisterEmail("");
      setRegisterPhone("");
      setRegisterPassword("");
      setConfirmPassword("");
    } catch (err) {
      setRegisterError(err.message || "Unable to create account.");
    } finally {
      setRegisterLoading(false);
    }
  };

  // ORGANIZER: FETCH ONLY THE AUTHENTICATED ORGANIZER'S EVENTS
  const loadOrganizerEvents = async () => {
    if (!token || userRole !== "ORGANISER") return;

    setOrganizerEventsLoading(true);
    setOrganizerEventsError("");

    try {
      const response = await fetch("/api/events/organizer/my-events", {
        method: "GET",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json().catch(() => []);
      if (!response.ok) {
        throw new Error(
          result.message || result.error || `Could not load organizer events (${response.status})`
        );
      }
      if (!Array.isArray(result)) {
        throw new Error("Unexpected organizer events response.");
      }
      setOrganizerEvents(result);
    } catch (err) {
      setOrganizerEventsError(err.message || "Unable to load your events.");
    } finally {
      setOrganizerEventsLoading(false);
    }
  };

  // LOGOUT

  // ORGANIZER: FETCH DASHBOARD STATISTICS
const loadOrganizerStats = async () => {
  if (!token || userRole !== "ORGANISER") return;

  setOrganizerStatsLoading(true);
  setOrganizerStatsError("");

  try {
    const response = await fetch("/api/organizer/dashboard/stats", {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        result.message || result.error || "Could not load dashboard statistics."
      );
    }

    setOrganizerStats(result);
  } catch (err) {
    setOrganizerStatsError(err.message || "Unable to load dashboard statistics.");
  } finally {
    setOrganizerStatsLoading(false);
  }
};
 const handleLogout = async () => {

  setLogoutLoading(true);

  await new Promise((resolve) => setTimeout(resolve, 2000));

  sessionStorage.removeItem("token");
  sessionStorage.removeItem("userEmail");
  sessionStorage.removeItem("userId");
  sessionStorage.removeItem("userRole");

  setToken("");
  setLoggedInEmail("");
  setUserId("");
  setUserRole("");
  setMyBookings([]);
  setOrganizerEvents([]);
  setShowMyBookings(false);
  setEmail("");

  setLogoutLoading(false);
};

  // FETCH BOOKINGS FOR LOGGED-IN USER
  const loadMyBookings = async () => {
    if (!token || !userId) {
      setBookingsError("Please login again to view your bookings.");
      return;
    }

    setBookingsLoading(true);
    setBookingsError("");

    try {
      const response = await fetch(
        `/api/bookings/user/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json().catch(() => []);

      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          handleLogout();
          throw new Error("Session expired. Please login again.");
        }

        throw new Error(
          result.message || `Unable to load bookings: ${response.status}`
        );
      }

      setMyBookings(Array.isArray(result) ? result : []);
    } catch (err) {
      setBookingsError(err.message || "Unable to load your bookings.");
    } finally {
      setBookingsLoading(false);
    }
  };
// FETCH ALL BOOKINGS - ADMIN ONLY
  const loadAllBookings = async () => {
    if (!token || userRole !== "ADMIN") {
      setAllBookingsError("Only an authenticated admin can view all bookings.");
      return;
    }

    setAllBookingsLoading(true);
    setAllBookingsError("");

    try {
      const response = await fetch("/api/bookings", {
        method: "GET",
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await response.json().catch(() => []);
      if (!response.ok) {
        throw new Error(result.message || `Unable to load bookings: ${response.status}`);
      }

      setAllBookings(Array.isArray(result) ? result : []);
    } catch (err) {
      setAllBookingsError(err.message || "Unable to load all bookings.");
    } finally {
      setAllBookingsLoading(false);
    }
  };

// CANCEL BOOKING
const handleCancelBooking = async (bookingReference) => {
  const confirmCancel = window.confirm(
    `Are you sure you want to cancel booking ${bookingReference}?`
  );

  if (!confirmCancel) return;

  try {
    setCancellingReference(bookingReference);

    const response = await fetch(
      `/api/bookings/reference/${encodeURIComponent(bookingReference)}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(result.message || "Unable to cancel booking.");
    }

    alert("Booking cancelled successfully!");
    await loadMyBookings();

  } catch (error) {
    alert(error.message || "Booking cancellation failed.");
  } finally {
    setCancellingReference("");
  }
};



  
  const openMyBookings = async () => {
    setShowAccountMenu(false);
    setShowMyBookings(true);
    navigate("/bookings");
  };

 
const handleBooking = async (e) => {
  e.preventDefault();

  if (!selectedEvent) return;

  if (!token) {
    setBookingError("Please login before booking your ticket.");
    setShowLogin(true);
    return;
  }

  if (!name.trim() || !email.trim() || !phone.trim()) {
    setBookingError("Please fill in your name, email and phone number.");
    return;
  }

  const parsedTicketCount = Number(ticketCount);

  if (!Number.isInteger(parsedTicketCount) || parsedTicketCount < 1) {
    setBookingError("Ticket count must be at least 1.");
    return;
  }

  setBookingLoading(true);
  setBookingError("");

  try {
    // Step 1: Load Razorpay Checkout script
    if (!window.Razorpay) {
      await new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.onload = resolve;
        script.onerror = () =>
          reject(new Error("Razorpay SDK could not be loaded."));
        document.body.appendChild(script);
      });
    }

    // Step 2: Create payment order from backend
    const response = await fetch("/api/bookings/create-payment-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        eventId: Number(selectedEvent.id),
        ticketCount: parsedTicketCount,
      }),
    });

    const order = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(order.message || `Order creation failed: ${response.status}`);
    }

    // Step 3: Open Razorpay Checkout
    const options = {
      key: order.keyId,
      amount: order.amount,
      currency: order.currency,
      name: "STRIKE Events",
      description: selectedEvent.title,
      order_id: order.razorpayOrderId,

      prefill: {
        name: name.trim(),
        email: email.trim(),
        contact: phone.trim(),
      },

      handler: async function (paymentResponse) {
        try {
          // Step 4: Verify payment with backend
          const verifyResponse = await fetch("/api/bookings/verify-payment", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              razorpayOrderId: paymentResponse.razorpay_order_id,
              razorpayPaymentId: paymentResponse.razorpay_payment_id,
              razorpaySignature: paymentResponse.razorpay_signature,
            }),
          });

          const verifiedResult = await verifyResponse.json().catch(() => ({}));

          if (!verifyResponse.ok) {
            throw new Error(
              verifiedResult.message || "Payment verification failed."
            );
          }

          // Save a complete confirmation snapshot before closing the checkout modal.
          const confirmedBooking = {
            ...verifiedResult,
            bookingReference:
              verifiedResult.bookingReference ||
              verifiedResult.booking?.bookingReference ||
              verifiedResult.reference ||
              "Confirmed",
            bookingStatus:
              verifiedResult.bookingStatus ||
              verifiedResult.booking?.bookingStatus ||
              verifiedResult.status ||
              "CONFIRMED",
            eventName: selectedEvent?.title || "STRIKE Event",
            eventVenue: selectedEvent?.location || "Venue details unavailable",
            ticketCount: parsedTicketCount,
            amount: Number(order.amount || 0) / 100,
            paymentId: paymentResponse.razorpay_payment_id,
            orderId: paymentResponse.razorpay_order_id,
            confirmedAt: new Date().toLocaleString(),
          };
          setBookingConfirmation(confirmedBooking);
          setBookingSuccess(null);
          setBookingError("");
          setSelectedEvent(null);
        } catch (err) {
          setBookingError(err.message || "Payment verification failed.");
        }
      },

      modal: {
        ondismiss: function () {
          setBookingError("Payment window closed. Your booking is not confirmed.");
        },
      },
    };

    const razorpay = new window.Razorpay(options);
    razorpay.open();

  } catch (err) {
    setBookingError(err.message || "Unable to start payment. Please try again.");
  } finally {
    setBookingLoading(false);
  }
};


  // REFRESH PUBLIC EVENTS AFTER ADMIN CHANGES
  const refreshEvents = async () => {
    try {
      const response = await fetch("/api/events", {
        method: "GET",
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`API request failed: ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error("Invalid events response from backend");

      setEvents(data.map((item, index) => ({
        id: item.id ?? index,
        title: item.name ?? "Untitled Event",
        category: item.category ?? "Events",
        date: item.date ?? item.eventDate ?? "Date TBA",
        location: item.venue || "Venue not announced",
        price: item.ticketPrice ?? null,
        image: item.imageUrl || getEventImage(item.name, index),
      })));
      setError("");
    } catch (err) {
      setAdminError(err.message || "Could not refresh events.");
    }
  };

  const handleAdminImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setAdminError("Please select a valid image file.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setAdminError("Image size must be 5 MB or less.");
      e.target.value = "";
      return;
    }

    if (adminEventImagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(adminEventImagePreview);
    }

    setAdminEventImage(file);
    setAdminEventImagePreview(URL.createObjectURL(file));
    setAdminError("");
  };

  const resetAdminEventForm = () => {
    if (adminEventImagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(adminEventImagePreview);
    }
    setAdminEventImage(null);
    setAdminEventImagePreview("");
    setAdminEventId(null);
    setAdminEventName("");
    setAdminEventDescription("");
    setAdminStartDate("");
setAdminEndDate("");
    setAdminEventVenue("");
    setAdminEventCategory("");
    setAdminTotalTickets("");
    setAdminTicketPrice("");
    setAdminOrganizerId("");
    setAdminMessage("");
    setAdminError("");
  };

  const handleAdminEventSubmit = async (e) => {
  
    e.preventDefault();
    if (userRole !== "ADMIN" || !token) {
      setAdminError("Only an authenticated admin can manage events.");
      return;
    }

    const totalTickets = Number(adminTotalTickets);
    const ticketPrice = Number(adminTicketPrice);
    if (!Number.isInteger(totalTickets) || totalTickets < 1) {
      setAdminError("Total tickets must be a whole number greater than 0.");
      return;
    }
    if (!Number.isFinite(ticketPrice) || ticketPrice < 0) {
      setAdminError("Enter a valid ticket price.");
      return;
    }

    setAdminLoading(true);
    setAdminError("");
    setAdminMessage("");

    try {
      const payload = {
        name: adminEventName.trim(),
        description: adminEventDescription.trim(),
        venue: adminEventVenue.trim(),
        category: adminEventCategory.trim(),
        totalTickets,
        ticketPrice,
        startDate: adminStartDate,
endDate: adminEndDate,
      };
      const isEditing = adminEventId !== null;
      if (!isEditing) {
        const parsedOrganizerId = Number(adminOrganizerId);
        if (!Number.isInteger(parsedOrganizerId) || parsedOrganizerId < 1) {
          throw new Error("Enter a valid Organizer ID.");
        }
        payload.organizerId = parsedOrganizerId;
      }

      let requestBody;
      const requestHeaders = {
        Authorization: `Bearer ${token}`,
      };

      if (isEditing) {
        // Keep the existing JSON update flow unchanged.
        requestHeaders["Content-Type"] = "application/json";
        requestBody = JSON.stringify(payload);
      } else {
        // Spring Boot @ModelAttribute binds these multipart form fields.
        const formData = new FormData();
        Object.entries(payload).forEach(([key, value]) => {
          formData.append(key, String(value));
        });
        if (adminEventImage) {
          formData.append("image", adminEventImage);
        }
        requestBody = formData;
      }

      const response = await fetch(
        isEditing ? `/api/events/${adminEventId}` : "/api/events",
        {
          method: isEditing ? "PUT" : "POST",
          headers: requestHeaders,
          body: requestBody,
        }
      );
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.message || result.error || `Event save failed: ${response.status}`);
      }

      await refreshEvents();
      resetAdminEventForm();
      setAdminMessage(isEditing ? "Event updated successfully." : "Event created successfully.");
    } catch (err) {
      setAdminError(err.message || "Unable to save event.");
    } finally {
      setAdminLoading(false);
    }
  };

  const startEditEvent = async (event) => {
    if (userRole !== "ADMIN" || !token) return;
    setAdminError("");
    setAdminMessage("");
    if (adminEventImagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(adminEventImagePreview);
    }
    setAdminEventImage(null);
    setAdminEventImagePreview("");
    setAdminEventId(event.id);
    setAdminStartDate(event.startDate ? String(event.startDate).slice(0, 16) : "");
setAdminEndDate(event.endDate ? String(event.endDate).slice(0, 16) : "");
    setAdminEventName(event.title || "");
    setAdminEventVenue(event.location === "Venue not announced" ? "" : event.location);
    setAdminEventCategory(event.category || "");
    setAdminTicketPrice(event.price ?? "");
    // The public list DTO currently exposes only name, venue and ticketPrice.
    // Admin must enter description and total capacity before submitting an update.
    setAdminEventDescription("");
    setAdminTotalTickets("");
    setShowAdminDashboard(true);
    document.getElementById("admin-dashboard")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleAdminDeleteEvent = async (event) => {
    if (userRole !== "ADMIN" || !token) {
      setAdminError("Only an authenticated admin can delete events.");
      return;
    }
    const confirmed = window.confirm(
      `Delete "${event.title}"? Events with existing bookings cannot be deleted.`
    );
    if (!confirmed) return;

    setAdminLoading(true);
    setAdminError("");
    setAdminMessage("");
    try {
      const response = await fetch(`/api/events/${event.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        throw new Error(result.message || result.error || `Delete failed: ${response.status}`);
      }
      await refreshEvents();
      if (Number(adminEventId) === Number(event.id)) resetAdminEventForm();
      setAdminMessage("Event deleted successfully.");
    } catch (err) {
      setAdminError(err.message || "Unable to delete event.");
    } finally {
      setAdminLoading(false);
    }
  };

  // EXPLORE EVENTS
  const exploreEvents = () => {
    if (!isEventsPage) navigate("/events");
    else document.getElementById("events")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="app">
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
                  <button type="button" onClick={handleLogout}>Logout</button>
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

      <main>
        {isHomePage && <>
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

        {/* CATEGORIES */}
        <section className="category-section" id="categories">
          <div className="section-heading">
            <div>
              <span className="section-label">FIND YOUR VIBE</span>
              <h2>What are you into?</h2>
            </div>

            <p>
              Different interests. One place to find them all.
            </p>
          </div>

          <div className="category-list">
            {availableCategories.map((category) => (
              <button
                key={category}
                className={`category-chip ${
                  activeCategory === category ? "active" : ""
                }`}
                onClick={() => {
                  setActiveCategory(category);
                  exploreEvents();
                }}
              >
                {category === "All" && "✦"}
                <span>{category}</span>
              </button>
            ))}
          </div>
        </section>

       
        </>}

      {/* MY BOOKINGS PAGE */}
      {token && showMyBookings && (
        <div
          className="booking-modal-overlay"
          onClick={() => { setShowMyBookings(false); navigate("/"); }}
        >
          <div
            className="booking-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="my-bookings-title"
            onClick={(e) => e.stopPropagation()}
          >
            {/* HEADER */}
            <div className="booking-modal-header">
              <div>
                <span className="section-label">
                  YOUR STRIKE ACTIVITY
                </span>
                <h2 id="my-bookings-title">My Bookings</h2>
                <p>Your event bookings, all in one place.</p>
              </div>

              <button
                type="button"
                className="booking-close-btn"
                onClick={() => { setShowMyBookings(false); navigate("/"); }}
                aria-label="Close bookings"
              >
                ×
              </button>
            </div>

            {/* BOOKING CONTENT */}
            <div className="booking-modal-body">

              {bookingsLoading && (
                <div className="no-bookings">
                  <h3>Loading your bookings...</h3>
                </div>
              )}

              {!bookingsLoading && bookingsError && (
                <div className="no-bookings">
                  <h3>Could not load bookings</h3>
                  <p>{bookingsError}</p>
                  <button
                    className="refresh-bookings-btn"
                    onClick={loadMyBookings}
                  >
                    Try Again
                  </button>
                </div>
              )}

              {!bookingsLoading &&
                !bookingsError &&
                myBookings.length === 0 && (
                  <div className="no-bookings">
                    <h3>No bookings yet</h3>
                    <p>Your confirmed bookings will appear here.</p>
                  </div>
                )}

              {!bookingsLoading &&
                !bookingsError &&
                myBookings.length > 0 && (
                  <div className="booking-modal-grid">
                    {myBookings.map((booking) => {
                      const bookedEvent = events.find(
                        (event) =>
                          Number(event.id) === Number(booking.eventId)
                      );

                      return (
                        <div
                          className="booking-card"
                          key={booking.id}
                        >
                          <span className="booking-status">
                            {booking.status || "BOOKING"}
                          </span>

                          <h3>
                            {bookedEvent?.title ||
                              `Event #${booking.eventId}`}
                          </h3>

                          <p>
                            ⌖ {bookedEvent?.location ||
                              "Venue details unavailable"}
                          </p>

                          <p>
                            ▦ {bookedEvent?.date || "Date TBA"}
                          </p>

                          <p>
                            Tickets: {booking.ticketCount}
                          </p>

                          <p>
                            Booking date: {booking.bookingDate || "N/A"}
                          </p>

                          <div className="booking-reference">
                            Reference: {booking.bookingReference}
                          </div>
                          {booking.status?.toUpperCase() !== "CANCELLED" && (
  <button
    type="button"
    className="cancel-booking-btn"
    onClick={() =>
      handleCancelBooking(booking.bookingReference)
    }
    disabled={cancellingReference === booking.bookingReference}
  >
    {cancellingReference === booking.bookingReference
      ? "Cancelling..."
      : "Cancel Booking"}
  </button>
)}
                        </div>

                        
                      );
                    })}
                  </div>
                )}
            </div>

            {/* FOOTER */}
            <div className="booking-modal-footer">
              <button
                type="button"
                className="refresh-bookings-btn"
                onClick={loadMyBookings}
                disabled={bookingsLoading}
              >
                {bookingsLoading ? "Refreshing..." : "Refresh"}
              </button>

              <button
                type="button"
                className="close-bookings-btn"
                onClick={() => { setShowMyBookings(false); navigate("/"); }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}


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

        {(isHomePage || isEventsPage) && <>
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
        </>}

        {isHomePage && <>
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
      
        </>}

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

      </main>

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

      {/* EVENT DETAILS AND BOOKING MODAL */}
      {selectedEvent && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="event-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedEvent(null)}
              aria-label="Close"
            >
              ×
            </button>

            {bookingSuccess ? (
              <div className="booking-success">
                <span className="section-label">
                  BOOKING CONFIRMED
                </span>

                <h2>You're all booked!</h2>

                <p>
                  Booking Reference:
                  <strong>
                    {" "}{bookingSuccess.bookingReference}
                  </strong>
                </p>

               <p>Status: {bookingSuccess.bookingStatus || bookingSuccess.status}</p>

                <p>
                  Check your email for your digital ticket and QR code.
                </p>

                <button
                  className="primary-button modal-done"
                  onClick={() => {
                    setSelectedEvent(null);
                    setBookingSuccess(null);
                    setBookingError("");
                    setName("");
                    setEmail(loggedInEmail);
                    setPhone("");
                    setTicketCount(1);

                    if (showMyBookings) {
                      loadMyBookings();
                    }
                  }}
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <span className="section-label">EVENT DETAILS</span>

                <h2 id="modal-title">{selectedEvent.title}</h2>

                <p>
                  {selectedEvent.category} · {selectedEvent.location}
                </p>

                <p>Date: {selectedEvent.date}</p>

                <div className="preview-note">
                  <strong>Ready to book?</strong>
                  <p>
                    Enter your details and select your ticket quantity.
                  </p>
                </div>

                {!token && (
                  <div className="preview-note">
                    <strong>Login required</strong>
                    <p>Please login first to confirm your booking.</p>

                    <button
                      type="button"
                      className="primary-button"
                      onClick={() => {
                        setLoginError("");
                        setLoginView("login");
                        setShowLogin(true);
                      }}
                    >
                      Login to Continue
                    </button>
                  </div>
                )}

                <form
                  className="booking-form"
                  onSubmit={handleBooking}
                >
                  <label className="form-field">
                    Full Name
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </label>

                  <label className="form-field">
                    Email Address
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      required
                    />
                  </label>

                  <label className="form-field">
                    Mobile Number
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Enter your mobile number"
                      required
                    />
                  </label>

                  <label className="form-field">
                    Number of Tickets
                    <input
                      type="number"
                      min="1"
                      value={ticketCount}
                      onChange={(e) => setTicketCount(e.target.value)}
                      required
                    />
                  </label>

                  {bookingError && (
                    <p className="booking-error" role="alert">
                      {bookingError}
                    </p>
                  )}

                  <button
                    className="primary-button modal-done"
                    type="submit"
                    disabled={bookingLoading}
                  >
                   {bookingLoading
        ? "Creating order..."
                : "Proceed to Payment"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* PAYMENT SUCCESS / BOOKING DETAILS */}
      {bookingConfirmation && (
        <div
          className="modal-backdrop"
          onClick={() => setBookingConfirmation(null)}
        >
          <div
            className="event-modal booking-confirmation-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-confirmation-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="booking-success">
              <span className="section-label">PAYMENT SUCCESSFUL</span>
              <h2 id="booking-confirmation-title">Your booking is confirmed!</h2>
              <p>Your payment was verified and your ticket booking is complete.</p>

              <div className="booking-confirmation-details" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: "12px", margin: "22px 0", textAlign: "left" }}>
                <div style={{ padding: "12px", borderRadius: "10px", background: "#da1111bc" }}><span>Event</span><strong style={{ display: "block", overflowWrap: "anywhere" }}>{bookingConfirmation.eventName}</strong></div>
                <div style={{ padding: "12px", borderRadius: "10px", background: "#e615150f" }}><span>Venue</span><strong style={{ display: "block", overflowWrap: "anywhere" }}>{bookingConfirmation.eventVenue}</strong></div>
                <div style={{ padding: "12px", borderRadius: "10px", background: "#ef1b1b0f" }}><span>Booking Reference</span><strong style={{ display: "block", overflowWrap: "anywhere" }}>{bookingConfirmation.bookingReference}</strong></div>
                <div style={{ padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,.06)" }}><span>Booking Status</span><strong style={{ display: "block" }}>{bookingConfirmation.bookingStatus}</strong></div>
                <div style={{ padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,.06)" }}><span>Tickets</span><strong style={{ display: "block" }}>{bookingConfirmation.ticketCount}</strong></div>
                <div style={{ padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,.06)" }}><span>Amount Paid</span><strong style={{ display: "block" }}>₹{Number(bookingConfirmation.amount || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}</strong></div>
                <div style={{ padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,.06)" }}><span>Payment ID</span><strong style={{ display: "block", overflowWrap: "anywhere" }}>{bookingConfirmation.paymentId || "Verified"}</strong></div>
                <div style={{ padding: "12px", borderRadius: "10px", background: "rgba(255,255,255,.06)" }}><span>Confirmed At</span><strong style={{ display: "block" }}>{bookingConfirmation.confirmedAt}</strong></div>
              </div>

              <p className="booking-confirmation-note">
                Your booking is saved. You can find it anytime under My Bookings.
                Check your email for the digital ticket and QR code if email delivery is enabled.
              </p>

              <div className="booking-confirmation-actions">
                <button
                  type="button"
                  className="primary-button modal-done"
                  onClick={() => {
                    setBookingConfirmation(null);
                    openMyBookings();
                  }}
                >
                  View My Bookings
                </button>
                <button
                  type="button"
                  className="text-button"
                  onClick={() => setBookingConfirmation(null)}
                >
                  Continue Exploring Events
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LOGIN AND REGISTRATION MODAL */}
      {showLogin && (
        <div
          className="modal-backdrop"
          onClick={() => setShowLogin(false)}
        >
          <div
            className="event-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setShowLogin(false)}
              aria-label="Close"
            >
              ×
            </button>

            {/* CREATE ACCOUNT SCREEN */}
            {loginView === "register" ? (
              <>
                <span className="section-label">JOIN STRIKE</span>
                <h2 id="login-title">Create Account</h2>
                <p>
                  Create your account to discover and book events.
                </p>

                <form
                  className="booking-form"
                  onSubmit={handleRegister}
                >
                  <label className="form-field">
                    Full Name
                    <input
                      type="text"
                      value={registerName}
                      onChange={(e) => setRegisterName(e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </label>

                  <label className="form-field">
                    Email Address
                    <input
                      type="email"
                      value={registerEmail}
                      onChange={(e) => setRegisterEmail(e.target.value)}
                      placeholder="Enter your email"
                      required
                    />
                  </label>

                  <label className="form-field">
                    Mobile Number
                    <input
                      type="tel"
                      value={registerPhone}
                      onChange={(e) => setRegisterPhone(e.target.value)}
                      placeholder="Enter your mobile number"
                      required
                    />
                  </label>

                  <label className="form-field">
                    Password
                    <input
                      type="password"
                      value={registerPassword}
                      onChange={(e) => setRegisterPassword(e.target.value)}
                      placeholder="Minimum 8 characters"
                      minLength="8"
                      required
                    />
                  </label>

                  <label className="form-field">
                    Confirm Password
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter your password"
                      minLength="8"
                      required
                    />
                  </label>

                  {registerError && (
                    <p className="booking-error" role="alert">
                      {registerError}
                    </p>
                  )}

                  <button
                    className="primary-button modal-done"
                    type="submit"
                    disabled={registerLoading}
                  >
                    {registerLoading
                      ? "Creating Account..."
                      : "Create Account"}
                  </button>
                </form>

                <p style={{ textAlign: "center", marginTop: "18px" }}>
                  Already have an account?{" "}
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => {
                      setLoginView("login");
                      setRegisterError("");
                    }}
                  >
                    Login
                  </button>
                </p>
              </>
            ) : (
              <>
                <span className="section-label">WELCOME BACK</span>

                <h2 id="login-title">Login to STRIKE</h2>

                <p>Choose your preferred login method.</p>

                {/* LOGIN TYPE SELECTOR */}
                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    margin: "20px 0",
                  }}
                >
                  <button
                    type="button"
                    className="primary-button"
                    style={{
                      flex: 1,
                      opacity: loginType === "USER" ? 1 : 0.55,
                    }}
                    onClick={() => {
                      setLoginType("USER");
                      setLoginError("");
                      setLoginMessage("");
                    }}
                  >
                    User Login
                  </button>

                  <button
                    type="button"
                    className="primary-button"
                    style={{
                      flex: 1,
                      opacity: loginType === "ADMIN" ? 1 : 0.55,
                    }}
                    onClick={() => {
                      setLoginType("ADMIN");
                      setLoginMethod("password");
                      setOtpSent(false);
                      setOtp("");
                      setLoginError("");
                      setLoginMessage("");
                    }}
                  >
                    Admin Login
                  </button>
                  <button
                    type="button"
                    className="primary-button"
                    style={{
                      flex: 1,
                      opacity: loginType === "ORGANISER" ? 1 : 0.55,
                    }}
                    onClick={() => {
                      setLoginType("ORGANISER");
                      setLoginMethod("password");
                      setOtpSent(false);
                      setOtp("");
                      setLoginError("");
                      setLoginMessage("");
                    }}
                  >
                    Organizer Login
                  </button>
                </div>

                <p style={{ marginBottom: "16px" }}>
                  {loginType === "ADMIN"
                    ? "Sign in with your authorized administrator account."
                    : loginType === "ORGANISER"
                      ? "Sign in with the organizer account created by the administrator."
                      : "Sign in or create an account to book events."}
                </p>

                {/* LOGIN METHOD SELECTOR */}
                {loginType !== "ORGANISER" && <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    margin: "20px 0",
                  }}
                >
                  <button
                    type="button"
                    className="primary-button"
                    style={{
                      flex: 1,
                      opacity: loginMethod === "password" ? 1 : 0.55,
                    }}
                    onClick={() => {
                      setLoginMethod("password");
                      setOtpSent(false);
                      setOtp("");
                      setLoginError("");
                      setLoginMessage("");
                    }}
                  >
                    Password
                  </button>
                  <button
                    type="button"
                    className="primary-button"
                    style={{
                      flex: 1,
                      opacity: loginMethod === "otp" ? 1 : 0.55,
                    }}
                    onClick={() => {
                      setLoginMethod("otp");
                      setOtpSent(false);
                      setOtp("");
                      setLoginError("");
                      setLoginMessage("");
                    }}
                  >
                    Email OTP
                  </button>
                </div>}

                {loginType === "ORGANISER" || loginMethod === "password" ? (
                  <form
                    className="booking-form"
                    onSubmit={handlePasswordLogin}
                  >
                    <label className="form-field">
                      Email Address
                      <input
                        type="email"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="Enter your registered email"
                        required
                      />
                    </label>

                    <label className="form-field">
                      Password
                      <input
                        type="password"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="Enter your password"
                        required
                      />
                    </label>

                    {loginError && (
                      <p className="booking-error" role="alert">
                        {loginError}
                      </p>
                    )}

                    <button
                      className="primary-button modal-done"
                      type="submit"
                      disabled={loginLoading}
                    >
                      {loginLoading
                        ? "Logging in..."
                        : loginType === "ADMIN"
                          ? "Login as Admin"
                          : loginType === "ORGANISER"
                            ? "Login as Organizer"
                            : "Login as User"}
                    </button>
                  </form>
                ) : (
                  <form
                    className="booking-form"
                    onSubmit={handleVerifyOtp}
                  >
                    <label className="form-field">
                      Email Address
                      <input
                        type="email"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="Enter your registered email"
                        required
                        disabled={otpSent || loginLoading}
                      />
                    </label>

                    {!otpSent ? (
                      <button
                        className="primary-button modal-done"
                        type="button"
                        onClick={handleSendOtp}
                        disabled={loginLoading || !loginEmail.trim()}
                      >
                        {loginLoading ? "Sending OTP..." : "Send Email OTP"}
                      </button>
                    ) : (
                      <>
                        <label className="form-field">
                          Enter 6-digit OTP
                          <input
                            type="text"
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            value={otp}
                            onChange={(e) =>
                              setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                            }
                            placeholder="Enter OTP sent to your email"
                            maxLength={6}
                            required
                          />
                        </label>

                        <button
                          className="primary-button modal-done"
                          type="submit"
                          disabled={loginLoading || otp.length !== 6}
                        >
                          {loginLoading
                            ? "Verifying..."
                            : loginType === "ADMIN"
                              ? "Verify & Login as Admin"
                              : "Verify & Login as User"}
                        </button>

                        <button
                          type="button"
                          className="text-button"
                          onClick={() => {
                            setOtpSent(false);
                            setOtp("");
                            setLoginError("");
                            setLoginMessage("");
                          }}
                          disabled={loginLoading}
                        >
                          Change email / send another OTP
                        </button>
                      </>
                    )}
                  </form>
                )}

                {loginMessage && (
                  <p
                    style={{
                      color: "#36c98f",
                      marginTop: "12px",
                    }}
                  >
                    {loginMessage}
                  </p>
                )}

                {loginError && (
                  <p className="booking-error" role="alert">
                    {loginError}
                  </p>
                )}

                {/* CREATE ACCOUNT LINK - USER LOGIN ONLY */}
                {loginType === "USER" && (
                <p style={{ textAlign: "center", marginTop: "18px" }}>
                  Don't have an account?{" "}
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => {
                      setLoginView("register");
                      setRegisterError("");
                      setLoginError("");
                      setLoginMessage("");
                    }}
                  >
                    Create Account
                  </button>
                </p>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return <BrowserRouter><StrikeApp /></BrowserRouter>;
}