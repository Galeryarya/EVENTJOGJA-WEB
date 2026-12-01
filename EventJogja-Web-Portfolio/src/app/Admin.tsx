import { useState } from "react";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Users, Menu, Bell, Settings, LogOut, Home, List, UserCheck, CreditCard, BarChart2, Eye, Edit, Trash2, CheckCircle, XCircle, AlertCircle, TrendingUp, DollarSign, Activity } from "lucide-react";
import { MONTHLY_DATA, CATEGORY_DATA } from "./Data";
import { TuguSilhouette } from "./Components";
export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "events", label: "Events", icon: List },
    { id: "participants", label: "Peserta", icon: UserCheck },
    { id: "payments", label: "Pembayaran", icon: CreditCard },
    { id: "reports", label: "Laporan", icon: BarChart2 },
    { id: "settings", label: "Pengaturan", icon: Settings },
  ];

  const widgets = [
    { label: "Total Event", value: "146", change: "+12%", trend: "up", icon: List, color: "bg-primary/10 text-primary" },
    { label: "Total Peserta", value: "28.412", change: "+8.4%", trend: "up", icon: Users, color: "bg-green-100 text-green-700" },
    { label: "Pendapatan", value: "Rp 91,2 Jt", change: "+23%", trend: "up", icon: DollarSign, color: "bg-orange-100 text-orange-700" },
    { label: "Event Aktif", value: "38", change: "+5", trend: "up", icon: Activity, color: "bg-purple-100 text-purple-700" },
  ];

  const recentEvents = [
    { name: "Seminar AI UGM", date: "22 Jun 2026", participants: 413, status: "active", revenue: "Gratis" },
    { name: "Workshop UI/UX Figma", date: "28 Jun 2026", participants: 28, status: "active", revenue: "Rp 2.1 Jt" },
    { name: "Festival Budaya Jogja", date: "5 Jul 2026", participants: 2660, status: "active", revenue: "Gratis" },
    { name: "Webinar Fresh Graduate", date: "15 Jul 2026", participants: 544, status: "pending", revenue: "Gratis" },
    { name: "Hackathon TechFest", date: "19–20 Jul 2026", participants: 157, status: "active", revenue: "Rp 15.7 Jt" },
  ];

  const payments = [
    { user: "Demo User 01", event: "Workshop UI/UX", amount: "Rp 75.000", status: "verified", date: "12 Jun 2026" },
    { user: "Demo User 02", event: "Hackathon TechFest", amount: "Rp 100.000", status: "pending", date: "13 Jun 2026" },
    { user: "Demo User 03", event: "Workshop UI/UX", amount: "Rp 75.000", status: "verified", date: "14 Jun 2026" },
    { user: "Demo User 04", event: "Hackathon TechFest", amount: "Rp 100.000", status: "rejected", date: "14 Jun 2026" },
    { user: "Demo User 05", event: "Workshop UI/UX", amount: "Rp 75.000", status: "pending", date: "14 Jun 2026" },
  ];

  const statusBadge = (status: string) => {
    const config: Record<string, { cls: string; label: string; icon: typeof CheckCircle }> = {
      active: { cls: "bg-green-100 text-green-700", label: "Aktif", icon: CheckCircle },
      pending: { cls: "bg-yellow-100 text-yellow-700", label: "Pending", icon: AlertCircle },
      verified: { cls: "bg-green-100 text-green-700", label: "Terverifikasi", icon: CheckCircle },
      rejected: { cls: "bg-red-100 text-red-700", label: "Ditolak", icon: XCircle },
    };
    const cfg = config[status] || config.pending;
    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${cfg.cls}`}>
        <cfg.icon className="w-3 h-3" />
        {cfg.label}
      </span>
    );
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden font-[Poppins]">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? "w-60" : "w-16"} transition-all duration-300 bg-sidebar flex flex-col flex-shrink-0`}>
        <div className="h-16 flex items-center px-4 border-b border-sidebar-border">
          {sidebarOpen ? (
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
                <TuguSilhouette className="w-4 h-5 text-white" />
              </div>
              <span className="font-black text-white text-sm">Event<span className="text-accent">Jogja</span></span>
            </div>
          ) : (
            <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center mx-auto">
              <TuguSilhouette className="w-4 h-5 text-white" />
            </div>
          )}
        </div>

        <nav className="flex-1 py-4 px-2 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${activeTab === item.id ? "bg-sidebar-primary text-white" : "text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground"}`}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span className="text-sm font-medium truncate">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-2 border-t border-sidebar-border">
          <button className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors`}>
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span className="text-sm font-medium">Keluar</span>}
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-border flex items-center px-6 justify-between flex-shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-xl hover:bg-muted transition-colors">
              <Menu className="w-5 h-5 text-foreground" />
            </button>
            <div>
              <h2 className="font-bold text-foreground capitalize text-sm">{navItems.find((n) => n.id === activeTab)?.label}</h2>
              <p className="text-xs text-muted-foreground">Sabtu, 14 Juni 2026</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-xl hover:bg-muted transition-colors relative">
              <Bell className="w-5 h-5 text-foreground" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full" />
            </button>
            <div className="flex items-center gap-2.5">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&auto=format"
                alt="Admin"
                className="w-8 h-8 rounded-full object-cover"
              />
              <div className="hidden sm:block">
                <div className="text-sm font-semibold text-foreground leading-none">Demo Admin</div>
                <div className="text-xs text-muted-foreground">Super Admin</div>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6 bg-muted/20">
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              {/* Widgets */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {widgets.map((w) => (
                  <div key={w.label} className="bg-white border border-border rounded-2xl p-5 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${w.color}`}>
                        <w.icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" /> {w.change}
                      </span>
                    </div>
                    <div className="text-2xl font-black text-foreground mb-1">{w.value}</div>
                    <div className="text-sm text-muted-foreground">{w.label}</div>
                  </div>
                ))}
              </div>

              {/* Charts */}
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white border border-border rounded-2xl p-6">
                  <h3 className="font-bold text-foreground mb-5">Registrasi Bulanan</h3>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={MONTHLY_DATA}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                      <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                      <Tooltip
                        contentStyle={{ borderRadius: "12px", border: "1px solid #E2E8F0", fontSize: "12px" }}
                        formatter={(v: number) => [v.toLocaleString("id"), "Registrasi"]}
                      />
                      <Bar dataKey="registrations" fill="#2563EB" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white border border-border rounded-2xl p-6">
                  <h3 className="font-bold text-foreground mb-5">Kategori Event</h3>
                  <ResponsiveContainer width="100%" height={180}>
                    <PieChart>
                      <Pie data={CATEGORY_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                        {CATEGORY_DATA.map((entry, index) => (
                          <Cell key={index} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(v: number) => [v, "Event"]} contentStyle={{ borderRadius: "12px", fontSize: "12px" }} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="grid grid-cols-2 gap-1 mt-2">
                    {CATEGORY_DATA.map((d) => (
                      <div key={d.name} className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: d.color }} />
                        <span className="text-xs text-muted-foreground truncate">{d.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Revenue Line Chart */}
              <div className="bg-white border border-border rounded-2xl p-6">
                <h3 className="font-bold text-foreground mb-5">Tren Pendapatan (2026)</h3>
                <ResponsiveContainer width="100%" height={180}>
                  <LineChart data={MONTHLY_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: "#64748B" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000000).toFixed(0)} Jt`} />
                    <Tooltip
                      contentStyle={{ borderRadius: "12px", border: "1px solid #E2E8F0", fontSize: "12px" }}
                      formatter={(v: number) => [`Rp ${(v / 1000000).toFixed(1)} Juta`, "Pendapatan"]}
                    />
                    <Line type="monotone" dataKey="revenue" stroke="#F97316" strokeWidth={2.5} dot={{ r: 4, fill: "#F97316" }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Recent Events Table */}
              <div className="bg-white border border-border rounded-2xl overflow-hidden">
                <div className="px-6 py-4 border-b border-border flex items-center justify-between">
                  <h3 className="font-bold text-foreground">Event Terkini</h3>
                  <button className="text-primary text-sm font-semibold hover:underline">Lihat Semua</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-muted/40">
                        <th className="text-left px-6 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wide">Event</th>
                        <th className="text-left px-6 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wide">Tanggal</th>
                        <th className="text-left px-6 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wide">Peserta</th>
                        <th className="text-left px-6 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wide">Pendapatan</th>
                        <th className="text-left px-6 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wide">Status</th>
                        <th className="text-left px-6 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wide">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {recentEvents.map((event) => (
                        <tr key={event.name} className="hover:bg-muted/20 transition-colors">
                          <td className="px-6 py-4 text-sm font-semibold text-foreground">{event.name}</td>
                          <td className="px-6 py-4 text-sm text-muted-foreground">{event.date}</td>
                          <td className="px-6 py-4 text-sm text-foreground font-medium">{event.participants.toLocaleString("id")}</td>
                          <td className="px-6 py-4 text-sm font-medium text-foreground">{event.revenue}</td>
                          <td className="px-6 py-4">{statusBadge(event.status)}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-1">
                              <button className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-primary"><Eye className="w-4 h-4" /></button>
                              <button className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"><Edit className="w-4 h-4" /></button>
                              <button className="p-1.5 rounded-lg hover:bg-red-50 transition-colors text-muted-foreground hover:text-red-500"><Trash2 className="w-4 h-4" /></button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === "payments" && (
            <div className="bg-white border border-border rounded-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-border flex items-center justify-between">
                <h3 className="font-bold text-foreground">Verifikasi Pembayaran</h3>
                <div className="flex items-center gap-2">
                  <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-3 py-1 rounded-full">2 Pending</span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-muted/40">
                      {["Peserta", "Event", "Nominal", "Tanggal", "Status", "Aksi"].map((h) => (
                        <th key={h} className="text-left px-6 py-3 text-xs font-bold text-muted-foreground uppercase tracking-wide">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {payments.map((p) => (
                      <tr key={p.user + p.event} className="hover:bg-muted/20 transition-colors">
                        <td className="px-6 py-4 text-sm font-semibold text-foreground">{p.user}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{p.event}</td>
                        <td className="px-6 py-4 text-sm font-bold text-foreground">{p.amount}</td>
                        <td className="px-6 py-4 text-sm text-muted-foreground">{p.date}</td>
                        <td className="px-6 py-4">{statusBadge(p.status)}</td>
                        <td className="px-6 py-4">
                          {p.status === "pending" && (
                            <div className="flex gap-2">
                              <button className="text-xs bg-green-500 text-white px-3 py-1.5 rounded-lg font-semibold hover:bg-green-600 transition-colors">Verifikasi</button>
                              <button className="text-xs bg-red-100 text-red-600 px-3 py-1.5 rounded-lg font-semibold hover:bg-red-200 transition-colors">Tolak</button>
                            </div>
                          )}
                          {p.status !== "pending" && (
                            <button className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-primary"><Eye className="w-4 h-4" /></button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {(activeTab === "events" || activeTab === "participants" || activeTab === "reports" || activeTab === "settings") && (
            <div className="flex items-center justify-center h-64">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  {(() => {
                    const item = navItems.find((n) => n.id === activeTab);
                    if (!item) return null;
                    const Icon = item.icon;
                    return <Icon className="w-8 h-8 text-primary" />;
                  })()}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{navItems.find((n) => n.id === activeTab)?.label}</h3>
                <p className="text-muted-foreground text-sm">Halaman sedang dalam pengembangan</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
