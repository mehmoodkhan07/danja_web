import Link from "next/link";
import { Check, Camera, Heart, Users } from "lucide-react";
import { getServices } from "@/app/actions";

export default async function ServicesPage() {
  const { data: services } = await getServices();
  
  // Use fallback if no DB data
  const defaultPackages = [
    { name: "Wedding Collection", price: "4200", description: "For the souls who want every emotional glance and golden second captured.", features: "8 Hours of Coverage, Two Photographers, Online Gallery, Engagement Session Included, Wooden Keepsake Box, Unlimited Consultations" },
    { name: "Portrait Session", price: "550", description: "Perfect for couples, engagements, or solo souls looking for artistic storytelling.", features: "90 Minutes Session, 2 Locations, Digital High-Res Files, Styling Consultation, Online Gallery, 48-hour Sneak Peek" },
    { name: "Western Lifestyle", price: "850", description: "Capturing the rugged, authentic life of the American West.", features: "Half Day Coverage, Action & Portfolio Shots, Brand Storytelling, Full Commercial Rights, On-set Image Review, Travel within CO/WY" }
  ];

  const renderPackages = (services && services.length > 0) ? services : defaultPackages;

  const getIcon = (index: number) => {
    switch (index % 3) {
      case 0: return <Heart className="w-6 h-6 md:w-8 md:h-8 text-gold" />;
      case 1: return <Users className="w-6 h-6 md:w-8 md:h-8 text-gold" />;
      default: return <Camera className="w-6 h-6 md:w-8 md:h-8 text-gold" />;
    }
  };

  return (
    <div className="pt-24 md:pt-32 pb-20 px-4 md:px-6 max-w-7xl mx-auto space-y-16 md:space-y-24 overflow-hidden">
      <div className="text-center space-y-4 md:space-y-6 max-w-3xl mx-auto">
        <span className="text-gold uppercase tracking-[0.4em] font-bold text-[10px] md:text-xs">Invest in Memories</span>
        <h1 className="text-4xl md:text-7xl font-serif">The Collections</h1>
        <p className="text-muted-foreground text-base md:text-lg italic uppercase tracking-widest px-2">
          &quot;Art is a collaboration between the soul and the lens.&quot;
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-10">
        {renderPackages.map((pkg, i) => (
          <div key={pkg.name} className="bg-charcoal/30 p-4 md:p-10 rounded-sm border border-gold/10 flex flex-col space-y-4 md:space-y-8 transition-all hover:border-gold/30 hover:shadow-2xl">
            <div className="space-y-2 md:space-y-4">
              <div className="scale-75 md:scale-100 origin-left">{getIcon(i)}</div>
              <h3 className="text-sm md:text-3xl font-serif text-ivory leading-tight line-clamp-1">{pkg.name}</h3>
              <div className="flex items-baseline space-x-1.5 md:space-x-2">
                <span className="text-gold text-lg md:text-4xl font-serif">${pkg.price}</span>
                <span className="text-muted-foreground text-[7px] md:text-[10px] uppercase tracking-widest font-black">Base</span>
              </div>
            </div>

            <ul className="flex-grow space-y-2 md:space-y-4 border-t border-gold/5 pt-4 md:pt-8">
              {(typeof pkg.features === 'string' ? pkg.features.split(',') : pkg.features || []).slice(0, 4).map((feat: string, idx: number) => (
                <li key={idx} className="flex items-start space-x-2 text-[9px] md:text-sm">
                  <Check className="w-3 h-3 text-gold shrink-0 mt-0.5" />
                  <span className="text-ivory/80 leading-snug line-clamp-2 md:line-clamp-none">{feat.trim()}</span>
                </li>
              ))}
            </ul>

            <Link href="/contact" className="w-full py-3 md:py-4 bg-gold text-black text-center font-bold uppercase tracking-widest rounded-sm hover:bg-gold/80 transition-all text-[8px] md:text-xs">
              Reserve
            </Link>
          </div>
        ))}
      </div>

      {/* Alternative Services Banner */}
      <div className="bg-charcoal/20 p-8 md:p-16 rounded-sm border border-gold/5 flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-12 mt-12 md:mt-20 text-center lg:text-left">
        <div className="space-y-4 max-w-2xl mx-auto lg:mx-0">
          <h3 className="text-2xl md:text-4xl font-serif text-gold">Custom Visions &amp; Mentorship</h3>
          <p className="text-sm md:text-lg text-muted-foreground leading-relaxed">
            I also offer private mentorship and custom brand storytelling for those ready to find their authentic creative voice.
          </p>
        </div>
        <Link href="/contact" className="w-full lg:w-auto px-10 py-5 border border-gold text-gold font-bold uppercase tracking-widest hover:bg-gold hover:text-black transition-all text-xs">
          Learn More
        </Link>
      </div>
    </div>
  );
}
