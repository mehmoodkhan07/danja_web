import Link from "next/link";
import { Camera, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-gold/10 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link href="/" className="flex items-center space-x-2">
            <Camera className="w-8 h-8 text-gold" />
            <div className="flex flex-col">
              <span className="font-serif text-xl font-bold tracking-widest text-gold">DANJA BARBER</span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-ivory/60">Photography</span>
            </div>
          </Link>
          <div className="space-y-1">
            <p className="text-gold/60 text-[8px] uppercase tracking-[0.4em] font-bold">
              Ephesians 2:10
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed italic">
              &quot;Telling the stories of gold souls through cinematic and emotional photography.&quot;
            </p>
          </div>
          <div className="flex space-x-4">
            <Link href="https://instagram.com/danjabarberphotography" target="_blank" className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center hover:bg-gold hover:text-black transition-all group">
              <svg
                className="w-5 h-5 fill-current transition-transform group-hover:scale-110"
                viewBox="0 0 24 24"
              >
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.332 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.332-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </Link>
            <Link href="https://facebook.com/danjabarberphotography" target="_blank" className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center hover:bg-gold hover:text-black transition-all group">
              <svg
                className="w-5 h-5 fill-current transition-transform group-hover:scale-110"
                viewBox="0 0 24 24"
              >
                <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
              </svg>
            </Link>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="font-serif text-lg text-gold uppercase tracking-widest">Navigation</h4>
          <nav className="flex flex-col space-y-4 text-sm uppercase tracking-widest">
            <Link href="/gallery" className="hover:text-gold transition-colors">Portfolios</Link>
            <Link href="/services" className="hover:text-gold transition-colors">Services</Link>
            <Link href="/about" className="hover:text-gold transition-colors">About Me</Link>
            <Link href="/process" className="hover:text-gold transition-colors">The Experience</Link>
            <Link href="/contact" className="hover:text-gold transition-colors">Book a Session</Link>
          </nav>
        </div>

        <div className="space-y-6">
          <h4 className="font-serif text-lg text-gold uppercase tracking-widest">Services</h4>
          <nav className="flex flex-col space-y-4 text-sm uppercase tracking-widest">
            <span className="text-muted-foreground">Weddings & Elopements</span>
            <span className="text-muted-foreground">Couples & Engagements</span>
            <span className="text-muted-foreground">Family Portraits</span>
            <span className="text-muted-foreground">Western Lifestyle</span>
          </nav>
        </div>

        <div className="space-y-6">
          <h4 className="font-serif text-lg text-gold uppercase tracking-widest">Contact</h4>
          <div className="flex flex-col space-y-4 text-sm">
            <div className="flex items-center space-x-3 text-muted-foreground">
              <MapPin size={18} className="text-gold" />
              <span>Colorado & Wyoming, USA</span>
            </div>
            <div className="flex items-center space-x-3 text-muted-foreground">
              <Phone size={18} className="text-gold" />
              <span>+1 (970) 218-2590</span>
            </div>
            <div className="flex items-center space-x-3 text-muted-foreground">
              <Mail size={18} className="text-gold" />
              <span>danjabarberphotography@gmail.com</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-gold/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-muted-foreground/50">
        <p>© 2026 Danja Barber Photography. All rights reserved.</p>
      </div>
    </footer>
  );
}
