import { createContext, useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { categories, getEventImage, heroSlides } from "../utils/events";

const StrikeContext = createContext(null);

export function useStrike() {
  return useContext(StrikeContext);
}

export function StrikeProvider({ children }) {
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

  const value = {
    location,
    navigate,
    currentPath,
    isHomePage,
    isEventsPage,
    isBookingsPage,
    isAdminPage,
    isOrganizerPage,
    events,
    setEvents,
    heroSlideIndex,
    setHeroSlideIndex,
    loading,
    setLoading,
    error,
    setError,
    showAdminDashboard,
    setShowAdminDashboard,
    adminEventId,
    setAdminEventId,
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
    organizerEvents,
    setOrganizerEvents,
    organizerEventsLoading,
    setOrganizerEventsLoading,
    organizerEventsError,
    setOrganizerEventsError,
    organizerStats,
    setOrganizerStats,
    organizerStatsLoading,
    setOrganizerStatsLoading,
    organizerStatsError,
    setOrganizerStatsError,
    adminEventImage,
    setAdminEventImage,
    adminEventImagePreview,
    setAdminEventImagePreview,
    adminLoading,
    setAdminLoading,
    adminMessage,
    setAdminMessage,
    adminError,
    setAdminError,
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
    selectedEvent,
    setSelectedEvent,
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    ticketCount,
    setTicketCount,
    bookingLoading,
    setBookingLoading,
    bookingError,
    setBookingError,
    bookingSuccess,
    setBookingSuccess,
    bookingConfirmation,
    setBookingConfirmation,
    token,
    setToken,
    userRole,
    setUserRole,
    loggedInEmail,
    setLoggedInEmail,
    userId,
    setUserId,
    myBookings,
    setMyBookings,
    bookingsLoading,
    setBookingsLoading,
    bookingsError,
    setBookingsError,
    showMyBookings,
    setShowMyBookings,
    allBookings,
    setAllBookings,
    allBookingsLoading,
    setAllBookingsLoading,
    allBookingsError,
    setAllBookingsError,
    showAccountMenu,
    setShowAccountMenu,
    selectedCity,
    setSelectedCity,
    showCityMenu,
    setShowCityMenu,
    logoutLoading,
    setLogoutLoading,
    cancellingReference,
    setCancellingReference,
    showLogin,
    setShowLogin,
    loginView,
    setLoginView,
    registerName,
    setRegisterName,
    registerEmail,
    setRegisterEmail,
    registerPhone,
    setRegisterPhone,
    registerPassword,
    setRegisterPassword,
    confirmPassword,
    setConfirmPassword,
    registerLoading,
    setRegisterLoading,
    registerError,
    setRegisterError,
    loginType,
    setLoginType,
    loginMethod,
    setLoginMethod,
    loginEmail,
    setLoginEmail,
    loginPassword,
    setLoginPassword,
    otp,
    setOtp,
    otpSent,
    setOtpSent,
    loginLoading,
    setLoginLoading,
    loginError,
    setLoginError,
    loginMessage,
    setLoginMessage,
    availableCategories,
    availableVenues,
    getEventDate,
    filteredEvents,
    venueCount,
    completeLogin,
    handlePasswordLogin,
    handleSendOtp,
    handleVerifyOtp,
    handleRegister,
    loadOrganizerEvents,
    loadOrganizerStats,
    handleLogout,
    loadMyBookings,
    loadAllBookings,
    handleCancelBooking,
    openMyBookings,
    handleBooking,
    refreshEvents,
    handleAdminImageChange,
    resetAdminEventForm,
    handleAdminEventSubmit,
    startEditEvent,
    handleAdminDeleteEvent,
    exploreEvents,
  };

  return <StrikeContext.Provider value={value}>{children}</StrikeContext.Provider>;
}
