"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden flex flex-col items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.png"
          alt="Cinematic Landscape Photography"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-105"
          style={{ WebkitTransform: "translate3d(0,0,0)", transform: "translate3d(0,0,0)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black" style={{ WebkitTransform: "translate3d(0,0,0)" }} />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-32 pb-40 flex flex-col items-center justify-center text-center min-h-screen">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="space-y-6 max-w-4xl"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-block"
          >
            <span className="text-gold uppercase tracking-[0.4em] text-[10px] font-bold border-b border-gold/30 pb-2 mb-4 inline-block">
              Lifestyle &amp; Storytelling Photographer
            </span>
          </motion.div>
          
          <h1 className="text-4xl md:text-7xl font-serif text-ivory leading-tight uppercase tracking-wider" style={{ fontSize: "2.5rem" }}>
            Capturing Moments That <br />
            <span className="text-gold italic lowercase font-light" style={{ fontSize: "inherit" }}>Last a Lifetime</span>
          </h1>
          
          <div className="text-gold/40 text-[9px] uppercase tracking-[0.5em] font-bold">
            Ephesians 2:10
          </div>
 
          <p className="text-sm md:text-lg text-ivory/70 max-w-xl mx-auto font-light tracking-widest italic leading-relaxed">
            &quot;Telling the stories of gold souls in the heart of Northern CO &amp; Wyoming.&quot;
          </p>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 pt-10"
          >
            <Link
              href="/gallery"
              className="w-full sm:w-auto px-10 py-5 bg-gold text-black font-bold uppercase tracking-widest hover:bg-gold/80 hover:scale-105 transition-all duration-300 rounded-sm text-[10px]"
            >
              View Gallery
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-10 py-5 bg-transparent border border-ivory/30 text-ivory font-bold uppercase tracking-widest hover:bg-ivory hover:text-black transition-all duration-300 rounded-sm text-[10px]"
            >
              Check Availability
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 z-20 opacity-30"
      >
        <span className="text-[8px] uppercase tracking-[0.3em] text-gold font-bold">Explore</span>
        <div className="w-[1px] h-10 bg-gradient-to-b from-gold to-transparent" />
      </motion.div>
    </section>
  );
}
