import { useState } from "react";
import { Search, MapPin, Calendar, Users, Star, Share2, Clock, Phone, Mail, Instagram, Twitter, Youtube, CheckCircle, ArrowRight, Globe, Award, Zap, Shield, Upload, Filter, Heart, BookOpen, Target } from "lucide-react";
import type { Page, Event } from "./Types";
import { EVENTS, CATEGORIES, TEAM } from "./Data";
import { TuguSilhouette, BatikPattern, CategoryBadge, EventCard } from "./Components";
export function HomePage({ onNavigate }: { onNavigate: (page: Page, id?: number) => void }) {
  const [searchQuery, setSearchQuery] = useState("");

  const stats = [
    { label: "Event Aktif", value: "146+", icon: Zap, color: "text-primary" },
    { label: "Total Peserta", value: "28.400+", icon: Users, color: "text-accent" },
    { label: "Penyelenggara", value: "312+", icon: Award, color: "text-green-600" },
    { label: "Kota Cakupan", value: "5 Kota", icon: MapPin, color: "text-purple-600" },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#1E40AF]">
        {/* Batik pattern overlay */}
        <div className="absolute inset-0 opacity-5 text-white">
          <BatikPattern />
        </div>

        {/* Glow blobs */}
        <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-primary/30 rounded-full blur-[120px] -translate-y-1/4 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/20 rounded-full blur-[100px] translate-y-1/4 -translate-x-1/4" />

        <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-16 grid lg:grid-cols-2 gap-16 items-center w-full">
          {/* Left content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-white/90 text-sm font-medium">146 event aktif di Yogyakarta</span>
            </div>

            <h1 className="text-4xl lg:text-6xl font-black text-white leading-[1.1] mb-6">
              Temukan Event<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] to-[#FBBF24]">
                Terbaik di
              </span>
              <br />Yogyakarta
            </h1>

            <p className="text-white/70 text-lg leading-relaxed mb-8 max-w-lg">
              Dari seminar akademik, festival budaya, hingga hackathon inovatif — temukan semua event seru di Jogja dalam satu platform.
            </p>

            {/* Search bar */}
            <div className="bg-white rounded-2xl p-2 flex gap-2 shadow-2xl mb-8 max-w-xl">
              <div className="flex-1 flex items-center gap-2 px-3">
                <Search className="w-5 h-5 text-muted-foreground" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari event, seminar, workshop..."
                  className="flex-1 outline-none text-foreground text-sm bg-transparent"
                />
              </div>
              <button
                onClick={() => onNavigate("events")}
                className="bg-primary text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-blue-700 transition-colors whitespace-nowrap"
              >
                Jelajahi Event
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {["Gratis", "Seminar", "Workshop", "Festival", "Job Fair"].map((tag) => (
                <button
                  key={tag}
                  onClick={() => onNavigate("events")}
                  className="bg-white/10 border border-white/20 text-white/80 text-xs font-medium px-3 py-1.5 rounded-full hover:bg-white/20 transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Tugu + floating cards */}
          <div className="relative hidden lg:flex items-center justify-center">
            <div className="relative">
              {/* Tugu silhouette */}
              <TuguSilhouette className="w-56 h-80 text-white/20 mx-auto" />

              {/* Floating event card 1 */}
              <div className="absolute -left-16 top-8 bg-white rounded-2xl p-4 shadow-2xl w-52 animate-[float_4s_ease-in-out_infinite]">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-blue-100 rounded-xl flex items-center justify-center">
                    <BookOpen className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-xs font-bold text-foreground">Seminar AI</span>
                </div>
                <p className="text-xs text-muted-foreground">22 Jun 2026 · UGM</p>
                <div className="mt-2 text-xs font-bold text-green-600">GRATIS</div>
              </div>

              {/* Floating card 2 */}
              <div className="absolute -right-12 bottom-20 bg-white rounded-2xl p-4 shadow-2xl w-48 animate-[float_4s_ease-in-out_infinite_1s]">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-orange-100 rounded-xl flex items-center justify-center">
                    <Users className="w-4 h-4 text-accent" />
                  </div>
                  <span className="text-xs font-bold text-foreground">1.240 Peserta</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full">
                  <div className="h-full bg-accent rounded-full w-4/5" />
                </div>
                <p className="text-xs text-muted-foreground mt-1">Hampir Penuh!</p>
              </div>

              {/* Badge */}
              <div className="absolute -top-4 -right-4 bg-accent text-white text-xs font-black px-3 py-1.5 rounded-full shadow-lg rotate-6">
                #1 di Jogja 🏆
              </div>
            </div>
          </div>
        </div>

        {/* Wave bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 80L1440 80L1440 40C1200 0 960 80 720 40C480 0 240 80 0 40L0 80Z" fill="#F8FAFC" />
          </svg>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-card border border-border rounded-2xl p-6 text-center hover:shadow-md transition-shadow">
                <s.icon className={`w-7 h-7 mx-auto mb-3 ${s.color}`} />
                <div className={`text-3xl font-black mb-1 ${s.color}`}>{s.value}</div>
                <div className="text-muted-foreground text-sm font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-black text-foreground mb-3">Kategori Event</h2>
            <p className="text-muted-foreground">Pilih kategori yang sesuai minat dan kebutuhanmu</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.name}
                onClick={() => onNavigate("events")}
                className="group bg-card border border-border rounded-2xl p-5 text-center hover:shadow-md hover:border-primary/30 transition-all duration-200 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 rounded-2xl ${cat.color} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                  <cat.icon className="w-6 h-6" />
                </div>
                <div className="font-bold text-sm text-foreground mb-1">{cat.name}</div>
                <div className="text-xs text-muted-foreground">{cat.count} event</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-16 bg-muted/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-black text-foreground mb-2">Event Unggulan</h2>
              <p className="text-muted-foreground">Event terpopuler minggu ini di Yogyakarta</p>
            </div>
            <button
              onClick={() => onNavigate("events")}
              className="hidden md:flex items-center gap-2 text-primary font-semibold text-sm hover:gap-3 transition-all"
            >
              Lihat Semua <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EVENTS.slice(0, 6).map((event) => (
              <EventCard key={event.id} event={event} onNavigate={onNavigate} />
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => onNavigate("events")}
              className="bg-primary text-primary-foreground px-8 py-3.5 rounded-2xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-primary/25"
            >
              Jelajahi Semua Event
            </button>
          </div>
        </div>
      </section>

      {/* Jogja Identity Banner */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-r from-[#0F172A] to-[#1E3A8A]">
        <div className="absolute inset-0 opacity-5 text-white">
          <BatikPattern />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2">
            <TuguSilhouette className="w-32 h-48 text-white/30 mb-6 lg:mb-0" />
          </div>
          <div className="lg:w-1/2 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-accent/20 border border-accent/30 rounded-full px-4 py-2 mb-4">
              <span className="text-accent text-sm font-semibold">Dari Jogja, untuk Jogja</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-black text-white mb-4 leading-tight">
              Platform Event Lokal<br />
              <span className="text-accent">Kebanggaan Yogyakarta</span>
            </h2>
            <p className="text-white/70 mb-8 leading-relaxed">
              EventJogja hadir untuk menghubungkan komunitas lokal, mahasiswa, dan penyelenggara event di seluruh Daerah Istimewa Yogyakarta. Bangga lokal, berkembang bersama.
            </p>
            <button
              onClick={() => onNavigate("about")}
              className="bg-accent text-white px-7 py-3.5 rounded-2xl font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-accent/30"
            >
              Kenali Kami
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── Events Listing Page ──────────────────────────────────────────────────────
export function EventsPage({ onNavigate }: { onNavigate: (page: Page, id?: number) => void }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedPrice, setSelectedPrice] = useState("Semua");
  const categories = ["Semua", ...CATEGORIES.map((c) => c.name)];

  const filtered = EVENTS.filter((e) => {
    const matchSearch = e.title.toLowerCase().includes(search.toLowerCase()) || e.location.toLowerCase().includes(search.toLowerCase());
    const matchCat = selectedCategory === "Semua" || e.category === selectedCategory;
    const matchPrice = selectedPrice === "Semua" || (selectedPrice === "Gratis" ? e.priceNum === 0 : e.priceNum > 0);
    return matchSearch && matchCat && matchPrice;
  });

  return (
    <div className="pt-16 min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0F172A] to-[#1E40AF] py-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 text-white"><BatikPattern /></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-4xl font-black text-white mb-3">Semua Event di Jogja</h1>
          <p className="text-white/70 mb-8">Temukan event yang paling sesuai untukmu</p>

          <div className="bg-white rounded-2xl p-2 flex gap-2 shadow-2xl max-w-2xl mx-auto">
            <div className="flex-1 flex items-center gap-2 px-3">
              <Search className="w-5 h-5 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari event, lokasi, penyelenggara..."
                className="flex-1 outline-none text-foreground text-sm bg-transparent"
              />
            </div>
            <button className="bg-primary text-white px-6 py-2.5 rounded-xl font-semibold text-sm">Cari</button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-8">
          <div className="flex items-center gap-2 mr-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-semibold text-foreground">Filter:</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${selectedCategory === cat ? "bg-primary text-white border-primary" : "bg-white text-foreground border-border hover:border-primary/40"}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex gap-2 ml-auto">
            {["Semua", "Gratis", "Berbayar"].map((p) => (
              <button
                key={p}
                onClick={() => setSelectedPrice(p)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${selectedPrice === p ? "bg-accent text-white border-accent" : "bg-white text-foreground border-border hover:border-accent/40"}`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Results count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-muted-foreground text-sm">
            Menampilkan <span className="font-bold text-foreground">{filtered.length}</span> event
          </p>
          <select className="text-sm border border-border rounded-xl px-3 py-2 bg-white text-foreground outline-none">
            <option>Terbaru</option>
            <option>Paling Populer</option>
            <option>Harga Terendah</option>
          </select>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((event) => (
              <EventCard key={event.id} event={event} onNavigate={onNavigate} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-bold text-foreground mb-2">Event tidak ditemukan</h3>
            <p className="text-muted-foreground">Coba ubah filter atau kata pencarian</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Event Detail Page ────────────────────────────────────────────────────────
export function EventDetailPage({ eventId, onNavigate }: { eventId: number; onNavigate: (page: Page, id?: number) => void }) {
  const event = EVENTS.find((e) => e.id === eventId) || EVENTS[0];
  const pctFull = Math.round(((event.seats - event.seatsLeft) / event.seats) * 100);

  return (
    <div className="pt-16 min-h-screen bg-background">
      {/* Banner */}
      <div className="relative h-72 lg:h-96 overflow-hidden bg-slate-800">
        <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <CategoryBadge category={event.category} />
            <h1 className="text-2xl lg:text-4xl font-black text-white mt-2 max-w-3xl leading-tight">{event.title}</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Detail */}
          <div className="lg:col-span-2 space-y-8">
            {/* Info chips */}
            <div className="flex flex-wrap gap-4">
              {[
                { icon: Calendar, label: event.date, sub: event.time },
                { icon: MapPin, label: event.location },
                { icon: Users, label: `${event.seatsLeft} / ${event.seats} kursi tersisa` },
              ].map((info, i) => (
                <div key={i} className="flex items-center gap-3 bg-card border border-border rounded-2xl px-5 py-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                    <info.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-bold text-foreground text-sm">{info.label}</div>
                    {info.sub && <div className="text-xs text-muted-foreground">{info.sub}</div>}
                  </div>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="text-xl font-black text-foreground mb-4">Tentang Event</h2>
              <p className="text-muted-foreground leading-relaxed">{event.description}</p>
              <p className="text-muted-foreground leading-relaxed mt-3">
                Bergabunglah bersama ratusan peserta dari berbagai perguruan tinggi dan instansi di Yogyakarta. Event ini dirancang untuk memberikan pengalaman belajar yang mendalam dan networking yang bermakna.
              </p>

              <div className="flex flex-wrap gap-2 mt-5">
                {event.tags.map((tag) => (
                  <span key={tag} className="bg-muted text-foreground text-xs font-medium px-3 py-1.5 rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Organizer */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h2 className="text-xl font-black text-foreground mb-4">Penyelenggara</h2>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center">
                  <Award className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <div className="font-bold text-foreground">{event.organizer}</div>
                  <div className="text-sm text-muted-foreground">Penyelenggara Terverifikasi ✓</div>
                  <div className="flex items-center gap-1 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    ))}
                    <span className="text-xs text-muted-foreground ml-1">4.9 (128 ulasan)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Sticky registration card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-card border border-border rounded-2xl p-6 shadow-xl">
              <div className={`text-3xl font-black mb-1 ${event.priceNum === 0 ? "text-green-600" : "text-primary"}`}>
                {event.price}
              </div>
              <div className="text-muted-foreground text-sm mb-5">per peserta</div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Sisa Kursi</span>
                  <span className={`font-bold ${event.seatsLeft < 50 ? "text-red-600" : "text-foreground"}`}>{event.seatsLeft}</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${pctFull > 80 ? "bg-red-500" : pctFull > 60 ? "bg-accent" : "bg-primary"}`}
                    style={{ width: `${pctFull}%` }}
                  />
                </div>
                <div className="text-xs text-muted-foreground">{pctFull}% kursi terisi</div>
              </div>

              <div className="space-y-3 text-sm mb-6">
                {[
                  { icon: Calendar, text: event.date },
                  { icon: Clock, text: event.time },
                  { icon: MapPin, text: event.location },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-muted-foreground">
                    <item.icon className="w-4 h-4 text-primary flex-shrink-0" />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => onNavigate("register")}
                className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold text-base hover:bg-blue-700 transition-colors shadow-lg shadow-primary/25 mb-3"
              >
                Daftar Sekarang
              </button>
              <button className="w-full border border-border text-foreground py-3.5 rounded-xl font-semibold text-sm hover:bg-muted transition-colors flex items-center justify-center gap-2">
                <Share2 className="w-4 h-4" /> Bagikan Event
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Registration Form Page ───────────────────────────────────────────────────
export function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    studentId: "",
    email: "",
    phone: "",
    gender: "",
    university: "",
    event: "",
    interests: [] as string[],
    motivation: "",
    paymentMethod: "",
    file: null as File | null,
  });
  const [submitted, setSubmitted] = useState(false);

  const interests = ["Teknologi", "Desain", "Bisnis", "Seni & Budaya", "Pendidikan", "Kesehatan", "Lingkungan", "Sosial"];

  const toggleInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  if (submitted) {
    return (
      <div className="pt-16 min-h-screen bg-background flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-black text-foreground mb-3">Pendaftaran Berhasil!</h2>
          <p className="text-muted-foreground mb-6">
            Terima kasih, <strong>{formData.fullName || "Peserta"}</strong>! Pendaftaranmu telah kami terima. Cek email untuk konfirmasi lebih lanjut.
          </p>
          <div className="bg-card border border-border rounded-2xl p-4 text-left mb-6">
            <div className="text-xs text-muted-foreground mb-1">ID Pendaftaran</div>
            <div className="font-mono font-bold text-foreground">EJ-2026-{Math.floor(Math.random() * 90000 + 10000)}</div>
          </div>
          <button onClick={() => setSubmitted(false)} className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-bold">
            Kembali ke Form
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0F172A] to-[#1E40AF] py-12 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 text-white"><BatikPattern /></div>
        <div className="relative max-w-2xl mx-auto text-center">
          <h1 className="text-3xl font-black text-white mb-2">Formulir Pendaftaran</h1>
          <p className="text-white/70">Lengkapi data di bawah untuk mendaftar event</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-10">
        <div className="bg-card border border-border rounded-2xl p-8 shadow-sm space-y-6">
          {/* Personal Info */}
          <div>
            <h3 className="font-bold text-foreground mb-5 flex items-center gap-2 text-lg">
              <span className="w-7 h-7 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-black">1</span>
              Data Pribadi
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">Nama Lengkap *</label>
                <input
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Contoh: Demo User 03"
                  className="w-full border border-border rounded-xl px-4 py-3 text-sm text-foreground bg-input-background outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">NIM / NIP</label>
                <input
                  value={formData.studentId}
                  onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                  placeholder="Contoh: 21/123456/TK"
                  className="w-full border border-border rounded-xl px-4 py-3 text-sm text-foreground bg-input-background outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">Email Aktif *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="email@example.com"
                  className="w-full border border-border rounded-xl px-4 py-3 text-sm text-foreground bg-input-background outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-foreground mb-1.5">No. WhatsApp *</label>
                <input
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="08xx-xxxx-xxxx"
                  className="w-full border border-border rounded-xl px-4 py-3 text-sm text-foreground bg-input-background outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-semibold text-foreground mb-1.5">Jenis Kelamin *</label>
              <div className="flex gap-4">
                {["Laki-laki", "Perempuan"].map((g) => (
                  <label key={g} className={`flex-1 flex items-center gap-3 border-2 rounded-xl px-4 py-3 cursor-pointer transition-colors ${formData.gender === g ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`}>
                    <input type="radio" name="gender" value={g} onChange={() => setFormData({ ...formData, gender: g })} className="accent-primary" />
                    <span className="text-sm font-medium text-foreground">{g}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-semibold text-foreground mb-1.5">Asal Universitas / Instansi</label>
              <input
                value={formData.university}
                onChange={(e) => setFormData({ ...formData, university: e.target.value })}
                placeholder="Contoh: Universitas Gadjah Mada"
                className="w-full border border-border rounded-xl px-4 py-3 text-sm text-foreground bg-input-background outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              />
            </div>
          </div>

          <div className="border-t border-border" />

          {/* Event Selection */}
          <div>
            <h3 className="font-bold text-foreground mb-5 flex items-center gap-2 text-lg">
              <span className="w-7 h-7 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-black">2</span>
              Pilih Event
            </h3>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-1.5">Event yang Diminati *</label>
              <select
                value={formData.event}
                onChange={(e) => setFormData({ ...formData, event: e.target.value })}
                className="w-full border border-border rounded-xl px-4 py-3 text-sm text-foreground bg-input-background outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
              >
                <option value="">-- Pilih Event --</option>
                {EVENTS.map((e) => (
                  <option key={e.id} value={e.id}>{e.title}</option>
                ))}
              </select>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-semibold text-foreground mb-2">Minat & Bidang</label>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-colors ${formData.interests.includes(interest) ? "bg-primary text-white border-primary" : "bg-white text-foreground border-border hover:border-primary/40"}`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-semibold text-foreground mb-1.5">Motivasi Mengikuti Event</label>
              <textarea
                value={formData.motivation}
                onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                placeholder="Ceritakan motivasi dan apa yang ingin kamu dapatkan dari event ini..."
                rows={4}
                className="w-full border border-border rounded-xl px-4 py-3 text-sm text-foreground bg-input-background outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none"
              />
            </div>
          </div>

          <div className="border-t border-border" />

          {/* Payment */}
          <div>
            <h3 className="font-bold text-foreground mb-5 flex items-center gap-2 text-lg">
              <span className="w-7 h-7 bg-primary/10 text-primary rounded-lg flex items-center justify-center text-sm font-black">3</span>
              Pembayaran
            </h3>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Metode Pembayaran</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {["Transfer Bank", "GoPay", "OVO", "DANA", "ShopeePay", "Tunai"].map((method) => (
                  <label
                    key={method}
                    className={`flex items-center gap-2 border-2 rounded-xl px-4 py-3 cursor-pointer transition-colors ${formData.paymentMethod === method ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`}
                  >
                    <input type="radio" name="payment" value={method} onChange={() => setFormData({ ...formData, paymentMethod: method })} className="accent-primary" />
                    <span className="text-sm font-medium text-foreground">{method}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-semibold text-foreground mb-1.5">Upload Bukti Pembayaran</label>
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer bg-muted/30">
                <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-3" />
                <p className="text-sm font-medium text-foreground mb-1">Drag & drop atau klik untuk upload</p>
                <p className="text-xs text-muted-foreground">PNG, JPG, PDF (maks. 5 MB)</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setSubmitted(true)}
            className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold text-base hover:bg-blue-700 transition-colors shadow-lg shadow-primary/20"
          >
            Daftar Sekarang →
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── About Page ───────────────────────────────────────────────────────────────
export function AboutPage() {
  const whyItems = [
    { icon: Zap, title: "Cepat & Mudah", desc: "Temukan dan daftar event dalam hitungan menit, tanpa kerumitan." },
    { icon: Shield, title: "Terpercaya", desc: "Semua event terverifikasi dan penyelenggara telah melalui proses seleksi ketat." },
    { icon: Globe, title: "Jangkauan Luas", desc: "Ribuan event dari 5 kota di Daerah Istimewa Yogyakarta." },
    { icon: Heart, title: "Komunitas Lokal", desc: "Mendukung pertumbuhan komunitas dan ekosistem kreatif Jogja." },
  ];

  return (
    <div className="pt-16 min-h-screen bg-background">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-[#0F172A] to-[#1E3A8A] py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-5 text-white"><BatikPattern /></div>
        <div className="absolute right-0 top-0 opacity-10">
          <TuguSilhouette className="w-64 h-96 text-white" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="text-4xl lg:text-5xl font-black text-white mb-4">
            Tentang <span className="text-accent">EventJogja</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            Platform digital yang lahir dari kecintaan pada kota Yogyakarta dan semangat membangun ekosistem event yang lebih baik.
          </p>
        </div>
      </div>

      {/* About section */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-black text-foreground mb-5">Kami Hadir untuk Yogyakarta</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              EventJogja adalah platform event discovery pertama yang berfokus pada ekosistem Daerah Istimewa Yogyakarta. Kami percaya bahwa setiap mahasiswa, profesional muda, dan komunitas lokal berhak mendapatkan akses mudah ke event-event berkualitas.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Didirikan pada 2024 oleh mahasiswa UGM, EventJogja kini telah membantu lebih dari 28.000 peserta menemukan event yang relevan dengan minat dan karir mereka.
            </p>
            <div className="flex gap-6">
              {[{ num: "2024", label: "Tahun Berdiri" }, { num: "28K+", label: "Peserta" }, { num: "4.9⭐", label: "Rating" }].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-black text-primary">{stat.num}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop&auto=format"
              alt="EventJogja team"
              className="rounded-2xl shadow-xl"
            />
            <div className="absolute -bottom-4 -left-4 bg-accent text-white p-4 rounded-2xl shadow-lg">
              <div className="text-2xl font-black">146+</div>
              <div className="text-xs font-medium">Event Aktif</div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-primary rounded-2xl p-8 text-white">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-5">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black mb-4">Visi</h3>
              <p className="text-white/80 leading-relaxed">
                Menjadi platform event terpercaya dan terbesar di Yogyakarta yang mendorong pertumbuhan komunitas, pendidikan, dan ekonomi kreatif lokal.
              </p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-5">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-2xl font-black text-foreground mb-4">Misi</h3>
              <ul className="space-y-3 text-muted-foreground">
                {[
                  "Memudahkan akses informasi event berkualitas bagi semua kalangan",
                  "Mendukung penyelenggara event lokal dengan platform digital",
                  "Membangun ekosistem komunitas yang saling terhubung di Jogja",
                ].map((m) => (
                  <li key={m} className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-foreground mb-3">Tim Kami</h2>
            <p className="text-muted-foreground">Orang-orang hebat di balik EventJogja</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member) => (
              <div key={member.name} className="bg-card border border-border rounded-2xl p-6 text-center hover:shadow-md transition-shadow">
                <img src={member.avatar} alt={member.name} className="w-20 h-20 rounded-full mx-auto mb-4 object-cover" />
                <div className="font-bold text-foreground mb-1">{member.name}</div>
                <div className="text-sm text-muted-foreground">{member.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-16 px-6 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-foreground mb-3">Kenapa EventJogja?</h2>
            <p className="text-muted-foreground">Alasan ribuan pengguna memilih kami</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyItems.map((item) => (
              <div key={item.title} className="bg-card border border-border rounded-2xl p-6 hover:shadow-md transition-shadow hover:-translate-y-1 duration-200">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-bold text-foreground mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ─── Contact Page ─────────────────────────────────────────────────────────────
export function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="bg-gradient-to-br from-[#0F172A] to-[#1E40AF] py-16 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 text-white"><BatikPattern /></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-black text-white mb-3">Hubungi Kami</h1>
          <p className="text-white/70">Kami siap membantu kamu menemukan event terbaik di Jogja</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-5">
            {[
              { icon: Mail, title: "Email", value: "hello@example.com", sub: "Balas dalam 24 jam" },
              { icon: Phone, title: "WhatsApp", value: "+62 8XX-XXXX-XXXX", sub: "Senin–Jumat, 08.00–17.00 WIB" },
              { icon: MapPin, title: "Alamat", value: "Alamat demo, Yogyakarta", sub: "DIY (demo)" },
              { icon: Globe, title: "Website", value: "eventjogja.example", sub: "Platform utama kami" },
            ].map((item) => (
              <div key={item.title} className="bg-card border border-border rounded-2xl p-5 flex items-start gap-4 hover:shadow-md transition-shadow">
                <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-bold text-foreground mb-0.5">{item.title}</div>
                  <div className="text-sm font-medium text-primary">{item.value}</div>
                  <div className="text-xs text-muted-foreground">{item.sub}</div>
                </div>
              </div>
            ))}

            {/* Social Media */}
            <div className="bg-card border border-border rounded-2xl p-5">
              <div className="font-bold text-foreground mb-4">Ikuti Kami</div>
              <div className="flex gap-3">
                {[
                  { Icon: Instagram, label: "@demo_event", color: "bg-pink-100 text-pink-600" },
                  { Icon: Twitter, label: "@demo_event", color: "bg-blue-100 text-blue-600" },
                  { Icon: Youtube, label: "EventJogja", color: "bg-red-100 text-red-600" },
                ].map(({ Icon, label, color }) => (
                  <button key={label} className={`flex items-center gap-2 ${color} px-3 py-2 rounded-xl text-xs font-medium hover:opacity-80 transition-opacity`}>
                    <Icon className="w-4 h-4" /> {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="bg-muted rounded-2xl overflow-hidden h-48 relative">
              <img
                src="https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=500&h=300&fit=crop&auto=format"
                alt="Malioboro Yogyakarta"
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2 flex items-center gap-2 shadow">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-foreground">Malioboro, Yogyakarta</span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            {sent ? (
              <div className="bg-card border border-border rounded-2xl p-12 text-center">
                <CheckCircle className="w-14 h-14 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-black text-foreground mb-2">Pesan Terkirim!</h3>
                <p className="text-muted-foreground mb-5">Tim kami akan menghubungi kamu dalam 1x24 jam kerja.</p>
                <button onClick={() => setSent(false)} className="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl font-semibold text-sm">
                  Kirim Pesan Lagi
                </button>
              </div>
            ) : (
              <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
                <h2 className="text-2xl font-black text-foreground mb-6">Kirim Pesan</h2>
                <div className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-1.5">Nama Lengkap</label>
                      <input
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Nama kamu"
                        className="w-full border border-border rounded-xl px-4 py-3 text-sm text-foreground bg-input-background outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-foreground mb-1.5">Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="email@example.com"
                        className="w-full border border-border rounded-xl px-4 py-3 text-sm text-foreground bg-input-background outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-1.5">Subjek</label>
                    <input
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Perihal pesan kamu"
                      className="w-full border border-border rounded-xl px-4 py-3 text-sm text-foreground bg-input-background outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-1.5">Pesan</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tulis pesanmu di sini..."
                      rows={6}
                      className="w-full border border-border rounded-xl px-4 py-3 text-sm text-foreground bg-input-background outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none"
                    />
                  </div>
                  <button
                    onClick={() => setSent(true)}
                    className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-primary/20"
                  >
                    Kirim Pesan
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Admin Dashboard ──────────────────────────────────────────────────────────
