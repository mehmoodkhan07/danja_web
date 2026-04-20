"use client";

import { useEffect, useState } from "react";
import { getDashboardStats, getBookings, getLeads } from "@/app/actions";
import { 
  Users, 
  Calendar, 
  ImageIcon, 
  Star, 
  Tag,
  ArrowRight
} from "lucide-react";
import Link from "next/link";

type Booking = { id: string; name?: string; event_type?: string; date?: string; };
type Lead = { id: string; name?: string; preference?: string; event_type?: string; created_at: string; };
type Stats = { bookings: number; leads: number; gallery: number; services: number; testimonials: number; };

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<Stats>({ bookings: 0, leads: 0, gallery: 0, services: 0, testimonials: 0 });
  const [recentBookings, setRecentBookings] = useState<Booking[]>([]);
  const [recentLeads, setRecentLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    var active = true;
    var t = setTimeout(function() { if (active) setLoading(false); }, 6000);

    getDashboardStats().then(function(s) {
      if (!active) return;
      if (s.success) setStats(s.stats as Stats);
      
      getBookings().then(function(b) {
        if (!active) return;
        if (b.success) setRecentBookings((b.data?.slice(0, 5) || []) as Booking[]);
        
        getLeads().then(function(l) {
          if (!active) return;
          if (l.success) setRecentLeads((l.data?.slice(0, 5) || []) as Lead[]);
          setLoading(false);
          clearTimeout(t);
        });
      });
    }).catch(function() {
      if (active) setLoading(false);
    });

    return function() { active = false; clearTimeout(t); };
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center h-[50vh]">
      <p className="text-gold animate-pulse text-sm font-bold uppercase tracking-widest">Loading Dashboard...</p>
    </div>
  );

  const statCards = [
    { label: "Bookings", value: stats.bookings, icon: Calendar, href: "/admin/bookings" },
    { label: "Leads", value: stats.leads, icon: Users, href: "/admin/leads" },
    { label: "Photos", value: stats.gallery, icon: ImageIcon, href: "/admin/gallery" },
    { label: "Packages", value: stats.services, icon: Tag, href: "/admin/services" },
    { label: "Reviews", value: stats.testimonials, icon: Star, href: "/admin/testimonials" },
  ];

  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-3xl md:text-4xl font-serif text-white mb-2">Welcome, Danja</h1>
        <p className="text-zinc-500 text-sm">Here is a quick overview of your studio activity today.</p>
      </header>

      {/* Grid of Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((s, i) => (
          <Link 
            key={i} 
            href={s.href}
            className="p-6 bg-zinc-900 border border-zinc-800 rounded-xl hover:border-gold/30 transition-colors group"
          >
            <div className="flex items-center justify-between mb-4">
              <s.icon className="text-gold w-5 h-5" />
              <ArrowRight className="w-4 h-4 text-zinc-700 group-hover:text-gold transition-colors" />
            </div>
            <p className="text-3xl font-bold text-white mb-1">{s.value}</p>
            <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">{s.label}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Session Requests */}
        <section className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-white/5">
            <h2 className="text-sm font-bold uppercase tracking-widest flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-gold" />
              <span>Latest Bookings</span>
            </h2>
            <Link href="/admin/bookings" className="text-[10px] text-gold font-bold uppercase hover:underline">View All</Link>
          </div>
          <div className="divide-y divide-zinc-800">
            {recentBookings.length === 0 ? (
               <p className="p-10 text-center text-zinc-600 text-sm italic">No bookings registered yet.</p>
            ) : recentBookings.map((b) => (
              <div key={b.id} className="p-5 flex items-center justify-between hover:bg-zinc-800/30 transition-colors">
                <div>
                  <p className="font-bold text-white text-sm">{b.name}</p>
                  <p className="text-xs text-zinc-500">{b.event_type} — {b.date || "TBD"}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-800" />
              </div>
            ))}
          </div>
        </section>

        {/* Recent Chat Leads */}
        <section className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-6 border-b border-zinc-800 flex items-center justify-between bg-white/5">
            <h2 className="text-sm font-bold uppercase tracking-widest flex items-center space-x-2">
              <Users className="w-4 h-4 text-gold" />
              <span>Recent Chat Leads</span>
            </h2>
            <Link href="/admin/leads" className="text-[10px] text-gold font-bold uppercase hover:underline">View All</Link>
          </div>
          <div className="divide-y divide-zinc-800">
            {recentLeads.length === 0 ? (
               <p className="p-10 text-center text-zinc-600 text-sm italic">No leads harvested yet.</p>
            ) : recentLeads.map((l) => (
              <div key={l.id} className="p-5 flex items-center justify-between hover:bg-zinc-800/30 transition-colors">
                <div>
                  <p className="font-bold text-white text-sm">{l.name || "Anonymous"}</p>
                  <p className="text-xs text-zinc-500">Interested in {l.preference || l.event_type || "Photography"}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-gold/60">{new Date(l.created_at).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Quick Help Footer */}
      <footer className="pt-10 flex flex-col sm:flex-row justify-between items-center text-zinc-600 border-t border-zinc-900 text-[10px] font-bold uppercase tracking-[0.2em]">
        <p>Danja Barber Studio Administrator v2.0</p>
        <p>© 2026 Studio Portal</p>
      </footer>
    </div>
  );
}
