"use client";

import { motion } from "framer-motion";
import { PhoneIcon as WhatsApp } from "lucide-react";

export default function WhatsAppButton() {
  const phoneNumber = "19702182590"; // Updated with client real number
  const message = "Hi! I'm interested in booking a photography session.";

  return (
    <motion.a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 left-6 z-[100] w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl overflow-hidden group"
    >
      <div className="absolute inset-0 bg-[#FFFFFF33] scale-0 group-hover:scale-150 transition-transform duration-500 rounded-full" />
      <WhatsApp size={32} />
      
      {/* Tooltip */}
      <div className="absolute left-20 bg-[#000000CC] backdrop-blur-md text-white text-[10px] uppercase tracking-widest px-4 py-2 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-[#FFFFFF1A]">
        Chat on WhatsApp
      </div>
    </motion.a>
  );
}
