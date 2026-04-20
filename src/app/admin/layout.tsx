"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Calendar,
  Image as ImageIcon,
  Tag,
  Users,
  Star,
  Menu,
  X,
  LogOut,
  Camera
} from "lucide-react";
import { cn } from "@/lib/utils";

const adminLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/bookings", label: "Bookings", icon: Calendar },
  { href: "/admin/gallery", label: "Gallery", icon: ImageIcon },
  { href: "/admin/services", label: "Services", icon: Tag },
  { href: "/admin/leads", label: "Leads", icon: Users },
  { href: "/admin/testimonials", label: "Reviews", icon: Star },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [isLogged, setIsLogged] = useState(false);
  const [password, setPassword] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname() || "";

  useEffect(() => {
    try {
      var sess = localStorage.getItem("danja_admin_session");
      if (sess === "active") setIsLogged(true);
    } catch (e) {}
    setMounted(true);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === (process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "admin123")) {
      localStorage.setItem("danja_admin_session", "active");
      setIsLogged(true);
    } else {
      alert("Incorrect password.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("danja_admin_session");
    setIsLogged(false);
    window.location.reload();
  };

  if (!mounted) return <div className="min-h-screen bg-black" />;

  if (!isLogged) {
    return (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black p-4">
        <div className="w-full max-w-sm bg-zinc-900 border border-zinc-800 p-8 rounded-2xl shadow-2xl">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="text-center space-y-2">
              <Camera className="w-12 h-12 text-gold mx-auto" />
              <h1 className="text-2xl font-serif text-white">Studio Admin</h1>
              <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Danja Barber Photography</p>
            </div>
            <div className="space-y-4">
              <input
                type="password"
                placeholder="Admin Password"
                className="w-full bg-black border border-zinc-800 px-4 py-3 text-white rounded-lg outline-none focus:border-gold transition-colors"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button className="w-full py-4 bg-gold text-black font-bold uppercase tracking-[0.2em] rounded-lg hover:bg-[#D4AF37E6] transition-colors">
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#080808]">
      {/* Mobile Navigation Toggle */}
      <div className="md:hidden flex items-center justify-between p-4 bg-zinc-900 border-b border-zinc-800">
         <div className="flex items-center space-x-2">
            <Camera className="w-6 h-6 text-gold" />
            <span className="font-serif text-sm font-bold text-white tracking-widest uppercase">Admin</span>
         </div>
         <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-zinc-400">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
         </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={cn(
        "bg-[#18181B80] border-r border-zinc-800 transition-all duration-300 w-64 md:flex flex-col z-50",
        isMobileMenuOpen ? "fixed inset-0 pt-20" : "hidden"
      )}>
        <div className="p-8 hidden md:block">
           <Link href="/admin" className="flex items-center space-x-3 group">
              <Camera className="w-8 h-8 text-gold group-hover:rotate-12 transition-all" />
              <div>
                 <h2 className="text-lg font-serif text-white tracking-tight leading-none">Danja</h2>
                 <p className="text-[9px] uppercase tracking-[0.3em] text-zinc-500 font-black mt-1">Dashboard</p>
              </div>
           </Link>
        </div>

        <nav className="flex-1 px-4 py-6 md:py-0 space-y-2">
          {adminLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all",
                  isActive 
                    ? "bg-gold text-black shadow-lg shadow-[#D4AF3733]" 
                    : "text-zinc-500 hover:text-white hover:bg-zinc-800"
                )}
              >
                <Icon size={18} />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-zinc-800">
           <button 
             onClick={handleLogout}
             className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-red-500 hover:bg-[#FF00000D] transition-all"
           >
             <LogOut size={18} />
             <span>Sign Out</span>
           </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-12 overflow-y-auto max-w-6xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
