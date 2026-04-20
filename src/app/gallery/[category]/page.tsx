"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import { useState, useEffect } from "react";
import { getGalleryItems } from "@/app/actions";

type GalleryItemType = { id: number | string, title: string, url: string };

const categoryData: Record<string, GalleryItemType[]> = {
  weddings: [
    { id: 101, title: "Mountain Vows", url: "/images/hero.png" },
    { id: 102, title: "Lakeside Ceremony", url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80" },
  ],
  couples: [
    { id: 201, title: "Golden Hour", url: "/images/about.png" },
    { id: 202, title: "Desert Love", url: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80" },
  ],
  family: [
    { id: 301, title: "The Millers", url: "/images/family.png" },
    { id: 302, title: "Forest Walk", url: "https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&q=80" },
  ],
  western: [
    { id: 401, title: "Ranch Life", url: "/images/western.png" },
    { id: 402, title: "Dusty Trails", url: "https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&q=80" },
  ]
};

const categoryTitles: Record<string, string> = {
  weddings: "Weddings & Elopements",
  couples: "Couples & Engagements",
  family: "Family Portraits",
  western: "Western Lifestyle"
};

export default function CategoryPage() {
  const params = useParams();
  const category = params.category as string;
  const [items, setItems] = useState<GalleryItemType[]>(categoryData[category] || []);
  const title = categoryTitles[category] || category;
  const [selectedImage, setSelectedImage] = useState<GalleryItemType | null>(null);

  useEffect(() => {
    let isMounted = true;
    getGalleryItems().then((res) => {
      if (isMounted && res.success && res.data && res.data.length > 0) {
        const filtered = res.data
          .filter((item: { category: string }) => item.category.toLowerCase().includes(category.toLowerCase()) || title.toLowerCase().includes(item.category.toLowerCase()))
          .map((item: { id: string | number, title: string, image_url: string }) => ({
             id: item.id,
             title: item.title,
             url: item.image_url
          }));
        
        if (filtered.length > 0) {
           setItems(filtered);
        }
      }
    });
    return () => { isMounted = false; };
  }, [category, title]);

  return (
    <div className="pt-32 pb-20 px-4 md:px-6 max-w-7xl mx-auto space-y-16">
      <Link 
        href="/gallery" 
        className="inline-flex items-center space-x-2 text-gold uppercase tracking-widest text-xs hover:translate-x-[-4px] transition-transform"
      >
        <ArrowLeft size={16} />
        <span>Back to Gallery</span>
      </Link>

      <div className="text-center space-y-4">
        <h1 className="text-5xl md:text-7xl font-serif capitalize">{title}</h1>
        <p className="text-muted-foreground uppercase tracking-[0.3em] text-[10px] md:text-sm italic font-medium">&quot;Stories of gold souls in {title}&quot;</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
        {items.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative block overflow-hidden rounded-sm group cursor-pointer shadow-lg"
            onClick={() => setSelectedImage(item)}
          >
            {/* iOS 13 aspect ratio fallback */}
            <div className="pb-[133.33%] w-full" />
            <Image
              src={item.url}
              alt={item.title}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="absolute inset-0 object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 md:p-8">
              <h3 className="text-sm md:text-2xl font-serif text-ivory line-clamp-1">{item.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-6"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-10 right-10 text-ivory hover:text-gold transition-colors z-[110]"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            <div className="relative w-full h-full max-w-5xl max-h-[80vh]">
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
                <h3 className="text-2xl md:text-3xl font-serif text-gold italic">{selectedImage.title}</h3>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
