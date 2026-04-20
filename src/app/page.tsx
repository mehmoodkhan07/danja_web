import Hero from "@/components/sections/Hero";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import { getTestimonials } from "@/app/actions";

type Testimonial = {
  id: string;
  client_name: string;
  quote: string;
  session_type?: string;
  location?: string;
  is_featured?: boolean;
};

// Fallback testimonials if DB is empty
const FALLBACK_TESTIMONIALS: Testimonial[] = [
  { id: "1", client_name: "The Millers", quote: "We were so nervous about our shoot, but her warm energy and eye for detail made everything feel so natural. The photos aren't just images; they are memories we can feel.", session_type: "Rocky Mountain Session" },
  { id: "2", client_name: "Ashley & Jake", quote: "Danja has an incredible talent for capturing pure, raw emotion. Our engagement session felt like a dream — she truly tells your story.", session_type: "Couples Session, Wyoming" },
];

export default async function Home() {
  const { data: testimonialData } = await getTestimonials();
  const testimonials: Testimonial[] = (testimonialData && testimonialData.length > 0)
    ? (testimonialData as Testimonial[])
    : FALLBACK_TESTIMONIALS;

  // Pick featured ones for homepage, fallback to first two
  const featured = testimonials.filter(t => t.is_featured).length > 0
    ? testimonials.filter(t => t.is_featured)
    : testimonials.slice(0, 2);

  return (
    <div className="flex flex-col w-full overflow-hidden">
      <Hero />

      {/* Intro Section */}
      <section className="py-20 md:py-32 px-6 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center lg:space-x-20">
          <div className="w-full lg:w-1/2 space-y-6 md:space-y-8 text-center lg:text-left mb-12 lg:mb-0">
            <h2 className="text-3xl md:text-5xl font-serif text-gold leading-tight">
              Honest, Emotional &amp; <br className="hidden md:block" /> Authentically You
            </h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Based in the rugged landscapes of Colorado and Wyoming, I specialize in capturing the raw, unscripted moments that define your life&apos;s most beautiful chapters. Whether it&apos;s your wedding day, an engagement in the mountains, or a quiet family moment at home, my mission is to tell your story with heart and artistry.
            </p>
            <div className="flex justify-center lg:justify-start space-x-8 md:space-x-12 pt-4">
              <div className="space-y-2">
                <span className="text-gold font-serif text-2xl md:text-3xl">10+</span>
                <p className="text-[10px] uppercase tracking-widest opacity-60">Years Experience</p>
              </div>
              <div className="space-y-2">
                <span className="text-gold font-serif text-2xl md:text-3xl">500+</span>
                <p className="text-[10px] uppercase tracking-widest opacity-60">Stories Told</p>
              </div>
            </div>
            <div className="pt-6">
              <Link href="/about" className="inline-flex items-center space-x-3 text-gold uppercase tracking-[0.2em] font-bold text-xs md:text-sm group">
                <span>Read My Story</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <div className="relative w-full max-w-md mx-auto lg:max-w-none overflow-hidden rounded-sm group">
               {/* iOS 13 aspect ratio fallback */}
               <div className="pb-[125%] w-full" /> 
               <Image
                 src="/images/hero.png"
                 alt="Danja Barber - Photographer"
                 fill
                 unoptimized
                 sizes="(max-width: 768px) 100vw, 50vw"
                 className="absolute inset-0 object-cover grayscale hover:grayscale-0 transition-all duration-700"
               />
               <div className="absolute inset-0 border-[10px] md:border-[15px] border-black/10 m-4 md:m-6" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Portfolio Categories */}
      <section className="py-20 md:py-32 px-6 bg-charcoal/30">
        <div className="max-w-7xl mx-auto space-y-16 md:space-y-20">
          <div className="text-center space-y-4">
            <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold">The Portfolios</span>
            <h2 className="text-3xl md:text-6xl font-serif">Curated Collections</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-10">
            {[
              { id: "weddings", title: "Weddings", img: "/images/hero.png" },
              { id: "couples", title: "Couples", img: "/images/about.png" },
              { id: "family", title: "Family", img: "/images/family.png" },
              { id: "western", title: "Lifestyle", img: "/images/western.png" },
            ].map((cat) => (
              <Link key={cat.id} href={`/gallery/${cat.id}`} className="group relative block overflow-hidden rounded-sm shadow-xl">
                <div className="pb-[75%] md:pb-[56.25%] w-full" />
                <Image src={cat.img} alt={cat.title} fill unoptimized sizes="(max-width: 768px) 100vw, 50vw" className="absolute inset-0 object-cover group-hover:scale-105 transition-all duration-700 opacity-60 group-hover:opacity-100" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-3 left-3 md:bottom-8 md:left-8">
                  <h3 className="text-sm md:text-3xl font-serif text-ivory group-hover:text-gold transition-colors leading-tight">{cat.title}</h3>
                  <span className="text-[7px] md:text-[9px] uppercase tracking-widest text-ivory/60 mt-0.5 block">Explore</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-32 px-6 bg-black relative overflow-hidden">
        <div className="max-w-6xl mx-auto space-y-12 md:space-y-16">
          <div className="text-center space-y-4">
            <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold">Kind Words</span>
            <h2 className="text-3xl md:text-5xl font-serif">What Clients Say</h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-2 gap-4 md:gap-10">
            {featured.map((t) => (
              <div key={t.id} className="bg-charcoal/30 border border-gold/10 p-4 md:p-10 rounded-sm space-y-3 md:space-y-6 hover:border-gold/30 transition-all">
                <div className="flex space-x-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} className="text-gold w-2.5 h-2.5 md:w-4 md:h-4 fill-gold" />)}
                </div>
                <p className="text-ivory/80 italic leading-relaxed text-[10px] md:text-base line-clamp-4">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <p className="text-gold uppercase tracking-[0.2em] font-bold text-[8px] md:text-sm">{t.client_name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-6 bg-gold relative">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-8 md:space-y-10">
          <h2 className="text-3xl md:text-7xl font-serif text-black leading-tight">Ready to Tell <br className="md:hidden" /> Your Story?</h2>
          <p className="text-black/70 max-w-xl text-base md:text-lg px-4 font-medium">
            Now booking for 2026/2027 seasons. Limited dates available per month to ensure every soul gets the focus they deserve.
          </p>
          <Link href="/contact" className="w-full sm:w-auto px-10 md:px-12 py-4 md:py-5 bg-black text-gold font-bold uppercase tracking-[0.2em] hover:scale-105 transition-all duration-300 rounded-sm text-[10px] border border-transparent">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
