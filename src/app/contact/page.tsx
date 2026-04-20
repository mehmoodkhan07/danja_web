"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Mail, Phone, Send, Loader2, MapPin } from "lucide-react";

import { submitBooking } from "@/app/actions";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await submitBooking({
        name: data.name as string,
        email: data.email as string,
        phone: data.phone as string,
        event_type: data.event_type as string,
        date: data.date as string,
        location: data.location as string,
        message: data.message as string,
      });

      if (!res.success) {
        alert("Failed to submit. Please try again.");
      } else {
        router.push("/thank-you");
      }
    } catch (error) {
       console.error(error);
       alert("An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 md:pt-32 pb-20 px-4 md:px-0">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20">
          {/* Info Side */}
          <div className="space-y-10 md:space-y-12 text-center lg:text-left">
            <div className="space-y-6">
              <span className="text-gold uppercase tracking-[0.4em] font-bold text-[10px] md:text-xs">Let&apos;s Connect</span>
              <h1 className="text-4xl md:text-7xl font-serif leading-tight">Tell Me Your Story</h1>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed italic max-w-2xl mx-auto lg:mx-0">
                &quot;I can&apos;t wait to hear about the magic you&apos;re planning. Fill out the form below and I&apos;ll get back to you within 24-48 hours.&quot;
              </p>
            </div>

            <div className="space-y-8 max-w-md mx-auto lg:mx-0">
              <div className="flex items-center space-x-6 text-left">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-[#D4AF3733] flex items-center justify-center text-gold shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Email</p>
                  <p className="text-ivory font-bold text-sm md:text-base break-all">danjabarberphotography@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-6 text-left">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-[#D4AF3733] flex items-center justify-center text-gold shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Phone</p>
                  <p className="text-ivory font-bold text-sm md:text-base">+1 (970) 218-2590</p>
                </div>
              </div>
              <div className="flex items-center space-x-6 text-left">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border border-[#D4AF3733] flex items-center justify-center text-gold shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Location</p>
                  <p className="text-ivory font-bold text-sm md:text-base">Northern CO &amp; Wyoming</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-charcoal/30 p-6 md:p-10 rounded-sm border border-gold/10 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-widest text-gold font-black">Full Name</label>
                  <input
                    required
                    name="name"
                    type="text"
                    placeholder="Your Name"
                    className="w-full bg-black/50 border border-gold/10 rounded-sm px-4 py-4 text-ivory text-sm outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-widest text-gold font-black">Email Address</label>
                  <input
                    required
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    className="w-full bg-black/50 border border-gold/10 rounded-sm px-4 py-4 text-ivory text-sm outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-widest text-gold font-black">Phone Number</label>
                  <input
                    name="phone"
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full bg-black/50 border border-gold/10 rounded-sm px-4 py-4 text-ivory text-sm outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-widest text-gold font-black">Collection Category</label>
                  <select
                    name="event_type"
                    className="w-full bg-black/50 border border-gold/10 rounded-sm px-4 py-4 text-ivory text-sm outline-none focus:border-gold transition-colors appearance-none"
                  >
                    <option>Wedding</option>
                    <option>Engagement</option>
                    <option>Family Session</option>
                    <option>Western Lifestyle</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-widest text-gold font-black">Target Date</label>
                  <input
                    name="date"
                    type="date"
                    className="w-full bg-black/50 border border-gold/10 rounded-sm px-4 py-4 text-ivory text-sm outline-none focus:border-gold transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-widest text-gold font-black">Event Location</label>
                  <input
                    name="location"
                    type="text"
                    placeholder="Event Location"
                    className="w-full bg-black/50 border border-gold/10 rounded-sm px-4 py-4 text-ivory text-sm outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[9px] uppercase tracking-widest text-gold font-black">Connection Message</label>
                <textarea
                  required
                  name="message"
                  rows={4}
                  placeholder="Tell me all the details about your vision..."
                  className="w-full bg-black/50 border border-gold/10 rounded-sm px-4 py-4 text-ivory text-sm outline-none focus:border-gold transition-colors resize-none"
                ></textarea>
              </div>

              <button
                disabled={loading}
                type="submit"
                className="w-full py-5 bg-gold text-black font-bold uppercase tracking-[0.2em] rounded-sm hover:bg-gold/80 transition-all flex items-center justify-center space-x-3 text-xs"
              >
                {loading ? (
                  <Loader2 className="animate-spin" size={18} />
                ) : (
                  <>
                    <span>Submit Inquiry</span>
                    <Send size={16} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
