import Link from "next/link";
import { CheckCircle, Heart, ArrowLeft } from "lucide-react";

export default function ThankYouPage() {
  return (
    <div className="pt-32 pb-20 px-6 h-[80vh] flex flex-col items-center justify-center text-center space-y-8">
      <div className="w-20 h-20 rounded-full bg-[#D4AF371A] border border-gold flex items-center justify-center text-gold mb-4 animate-bounce">
        <CheckCircle size={40} />
      </div>
      
      <div className="space-y-4 max-w-2xl">
        <h1 className="text-5xl md:text-7xl font-serif text-gold">Thank You!</h1>
        <p className="text-xl text-[#FDF5E6CC] italic leading-relaxed">
          &quot;Your story has reached me. I&apos;m already excited to read more about it.&quot;
        </p>
        <p className="text-muted-foreground">
          I&apos;ll personally review your message and get back to you within 24-48 hours. In the meantime, feel free to follow my journey on Instagram.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-6 pt-10">
        <Link 
          href="/" 
          className="flex items-center space-x-2 text-[#FDF5E699] hover:text-gold transition-colors uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>
        <Link 
          href="/gallery" 
          className="px-10 py-4 border border-gold text-gold font-bold uppercase tracking-widest hover:bg-gold hover:text-black transition-all rounded-sm"
        >
          Browse More Portfolios
        </Link>
      </div>

      <div className="pt-20 opacity-30">
        <Heart className="text-gold fill-gold w-8 h-8 mx-auto" />
      </div>
    </div>
  );
}
