"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = ["All", "Weddings", "Couples", "Family", "Western Lifestyle"];

type GalleryItem = { id: string; title: string; category: string; url: string };

const galleryData: GalleryItem[] = [
  { id: "1", title: "Mountain Vows", category: "Weddings", url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80" },
  { id: "2", title: "Golden Hour Embrace", category: "Couples", url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80" },
  { id: "3", title: "Wild West Soul", category: "Western Lifestyle", url: "https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&q=80" },
  { id: "4", title: "Generations", category: "Family", url: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&q=80" },
  { id: "5", title: "Winter Solitude", category: "Weddings", url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80" },
  { id: "6", title: "Forest Adventure", category: "Couples", url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80" },
];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(galleryData);
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  useEffect(() => {
    let isMounted = true;
    import("@/app/actions").then(({ getGalleryItems }) => {
      getGalleryItems().then((res) => {
        if (isMounted && res.success && res.data && res.data.length > 0) {
          const formatted: GalleryItem[] = res.data.map((item: { id: string; title: string; category: string; image_url: string }) => ({
            id: String(item.id),
            title: item.title,
            category: item.category,
            url: item.image_url
          }));
          setGalleryItems(formatted);
        }
      });
    });
    return () => { isMounted = false; };
  }, []);

  const filteredItems = galleryItems.filter(
    (item) => filter === "All" || item.category === filter
  );

  return (
    <div className="pt-24 md:pt-32 pb-20 px-4 md:px-6 max-w-7xl mx-auto space-y-12 md:space-y-16 overflow-hidden">
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-7xl font-serif">The Portfolios</h1>
        <p className="text-muted-foreground uppercase tracking-[0.3em] text-[10px] md:text-sm italic">&quot;Capturing the golden essence of every soul&quot;</p>
      </div>

      {/* Filter Tabs - Mobile Scrollable */}
      <div className="flex flex-nowrap md:flex-wrap justify-start md:justify-center overflow-x-auto no-scrollbar pb-4 md:pb-0 px-2 space-x-4 md:space-x-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={cn(
              "whitespace-nowrap px-4 md:px-6 py-2 text-[10px] md:text-xs uppercase tracking-[0.2em] transition-all border-b-2 shrink-0",
              filter === cat ? "border-gold text-gold" : "border-transparent text-muted-foreground hover:text-ivory"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <motion.div 
        layout
        className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="relative group cursor-pointer overflow-hidden rounded-sm bg-charcoal/20 shadow-lg"
              onClick={() => setSelectedImage(item)}
            >
              <div className="pb-[133.33%] w-full" />
              <Image
                src={item.url}
                alt={item.title}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="absolute inset-0 object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 p-3 md:p-8 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-[7px] md:text-[9px] text-gold uppercase tracking-widest mb-0.5">{item.category}</p>
                <h3 className="text-xs md:text-2xl font-serif text-ivory line-clamp-1">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/98 flex flex-col items-center justify-center p-4 md:p-10"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 md:top-10 md:right-10 text-ivory hover:text-gold transition-colors z-50"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            <div className="relative w-full h-full max-w-5xl max-h-[70vh] md:max-h-[85vh]">
              <Image
                src={selectedImage.url}
                alt={selectedImage.title}
                fill
                unoptimized
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <div className="mt-8 text-center space-y-2">
               <span className="text-[10px] uppercase tracking-[0.4em] text-gold font-bold">{selectedImage.category}</span>
               <h3 className="text-2xl md:text-4xl font-serif text-ivory italic">{selectedImage.title}</h3>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
