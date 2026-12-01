import { useState } from "react";
import type { Page } from "./Types";
import { Navbar, Footer } from "./Components";
import { HomePage, EventsPage, EventDetailPage, RegisterPage, AboutPage, ContactPage } from "./Pages";
import { AdminDashboard } from "./Admin";
export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [selectedEventId, setSelectedEventId] = useState<number>(1);

  const navigate = (page: Page, id?: number) => {
    if (id !== undefined) setSelectedEventId(id);
    setCurrentPage(page);
    if (page !== "admin") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (currentPage === "admin") {
    return <AdminDashboard />;
  }

  return (
    <div className="min-h-screen bg-background font-[Poppins]">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        * { scrollbar-width: thin; scrollbar-color: transparent transparent; }
        *:hover { scrollbar-color: rgba(0,0,0,0.15) transparent; }
      `}</style>

      <Navbar currentPage={currentPage} onNavigate={navigate} />

      {currentPage === "home" && <HomePage onNavigate={navigate} />}
      {currentPage === "events" && <EventsPage onNavigate={navigate} />}
      {currentPage === "event-detail" && <EventDetailPage eventId={selectedEventId} onNavigate={navigate} />}
      {currentPage === "register" && <RegisterPage />}
      {currentPage === "about" && <AboutPage />}
      {currentPage === "contact" && <ContactPage />}

      <Footer onNavigate={navigate} />
    </div>
  );
}
