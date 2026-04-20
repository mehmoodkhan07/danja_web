import { Coffee, Camera, Sparkles, Send } from "lucide-react";

const steps = [
  {
    icon: <Coffee className="w-10 h-10 md:w-12 md:h-12 text-gold" />,
    title: "The Consultation",
    desc: "We start with a coffee (or a digital one). We talk about your vision, your story, and what makes your heart beat. I help with styling, locations, and wardrobe to ensure everything is perfect."
  },
  {
    icon: <Camera className="w-10 h-10 md:w-12 md:h-12 text-gold" />,
    title: "The Shoot",
    desc: "This is where the magic happens. I don't follow a script. I follow the light and the laughter. I promise it won't feel like a photoshoot; it'll feel like an adventure."
  },
  {
    icon: <Sparkles className="w-10 h-10 md:w-12 md:h-12 text-gold" />,
    title: "The Artistry",
    desc: "I carefully curate and edit each image to enhance its emotional weight. I focus on warm, cinematic tones that feel timeless and artistic."
  },
  {
    icon: <Send className="w-10 h-10 md:w-12 md:h-12 text-gold" />,
    title: "The Delivery",
    desc: "Your stories are delivered in a beautiful high-resolution online gallery within 4-6 weeks. You also get a few sneak peeks within 48 hours to share your joy instantly."
  }
];

export default function ProcessPage() {
  return (
    <div className="pt-24 md:pt-32 pb-20 px-4 md:px-0 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6 space-y-16 md:space-y-24">
        {/* Header */}
        <div className="text-center space-y-4 md:space-y-6 max-w-3xl mx-auto">
          <span className="text-gold uppercase tracking-[0.4em] font-bold text-[10px] md:text-xs">The Experience</span>
          <h1 className="text-4xl md:text-7xl font-serif">How We Tell Your Story</h1>
          <p className="text-muted-foreground text-base md:text-lg italic tracking-widest leading-relaxed px-4">
            &quot;Seamless, stress-free, and centered around you.&quot;
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-2 lg:grid-cols-1 gap-6 md:gap-20 relative">
          {/* Vertical Line for Desktop */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gold/10 hidden lg:block" />

          {steps.map((step, i) => (
            <div key={i} className={`flex flex-col lg:flex-row items-center space-y-6 lg:space-y-0 lg:space-x-12 ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="flex-1 space-y-3 md:space-y-6 text-center lg:text-left">
                <div className={`flex justify-center ${i % 2 !== 0 ? 'lg:justify-end' : 'lg:justify-start'}`}>
                  {step.icon}
                </div>
                <h3 className="text-lg md:text-3xl font-serif text-ivory tracking-wide leading-tight">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed italic text-[10px] md:text-lg line-clamp-4">{step.desc}</p>
              </div>
              
              <div className="relative z-10 w-8 h-8 md:w-12 md:h-12 rounded-full bg-black border border-gold flex items-center justify-center text-gold font-serif text-sm md:text-xl font-bold shrink-0">
                {i + 1}
              </div>

              <div className="flex-1 hidden lg:block" />
            </div>
          ))}
        </div>

        {/* Delivery Timeline */}
        <div className="bg-charcoal/30 border border-gold/10 p-6 md:p-12 rounded-sm text-center space-y-6 md:space-y-8 shadow-xl">
          <h3 className="text-xl md:text-4xl font-serif text-gold">Delivery Roadmap</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            <div className="space-y-0.5">
              <p className="text-ivory font-bold text-sm md:text-2xl font-serif">48 Hours</p>
              <p className="text-gold/60 text-[7px] md:text-[10px] uppercase font-black tracking-widest">Sneaks</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-ivory font-bold text-sm md:text-2xl font-serif">4 Weeks</p>
              <p className="text-gold/60 text-[7px] md:text-[10px] uppercase font-black tracking-widest">Portraits</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-ivory font-bold text-sm md:text-2xl font-serif">8 Weeks</p>
              <p className="text-gold/60 text-[7px] md:text-[10px] uppercase font-black tracking-widest">Weddings</p>
            </div>
            <div className="space-y-0.5">
              <p className="text-ivory font-bold text-sm md:text-2xl font-serif">Lifetime</p>
              <p className="text-gold/60 text-[7px] md:text-[10px] uppercase font-black tracking-widest">Archived</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
