import { BrowserRouter, Route, Routes } from "react-router-dom";
import { StrikeProvider } from "./context/StrikeContext";
import Header from "./components/Header";
import SiteFooter from "./components/SiteFooter";
import Footer from "./components/Footer";
import BookingModal from "./components/BookingModal";
import ConfirmationModal from "./components/ConfirmationModal";
import LoginModal from "./components/LoginModal";
import HomePage from "./pages/HomePage";
import EventsPage from "./pages/EventsPage";
import EventDetailsPage from "./pages/EventDetailsPage";
import MyBookingsPage from "./pages/MyBookingsPage";
import AdminPage from "./pages/AdminPage";
import OrganizerPage from "./pages/OrganizerPage";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <StrikeProvider>
        <div className="app">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/home" element={<HomePage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/events/:id" element={<EventDetailsPage />} />
              <Route path="/bookings" element={<MyBookingsPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/organizer" element={<OrganizerPage />} />
              <Route path="*" element={null} />
            </Routes>
            <SiteFooter />
          </main>
          <Footer />
          <BookingModal />
          <ConfirmationModal />
          <LoginModal />
        </div>
      </StrikeProvider>
    </BrowserRouter>
  );
}
