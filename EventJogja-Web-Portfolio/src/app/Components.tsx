import { useState, useEffect } from "react";
import { MapPin, Calendar, Users, ChevronRight, Menu, X, Home, Phone, Mail, Instagram, Twitter, Youtube, Facebook, Heart } from "lucide-react";
import type { Page, Event } from "./Types";
import { CATEGORY_COLORS } from "./Data";
export function TuguSilhouette({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 320" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
      {/* Base platform */}
      <rect x="30" y="290" width="140" height="30" rx="4" />
      {/* Lower column */}
      <rect x="70" y="200" width="60" height="95" />
      {/* Middle ornament */}
      <rect x="55" y="185" width="90" height="20" rx="3" />
      {/* Upper column */}
      <rect x="82" y="110" width="36" height="80" />
      {/* Upper ring */}
      <rect x="72" y="98" width="56" height="16" rx="3" />
      {/* Shaft */}
      <rect x="90" y="36" width="20" height="66" />
      {/* Top sphere */}
      <circle cx="100" cy="26" r="22" />
      {/* Decorative bands */}
      <rect x="76" y="140" width="48" height="6" rx="2" />
      <rect x="76" y="158" width="48" height="6" rx="2" />
    </svg>
  );
}

export function BatikPattern({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="batik" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
          <circle cx="30" cy="30" r="12" fill="none" stroke="currentColor" strokeWidth="1" />
          <circle cx="30" cy="30" r="7" fill="none" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="30" cy="30" r="2" fill="currentColor" />
          <line x1="30" y1="18" x2="30" y2="6" stroke="currentColor" strokeWidth="0.8" />
          <line x1="30" y1="42" x2="30" y2="54" stroke="currentColor" strokeWidth="0.8" />
          <line x1="18" y1="30" x2="6" y2="30" stroke="currentColor" strokeWidth="0.8" />
          <line x1="42" y1="30" x2="54" y2="30" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="30" cy="6" r="2" fill="currentColor" />
          <circle cx="30" cy="54" r="2" fill="currentColor" />
          <circle cx="6" cy="30" r="2" fill="currentColor" />
          <circle cx="54" cy="30" r="2" fill="currentColor" />
          <circle cx="0" cy="0" r="2" fill="currentColor" />
          <circle cx="60" cy="0" r="2" fill="currentColor" />
          <circle cx="0" cy="60" r="2" fill="currentColor" />
          <circle cx="60" cy="60" r="2" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#batik)" />
    </svg>
  );
}

// ─── Shared Components ────────────────────────────────────────────────────────
export function CategoryBadge({ category }: { category: string }) {
  const cls = CATEGORY_COLORS[category] || "bg-gray-100 text-gray-700 border-gray-200";
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border ${cls}`}>
      {category}
    </span>
  );
}

export function EventCard({ event, onNavigate }: { event: Event; onNavigate: (page: Page, id?: number) => void }) {
  const [liked, setLiked] = useState(false);
  const pctFull = Math.round(((event.seats - event.seatsLeft) / event.seats) * 100);

  return (
    <div className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col">
      <div className="relative overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-48 object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <CategoryBadge category={event.category} />
        </div>
        <button
          onClick={() => setLiked(!liked)}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-colors ${liked ? "bg-red-500 text-white" : "bg-white/80 text-gray-500 hover:text-red-500"}`}
        >
          <Heart className="w-4 h-4" fill={liked ? "currentColor" : "none"} />
        </button>
        {event.seatsLeft < 50 && (
          <div className="absolute bottom-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            Hampir Penuh!
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-foreground text-sm leading-snug mb-3 line-clamp-2">{event.title}</h3>

        <div className="space-y-1.5 mb-4 flex-1">
          <div className="flex items-center gap-2 text-muted-foreground text-xs">
            <Calendar className="w-3.5 h-3.5 text-primary flex-shrink-0" />
            <span>{event.date} · {event.time}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-xs">
            <MapPin className="w-3.5 h-3.5 text-primary flex-shrink-0" />
            <span className="truncate">{event.location}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-xs">
            <Users className="w-3.5 h-3.5 text-primary flex-shrink-0" />
            <span>{event.seatsLeft} kursi tersisa</span>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-muted-foreground">Terisi</span>
            <span className="font-semibold text-foreground">{pctFull}%</span>
          </div>
          <div className="h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${pctFull > 80 ? "bg-red-500" : pctFull > 60 ? "bg-accent" : "bg-primary"}`}
              style={{ width: `${pctFull}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-border">
          <span className={`font-bold text-base ${event.priceNum === 0 ? "text-green-600" : "text-primary"}`}>
            {event.price}
          </span>
          <button
            onClick={() => onNavigate("event-detail", event.id)}
            className="bg-primary text-primary-foreground text-xs font-semibold px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors flex items-center gap-1.5"
          >
            Detail <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
export function Navbar({ currentPage, onNavigate }: { currentPage: Page; onNavigate: (page: Page) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links: { label: string; page: Page }[] = [
    { label: "Beranda", page: "home" },
    { label: "Event", page: "events" },
    { label: "Tentang", page: "about" },
    { label: "Kontak", page: "contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-border" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button onClick={() => onNavigate("home")} className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
            <TuguSilhouette className="w-5 h-5 text-white" />
          </div>
          <span className="font-black text-xl text-foreground">
            Event<span className="text-primary">Jogja</span>
          </span>
        </button>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <button
              key={l.page}
              onClick={() => onNavigate(l.page)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${currentPage === l.page ? "bg-primary/10 text-primary" : "text-foreground/70 hover:text-foreground hover:bg-muted"}`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => onNavigate("admin")}
            className="px-4 py-2 text-sm font-semibold text-foreground/70 hover:text-foreground transition-colors"
          >
            Admin
          </button>
          <button
            onClick={() => onNavigate("register")}
            className="bg-primary text-primary-foreground px-5 py-2 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm"
          >
            Daftar Event
          </button>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 rounded-xl hover:bg-muted">
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-b border-border px-6 py-4 space-y-1">
          {links.map((l) => (
            <button
              key={l.page}
              onClick={() => { onNavigate(l.page); setMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${currentPage === l.page ? "bg-primary/10 text-primary" : "text-foreground/70"}`}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => { onNavigate("register"); setMenuOpen(false); }}
            className="w-full bg-primary text-primary-foreground px-4 py-2.5 rounded-xl text-sm font-semibold mt-2"
          >
            Daftar Event
          </button>
        </div>
      )}
    </nav>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
export function Footer({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <footer className="bg-[#0F172A] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
                <TuguSilhouette className="w-5 h-5 text-white" />
              </div>
              <span className="font-black text-xl">Event<span className="text-[#F97316]">Jogja</span></span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Platform terpercaya untuk menemukan dan mendaftar event terbaik di Yogyakarta.
            </p>
            <div className="flex items-center gap-3">
              {[Instagram, Twitter, Youtube, Facebook].map((Icon, i) => (
                <button key={i} className="w-9 h-9 bg-white/10 rounded-xl flex items-center justify-center hover:bg-primary transition-colors">
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-white">Platform</h4>
            <div className="space-y-2.5">
              {[
                { label: "Beranda", page: "home" as Page },
                { label: "Semua Event", page: "events" as Page },
                { label: "Daftar Event", page: "register" as Page },
              ].map((l) => (
                <button key={l.page} onClick={() => onNavigate(l.page)} className="block text-white/60 hover:text-white text-sm transition-colors">
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-white">Perusahaan</h4>
            <div className="space-y-2.5">
              {[
                { label: "Tentang Kami", page: "about" as Page },
                { label: "Kontak", page: "contact" as Page },
              ].map((l) => (
                <button key={l.page} onClick={() => onNavigate(l.page)} className="block text-white/60 hover:text-white text-sm transition-colors">
                  {l.label}
                </button>
              ))}
              <a href="#" className="block text-white/60 hover:text-white text-sm transition-colors">Kebijakan Privasi</a>
              <a href="#" className="block text-white/60 hover:text-white text-sm transition-colors">Syarat & Ketentuan</a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-white">Kontak</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/60 text-sm">
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                <span>hello@example.com</span>
              </div>
              <div className="flex items-center gap-3 text-white/60 text-sm">
                <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                <span>+62 8XX-XXXX-XXXX</span>
              </div>
              <div className="flex items-start gap-3 text-white/60 text-sm">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span>Alamat demo,<br />Yogyakarta (demo)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            © 2026 EventJogja. Dibuat dengan ❤️ di Yogyakarta.
          </p>
          <div className="flex items-center gap-2 text-white/40 text-sm">
            <TuguSilhouette className="w-4 h-5" />
            <span>Bangga produk lokal Jogja</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Home Page ────────────────────────────────────────────────────────────────
