"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Camera, Sparkles, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { submitChatbotLead } from "@/app/actions";

type Message = {
  id: string;
  role: "user" | "danja" | "typing";
  text: string;
};

type LeadData = {
  name?: string;
  email?: string;
  phone?: string;
  event_type?: string;
  event_date?: string;
  location?: string;
  preference?: string;
};

export default function DanjaChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  const [lead, setLead] = useState<LeadData>({});
  const [step, setStep] = useState<string>("init");
  const [hasTriggered, setHasTriggered] = useState(false);
  
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  const addDanjaMessage = async (texts: string[], delayMs = 1500) => {
    for (const text of texts) {
      setIsTyping(true);
      await new Promise(r => setTimeout(r, delayMs));
      setIsTyping(false);
      setMessages(prev => [...prev, { id: Date.now().toString() + Math.random(), role: "danja", text }]);
    }
  };

  const runIntro = async () => {
    await addDanjaMessage(["Hey 🤍 I'm Danja. So happy you found your way to my corner of the world."], 800);
    await addDanjaMessage(["I capture your legacy and the unique energy of your story."], 1200);
    await addDanjaMessage(["What are you dreaming of today?"]);
    setStep("options_main");
  };

  useEffect(() => {
    if (hasTriggered) return;
    const timer = setTimeout(() => {
      setIsOpen(true);
      setHasTriggered(true);
      runIntro();
    }, 4500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hasTriggered]);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, isOpen, step]);

  const handleUserSelect = async (option: string) => {
    setMessages(prev => [...prev, { id: Date.now().toString(), role: "user", text: option }]);
    setStep("processing");

    switch (step) {
      case "options_main":
        if (option === "🌸 Plan a Session") {
          await addDanjaMessage(["That makes me so happy ✨ Are we looking at a Wedding, a Portrait session, or something else entirely?"]);
          setStep("book_event_type");
        } else if (option === "💰 Pricing & Guide") {
          await addDanjaMessage([
            "I build custom collections to fit your specific needs 🤍",
            "What type of session are you thinking of?"
          ]);
          setStep("guide_type");
        } else if (option === "❓ Why Choose Me?") {
          await addDanjaMessage([
             "I create an experience where you feel safe to be your raw, authentic self.",
             "My clients often say they forget I'm even holding a camera ✨",
             "Want to see my latest work or chat about a specific idea?"
          ]);
          setStep("why_resp");
        } else {
           await addDanjaMessage(["No pressure 🤍 Take your time. I'm here if you have any questions."]);
           setStep("done");
        }
        break;

      case "guide_type":
        setLead(prev => ({ ...prev, event_type: option }));
        await addDanjaMessage([
          "Perfect. I have a detailed pricing guide for that ✨.",
          "Can I get your name so I can send it to you?"
        ]);
        setStep("book_name");
        break;

      case "book_event_type":
        setLead(prev => ({ ...prev, event_type: option }));
        await addDanjaMessage(["Beautiful. Do you already have a magical date in mind?"]);
        setStep("book_date_choice");
        break;

      case "book_date_choice":
        if (option === "Yes, I have a date") {
           await addDanjaMessage(["Wonderful! What is the date?"]);
           setStep("book_date_input");
        } else {
           await addDanjaMessage(["Roughly when are you thinking? (e.g. Next Spring, Fall 2026)"]);
           setStep("book_date_input");
        }
        break;

      case "why_resp":
        if (option === "Let's Chat Idea!") {
          await addDanjaMessage(["I love a creative spark! Individual portraits, a secret proposal, or a family adventure?"]);
          setStep("book_event_type");
        } else {
          await addDanjaMessage(["Of course 🤍 Enjoy exploring."]);
          setStep("done");
        }
        break;

      case "book_preference":
        setLead(prev => ({ ...prev, preference: option }));
        await addDanjaMessage([
          "I love that 🤍 That's exactly my specialty.",
          "Can I get your name?"
        ]);
        setStep("book_name");
        break;
    }
  };

  const handleInputSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;
    
    const text = input.trim();
    setMessages(prev => [...prev, { id: Date.now().toString(), role: "user", text }]);
    setInput("");

    const currentStep = step;
    setStep("processing");

    if (currentStep === "book_date_input") {
      setLead(prev => ({ ...prev, event_date: text }));
      await addDanjaMessage(["Got it. And where are you dreaming for the location?"]);
      setStep("book_location");
    } else if (currentStep === "book_location") {
      setLead(prev => ({ ...prev, location: text }));
      await addDanjaMessage(["Sounds like a dream 🕊️ What's the most important thing for you regarding this session?"]);
      setStep("book_preference_input");
    } else if (currentStep === "book_preference_input") {
      setLead(prev => ({ ...prev, preference: text }));
      await addDanjaMessage(["Can I get your name so I know who I'm chatting with?"]);
      setStep("book_name");
    } else if (currentStep === "book_name") {
      setLead(prev => ({ ...prev, name: text }));
      await addDanjaMessage(["Nice to meet you, " + text + "! ✨ And what's the best email to send details to?"]);
      setStep("book_email");
    } else if (currentStep === "book_email") {
      setLead(prev => ({ ...prev, email: text }));
      await addDanjaMessage(["Perfect. And just in case we need to coordinate, what's your number? (Or just type 'skip')"]);
      setStep("book_phone");
    } else if (currentStep === "book_phone") {
      const finalLead = { ...lead, phone: text };
      if (text.toLowerCase() !== "skip") setLead(finalLead);
      submitChatbotLead(finalLead);
      await addDanjaMessage([
        "Thank you so much! I've received your inquiry ✨",
        "I'll get back to you within 24 hours. 🤍"
      ]);
      setStep("done");
    } else {
      await addDanjaMessage(["I've noted that down! I'll be in touch. 🤍"]);
      setStep("done");
    }
  };

  const renderOptions = () => {
    let options: string[] = [];
    if (step === "options_main") {
      options = ["🌸 Plan a Session", "💰 Pricing & Guide", "❓ Why Choose Me?", "🕊️ Just Browsing"];
    } else if (step === "guide_type") {
      options = ["Wedding", "Lifestyle / Brand", "Family", "Couples"];
    } else if (step === "book_event_type") {
      options = ["Wedding Celebration", "Western Lifestyle", "Family Session", "Couple / Engagement"];
    } else if (step === "book_date_choice") {
      options = ["Yes, I have a date", "Not fixed yet"];
    } else if (step === "why_resp") {
      options = ["Let's Chat Idea!", "View Portfolio"];
    } else if (step === "done") {
      options = ["Start Over", "Close Chat"];
    }

    if (options.length === 0) return null;

    return (
      <div className="flex flex-wrap pt-1 -m-0.75">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => opt === "Close Chat" ? setIsOpen(false) : opt === "Start Over" ? runIntro() : handleUserSelect(opt)}
            disabled={isTyping}
            className="m-0.75 px-3 py-2 bg-[#00000099] border border-[#D4AF374D] rounded-full text-[9px] uppercase font-black tracking-widest text-white hover:bg-gold hover:text-black transition-all disabled:opacity-50"
          >
            {opt}
          </button>
        ))}
      </div>
    );
  };

  const showInput = ["book_date_input", "book_location", "book_preference_input", "book_name", "book_email", "book_phone", "done"].includes(step);

  return (
    <div className="fixed bottom-4 right-4 z-[100] font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-16 right-0 w-[320px] bg-[#080808] rounded-3xl overflow-hidden flex flex-col shadow-2xl border border-white/5"
          >
             {/* Simple Header */}
             <div className="bg-zinc-900/60 glass-blur px-5 py-4 flex justify-between items-center border-b border-white/5">
                <div className="flex items-center space-x-3">
                   <div className="w-9 h-9 rounded-xl bg-gold/10 flex items-center justify-center border border-gold/20">
                      <Camera size={20} className="text-gold" />
                   </div>
                   <div>
                      <h3 className="font-serif font-black text-white text-sm italic">Danja Bot 🕊️</h3>
                      <p className="text-[8px] uppercase font-black text-green-500 tracking-widest mt-0.5">Online</p>
                   </div>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-zinc-600 hover:text-white transition-colors">
                   <X size={18} />
                </button>
             </div>

             {/* Message Flow */}
             <div className="h-[360px] overflow-y-auto p-5 space-y-4 bg-black/10">
                {messages.map((m) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={m.id} 
                    className={cn("flex", m.role === 'user' ? "justify-end" : "justify-start")}
                  >
                    <div className={cn(
                      "max-w-[90%] px-4 py-3 rounded-2xl text-[12px] leading-[1.5]",
                      m.role === 'user' 
                        ? "bg-gold text-black rounded-tr-none font-bold italic" 
                        : "bg-zinc-900/80 text-zinc-300 rounded-tl-none border border-white/5"
                    )}>
                       {m.text}
                    </div>
                  </motion.div>
                ))}
                
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-zinc-900/50 rounded-2xl px-4 py-3 flex space-x-1">
                      <span className="w-1.5 h-1.5 bg-gold/40 rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-gold/40 rounded-full animate-bounce" style={{ WebkitAnimationDelay: '150ms', animationDelay: '150ms' }} />
                    </div>
                  </div>
                )}
                <div ref={endOfMessagesRef} />
                {!isTyping && renderOptions()}
             </div>

             {/* Minimal Input */}
             {showInput && (
                <form onSubmit={handleInputSubmit} className="p-4 bg-zinc-950/50 border-t border-white/5 flex items-center space-x-2">
                   <input
                     type="text"
                     value={input}
                     onChange={(e) => setInput(e.target.value)}
                     placeholder="Message..."
                     disabled={isTyping}
                     className="flex-grow bg-zinc-900/50 border border-white/5 rounded-full px-4 py-2 text-xs text-white outline-none focus:border-gold/30 transition-all"
                     autoFocus
                   />
                   <button
                     type="submit"
                     disabled={isTyping || !input.trim()}
                     className="w-10 h-10 bg-gold text-black rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg disabled:opacity-30"
                   >
                     <Send size={14} className="ml-0.5" />
                   </button>
                </form>
             )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Smaller Professional Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
           setIsOpen(!isOpen);
           if (!hasTriggered) {
              setHasTriggered(true);
              void runIntro();
           }
        }}
        className={cn(
          "w-14 h-14 rounded-full shadow-2xl flex items-center justify-center relative transition-all duration-300",
          isOpen ? "bg-zinc-900 text-gold border border-gold/20" : "bg-gold text-black"
        )}
      >
         {!isOpen && <Sparkles className="absolute top-3 right-3 text-white/50 animate-pulse" size={10} />}
         {isOpen ? <X size={20} /> : <MessageCircle size={24} />}
      </motion.button>
    </div>
  );
}
