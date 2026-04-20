import Link from "next/link";
import { Camera, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="h-screen flex flex-col items-center justify-center space-y-8 bg-black">
      <div className="relative">
        <h1 className="text-[150px] md:text-[250px] font-serif text-charcoal leading-none">404</h1>
        <div className="absolute inset-0 flex items-center justify-center">
            <Camera className="w-20 h-20 text-gold" />
        </div>
      </div>
      
      <div className="text-center space-y-4">
        <h2 className="text-3xl font-serif text-ivory">Lost in the Mountains?</h2>
        <p className="text-muted-foreground italic">The story you&apos;re looking for doesn&apos;t exist yet.</p>
      </div>

      <Link 
        href="/" 
        className="flex items-center space-x-3 px-10 py-4 bg-gold text-black font-bold uppercase tracking-widest rounded-sm hover:scale-105 transition-all"
      >
        <Home size={18} />
        <span>Return Home</span>
      </Link>
    </div>
  );
}
