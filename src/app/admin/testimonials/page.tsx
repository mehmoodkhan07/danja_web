"use client";

import { useEffect, useState } from "react";
import { getTestimonials, addTestimonial, deleteTestimonial, updateTestimonial } from "@/app/actions";
import { Trash2, Plus, X, Star, Quote, Edit2, CheckCircle2, User, MapPin, Tag } from "lucide-react";

type Testimonial = {
  id: string;
  client_name: string;
  quote: string;
  session_type?: string;
  location?: string;
  is_featured?: boolean;
  created_at?: string;
};

export default function TestimonialsAdminPage() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ client_name: "", quote: "", session_type: "", location: "", is_featured: false });

  async function fetchData() {
    setLoading(true);
    const res = await getTestimonials();
    if (res.success && res.data) setItems(res.data as Testimonial[]);
    setLoading(false);
  }

  useEffect(() => { void fetchData(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure? This public credit will be removed.")) return;
    setLoading(true);
    await deleteTestimonial(id);
    await fetchData();
  };

  const handleEdit = (item: Testimonial) => {
    setEditId(item.id);
    setForm({
      client_name: item.client_name || "",
      quote: item.quote || "",
      session_type: item.session_type || "",
      location: item.location || "",
      is_featured: !!item.is_featured
    });
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const res = editId 
      ? await updateTestimonial(editId, form) 
      : await addTestimonial(form);

    if (res.success) {
      setShowForm(false);
      setEditId(null);
      setForm({ client_name: "", quote: "", session_type: "", location: "", is_featured: false });
      await fetchData();
    } else {
      alert("Testimonial sync failed: " + res.error);
      setLoading(false);
    }
  };

  if (loading && items.length === 0) return <div className="text-gold py-20 text-center font-black uppercase text-xs tracking-[0.5em] animate-pulse">Reading Reviews...</div>;

  return (
    <div className="space-y-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-serif text-white tracking-widest uppercase italic">Client Praises</h1>
          <p className="text-[10px] text-zinc-500 uppercase font-black tracking-[0.4em] mt-2">Manage Kind Words & Featured Reviews</p>
        </div>
        <button 
          onClick={() => { setEditId(null); setForm({ client_name: "", quote: "", session_type: "", location: "", is_featured: false }); setShowForm(true); }}
          className="bg-gold text-black px-10 py-5 rounded-2xl flex items-center justify-center space-x-2 font-black uppercase text-[10px] tracking-[0.2em] shadow-2xl hover:scale-105 active:scale-95 transition-all"
        >
          <Plus size={20} strokeWidth={3} />
          <span>New Review</span>
        </button>
      </header>

      {showForm && (
        <div className="fixed inset-0 z-[100] bg-[#000000FA] flex items-center justify-center p-4 backdrop-blur-xl">
          <div className="bg-zinc-950 border border-zinc-900 w-full max-w-2xl p-12 rounded-[3.5rem] space-y-10 relative overflow-y-auto max-h-[95vh] shadow-[0_0_150px_rgba(212,175,55,0.1)] border-t border-t-white/10">
            <button onClick={() => setShowForm(false)} className="absolute top-12 right-12 text-zinc-700 hover:text-white transition-colors cursor-pointer"><X size={32} /></button>
            <div className="space-y-1">
              <h2 className="text-3xl font-serif text-white italic tracking-tighter">{editId ? "Modify" : "Publish"} Review</h2>
              <p className="text-[10px] text-zinc-600 uppercase font-black tracking-widest pl-1">Capture the authentic voices of your clients</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 <div className="space-y-3">
                   <label className="text-[11px] uppercase font-black text-zinc-500 tracking-widest block pl-2">Client Identity</label>
                   <input required placeholder="e.g. The Millers" className="w-full bg-black border border-zinc-900 p-5 rounded-2xl text-white text-sm outline-none focus:border-gold transition-colors border-t-white/5 shadow-inner" value={form.client_name} onChange={e => setForm({...form, client_name: e.target.value})} />
                 </div>
                 <div className="space-y-3">
                   <label className="text-[11px] uppercase font-black text-zinc-500 tracking-widest block pl-2">Session Type</label>
                   <input placeholder="e.g. Mountain Wedding" className="w-full bg-black border border-zinc-900 p-5 rounded-2xl text-white text-sm outline-none focus:border-gold transition-colors border-t-white/5 shadow-inner" value={form.session_type} onChange={e => setForm({...form, session_type: e.target.value})} />
                 </div>
              </div>

              <div className="space-y-3">
                <label className="text-[11px] uppercase font-black text-zinc-500 tracking-widest block pl-2">Praise Content (Quote)</label>
                <textarea required rows={6} placeholder="Paste the client's kind words here..." className="w-full bg-black border border-zinc-900 p-5 rounded-2xl text-white text-sm outline-none focus:border-gold resize-none transition-colors border-t-white/5 shadow-inner" value={form.quote} onChange={e => setForm({...form, quote: e.target.value})} />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-2">
                 <div className="space-y-3">
                   <label className="text-[11px] uppercase font-black text-zinc-500 tracking-widest block pl-2">Event Location</label>
                   <input placeholder="City, State" className="w-full bg-black border border-zinc-900 p-5 rounded-2xl text-white text-sm outline-none focus:border-gold transition-colors border-t-white/5 shadow-inner" value={form.location} onChange={e => setForm({...form, location: e.target.value})} />
                 </div>
                 <label className="flex items-center space-x-4 bg-[#18181B66] p-6 rounded-2xl border border-zinc-900 cursor-pointer hover:bg-[#D4AF370D] hover:border-[#D4AF374D] transition-all">
                    <input type="checkbox" checked={form.is_featured} onChange={e => setForm({...form, is_featured: e.target.checked})} className="w-6 h-6 accent-gold rounded border-none focus:ring-0" />
                    <div className="space-y-0.5">
                       <span className="text-[11px] uppercase font-black text-white tracking-widest block">Feature on Home</span>
                       <p className="text-[9px] text-zinc-500 uppercase font-medium tracking-widest">Displays in the golden praise slider</p>
                    </div>
                 </label>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-7 bg-gold text-black font-black uppercase text-xs tracking-[0.6em] rounded-2xl shadow-xl hover:scale-[1.02] transition-all disabled:opacity-50"
              >
                {loading ? "Decrypting Sync..." : editId ? "Confirm Feedback Edits" : "Publish to Public Portfolio"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Grid of Reviews */}
      <div className="grid grid-cols-2 lg:grid-cols-2 gap-4 md:gap-10">
        {items.length === 0 && !loading && (
          <div className="col-span-full py-40 border border-dashed border-zinc-900 rounded-[4rem] text-center space-y-4">
             <Quote className="w-20 h-20 text-zinc-900 mx-auto" />
             <p className="text-zinc-800 font-serif italic text-2xl">Silence is currently the only feedback.</p>
          </div>
        )}
        {items.map((item) => (
          <div key={item.id} className="bg-zinc-950 border border-zinc-800 rounded-[1.5rem] md:rounded-[3rem] p-4 md:p-10 space-y-4 md:space-y-8 shadow-2xl relative border-t-white/5 group">
            <div className="flex justify-between items-start">
               <div className="w-10 h-10 md:w-14 md:h-14 bg-[#D4AF371A] rounded-xl md:rounded-2xl flex items-center justify-center border border-[#D4AF371A]">
                  <Quote size={20} className="text-gold" />
               </div>
               <div className="flex space-x-2 md:space-x-4 opacity-100 md:opacity-0 scale-100 md:scale-95 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500">
                  <button onClick={() => handleEdit(item)} className="p-2 md:p-4 bg-zinc-900 rounded-xl md:rounded-2xl text-zinc-500 hover:text-gold hover:border-gold border border-transparent shadow-xl transition-all">
                    <Edit2 size={14} />
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="p-2 md:p-4 bg-zinc-900 rounded-xl md:rounded-2xl text-zinc-500 hover:text-red-500 hover:border-red-500 border border-transparent shadow-xl transition-all">
                    <Trash2 size={16} />
                  </button>
               </div>
            </div>

            <p className="text-[#FDF5E6CC] font-serif italic text-xs md:text-xl leading-relaxed line-clamp-4">&ldquo;{item.quote}&rdquo;</p>
            
            <div className="space-y-4 md:space-y-6 pt-4 md:pt-10 border-t border-[#18181B0D]0">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex items-center space-x-3 md:space-x-4 mb-4 md:mb-0">
                     <div className="w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-zinc-900 flex items-center justify-center text-zinc-700 border border-zinc-800">
                        <User size={14} />
                     </div>
                     <div>
                        <h4 className="text-xs md:text-lg font-serif italic text-white tracking-tight line-clamp-1">{item.client_name}</h4>
                        <span className="text-[7px] md:text-[9px] uppercase font-black text-zinc-600 tracking-[0.2em] mt-0.5 block line-clamp-1">{item.session_type || "Portrait"}</span>
                     </div>
                  </div>
                  {item.is_featured && (
                    <div className="bg-[#D4AF371A] px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-[#D4AF3733] flex items-center space-x-2 self-start md:self-auto">
                       <Star size={8} className="text-gold fill-gold" />
                       <span className="text-[7px] md:text-[9px] uppercase font-black text-gold tracking-widest">Featured</span>
                    </div>
                  )}
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
