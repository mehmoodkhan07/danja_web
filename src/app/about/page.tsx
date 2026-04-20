import Image from "next/image";
import Link from "next/link";
import { Landmark, MapPin, Camera } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pt-24 md:pt-32 pb-20 px-4 md:px-0 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-20 md:space-y-32">
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="relative rounded-sm overflow-hidden group shadow-2xl max-w-md mx-auto lg:max-w-none w-full">
            {/* iOS 13 aspect ratio fallback */}
            <div className="pb-[125%] w-full" />
            <Image
              src="/images/about.png"
              alt="The Photographer"
              fill
              unoptimized
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="absolute inset-0 object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
            <div className="absolute inset-0 border-[1px] border-gold/20 m-4" />
          </div>

          <div className="space-y-6 md:space-y-8 text-center lg:text-left">
            <div className="space-y-2">
              <span className="text-gold uppercase tracking-[0.4em] font-bold text-[10px] md:text-xs">The Heart Behind the Lens</span>
              <h1 className="text-4xl md:text-7xl font-serif leading-tight">Danja Barber</h1>
            </div>
            
            <div className="space-y-6 text-muted-foreground text-base md:text-lg leading-relaxed italic max-w-2xl mx-auto lg:mx-0">
              <p className="text-ivory/80 text-xl md:text-2xl font-serif">
                &quot;I believe every soul has a golden story. My job is simply to find the light that tells it best.&quot;
              </p>
              <p className="not-italic text-sm md:text-base">
                Growing up under the vast skies of the American West, I fell in love with the way the sun kisses the mountains at dusk. That pursuit of &apos;the golden second&apos; lead me to a camera, and I haven&apos;t put it down since.
              </p>
              <p className="not-italic text-sm md:text-base">
                I don&apos;t just take pictures. I document feelings. I capture the way your partner looks at you when you aren&apos;t watching, the soft hands of a newborn, and the rugged, unyielding spirit of the mountain life.
              </p>
            </div>

            <div className="flex flex-col items-center lg:items-start space-y-4 pt-4">
              <div className="flex items-center space-x-4">
                <MapPin className="text-gold w-4 h-4 md:w-5 md:h-5" />
                <span className="text-[10px] md:text-sm uppercase tracking-widest font-bold">Northern CO &amp; Wyoming</span>
              </div>
              <div className="flex items-center space-x-4">
                <Camera className="text-gold w-4 h-4 md:w-5 md:h-5" />
                <span className="text-[10px] md:text-sm uppercase tracking-widest font-bold">10+ Years Experience</span>
              </div>
            </div>
          </div>
        </div>

        {/* Mission Statement */}
        <div className="text-center py-16 md:py-24 border-y border-gold/10 space-y-6 md:space-y-8">
          <h2 className="text-2xl md:text-5xl font-serif italic max-w-4xl mx-auto leading-relaxed px-2">
            &quot;My mission is to create art that outlives its subjects. To capture the gold souls of this world in their most honest moments.&quot;
          </h2>
          <div className="flex justify-center items-center space-x-4">
             <div className="w-12 h-[1px] bg-gold/30" />
             <Landmark className="text-gold w-6 h-6 shrink-0" />
             <div className="w-12 h-[1px] bg-gold/30" />
          </div>
        </div>

        {/* Fun Facts */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-12 text-center">
          {[
            { title: "Coffee Enthusiast", desc: "Usually found with a dark roast in hand and a mountain trail in mind." },
            { title: "Storyteller", desc: "I read as much as I photograph. Every image is a new chapter." },
            { title: "Wanderer", desc: "No mountain is too high for the perfect shot." }
          ].map((fact) => (
            <div key={fact.title} className="space-y-2 md:space-y-4 p-4 md:p-10 bg-charcoal/30 rounded-sm border border-gold/5 shadow-lg">
              <h4 className="text-sm md:text-xl font-serif text-gold tracking-wide leading-tight">{fact.title}</h4>
              <p className="text-muted-foreground text-[10px] md:text-sm leading-relaxed line-clamp-3">{fact.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center space-y-8 py-10">
          <h3 className="text-2xl md:text-4xl font-serif text-center">Let&apos;s Create Magic Together</h3>
          <Link 
            href="/contact" 
            className="w-full sm:w-auto text-center px-10 md:px-12 py-5 bg-gold text-black font-bold uppercase tracking-widest hover:scale-105 transition-all text-[10px]"
          >
            Work With Me
          </Link>
        </div>
      </div>
    </div>
  );
}
