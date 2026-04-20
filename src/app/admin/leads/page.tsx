"use client";

import { useEffect, useState } from "react";
import { getLeads, deleteLead, updateLead } from "@/app/actions";
import { Trash2, Users, Search, Calendar, MapPin, MessageCircle, Edit2, X, Info, Phone, Mail } from "lucide-react";

type Lead = {
  id: string;
  name?: string;
  email?: string;
  phone?: string;
  event_type?: string;
  event_date?: string;
  location?: string;
  preference?: string;
  created_at: string;
};

export default function LeadsAdminPage() {
  const [items, setItems] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [showEdit, setShowEdit] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", event_type: "", event_date: "", location: "", preference: "" });

  async function fetchData() {
    setLoading(true);
    const res = await getLeads();
    if (res.success && res.data) setItems(res.data as Lead[]);
    setLoading(false);
  }

  useEffect(() => { void fetchData(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure? This lead will be removed.")) return;
    setLoading(true);
    await deleteLead(id);
    await fetchData();
  };

  const handleEdit = (item: Lead) => {
    setEditId(item.id);
    setForm({
      name: item.name || "",
      email: item.email || "",
      phone: item.phone || "",
      event_type: item.event_type || "",
      event_date: item.event_date || "",
      location: item.location || "",
      preference: item.preference || ""
    });
    setShowEdit(true);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editId) return;
    setLoading(true);
    const res = await updateLead(editId, form);
    if (res.success) {
      setShowEdit(false);
      setEditId(null);
      await fetchData();
    } else {
      alert("Error: " + res.error);
      setLoading(false);
    }
  };

  const filtered = items.filter(i => 
    i.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    i.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    i.event_type?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading && items.length === 0) return <div className="text-gold py-20 text-center font-black uppercase text-[10px] tracking-[0.5em] animate-pulse">Syncing Leads...</div>;

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl font-serif text-white uppercase tracking-tight">AI Leads Harvest</h1>
           <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Inquiries captured from your assistant</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-600 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search leads..." 
            className="bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white w-full md:w-64 outline-none focus:border-gold transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </header>

      {showEdit && (
        <div className="fixed inset-0 z-[100] bg-[#000000F2] flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-xl p-8 rounded-3xl space-y-6 relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setShowEdit(false)} className="absolute top-6 right-6 text-zinc-500 hover:text-white"><X size={24} /></button>
            <h2 className="text-xl font-serif text-white">Modify Lead Details</h2>
            <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold text-zinc-500 ml-1">Name</label><input required className="w-full bg-black border border-zinc-800 p-4 rounded-xl text-white text-sm outline-none" value={form.name} onChange={e => setForm({...form, name: e.target.value})} /></div>
              <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold text-zinc-500 ml-1">Email</label><input className="w-full bg-black border border-zinc-800 p-4 rounded-xl text-white text-sm outline-none" value={form.email} onChange={e => setForm({...form, email: e.target.value})} /></div>
              <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold text-zinc-500 ml-1">Phone</label><input className="w-full bg-black border border-zinc-800 p-4 rounded-xl text-white text-sm outline-none" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} /></div>
              <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold text-zinc-500 ml-1">Type</label><input className="w-full bg-black border border-zinc-800 p-4 rounded-xl text-white text-sm outline-none" value={form.event_type} onChange={e => setForm({...form, event_type: e.target.value})} /></div>
              <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold text-zinc-500 ml-1">Date</label><input className="w-full bg-black border border-zinc-800 p-4 rounded-xl text-white text-sm outline-none" value={form.event_date} onChange={e => setForm({...form, event_date: e.target.value})} /></div>
              <div className="space-y-1.5"><label className="text-[10px] uppercase font-bold text-zinc-500 ml-1">Location</label><input className="w-full bg-black border border-zinc-800 p-4 rounded-xl text-white text-sm outline-none" value={form.location} onChange={e => setForm({...form, location: e.target.value})} /></div>
              <div className="md:col-span-2 space-y-1.5"><label className="text-[10px] uppercase font-bold text-zinc-500 ml-1">Preferences</label><textarea rows={3} className="w-full bg-black border border-zinc-800 p-4 rounded-xl text-white text-sm outline-none resize-none" value={form.preference} onChange={e => setForm({...form, preference: e.target.value})} /></div>
              <button type="submit" disabled={loading} className="md:col-span-2 py-4 bg-gold text-black font-black uppercase text-xs tracking-widest rounded-xl hover:bg-[#D4AF37E6] transition-all">Update Record</button>
            </form>
          </div>
        </div>
      )}

      {/* Structured Table */}
      <div className="hidden lg:block bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-zinc-800/50 border-b border-zinc-800">
              <th className="p-5 font-black text-zinc-500 uppercase tracking-widest w-1/4">Prospect Name</th>
              <th className="p-5 font-black text-zinc-500 uppercase tracking-widest w-1/4">Inquiry Content</th>
              <th className="p-5 font-black text-zinc-500 uppercase tracking-widest w-1/5">Logistics</th>
              <th className="p-5 font-black text-zinc-500 uppercase tracking-widest w-1/6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800">
            {filtered.length === 0 && (
              <tr><td colSpan={4} className="p-20 text-center text-zinc-600 italic">No inquiries captured yet.</td></tr>
            )}
            {filtered.map((item) => (
              <tr key={item.id} className="hover:bg-zinc-800/30 transition-colors group">
                <td className="p-5">
                  <div className="flex flex-col space-y-1">
                    <span className="text-white font-bold text-sm tracking-tight">{item.name || "Anon Souls"}</span>
                    <div className="flex flex-col text-[10px] text-zinc-500 space-y-0.5">
                       <span className="flex items-center space-x-1.5 truncate"><Mail size={10} className="text-zinc-700" /> <span>{item.email || "---"}</span></span>
                       <span className="flex items-center space-x-1.5"><Phone size={10} className="text-zinc-700" /> <span>{item.phone || "---"}</span></span>
                    </div>
                  </div>
                </td>
                <td className="p-5">
                  <div className="space-y-1.5">
                    <span className="text-gold uppercase font-black text-[9px] tracking-widest bg-[#D4AF370D] px-2 py-0.5 rounded border border-[#D4AF371A] inline-block">{item.event_type || "Legacy"}</span>
                    <p className="text-zinc-400 italic leading-relaxed line-clamp-2">&quot;{item.preference || "Browsing your portfolio and vibes..."}&quot;</p>
                  </div>
                </td>
                <td className="p-5">
                   <div className="space-y-2 text-zinc-500 font-medium">
                      <div className="flex items-center space-x-2"><Calendar size={12} className="text-zinc-700" /> <span>{item.event_date || "Open Dream"}</span></div>
                      <div className="flex items-center space-x-2"><MapPin size={12} className="text-zinc-700" /> <span>{item.location || "TBD"}</span></div>
                   </div>
                </td>
                <td className="p-5 text-right">
                  <div className="flex justify-end space-x-2">
                    <button onClick={() => handleEdit(item)} className="p-2.5 bg-zinc-800 rounded-lg text-zinc-500 hover:text-gold transition-colors"><Edit2 size={16} /></button>
                    <button onClick={() => handleDelete(item.id)} className="p-2.5 bg-zinc-800 rounded-lg text-zinc-500 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Compact Mobile Cards */}
      <div className="lg:hidden grid grid-cols-2 gap-3">
        {filtered.map((item) => (
          <div key={item.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 space-y-4 shadow-sm border-t-white/5 flex flex-col justify-between">
             <div className="space-y-3">
                <div className="flex flex-col space-y-2">
                   <div className="w-8 h-8 rounded-lg bg-[#D4AF371A] flex items-center justify-center text-gold border border-[#D4AF371A] shrink-0"><Users size={14} /></div>
                   <div>
                      <h3 className="font-bold text-white text-[11px] leading-tight line-clamp-1">{item.name || "Anon"}</h3>
                      <p className="text-[7px] text-zinc-500 font-bold uppercase tracking-widest">{new Date(item.created_at).toLocaleDateString()}</p>
                   </div>
                </div>
                <div className="flex space-x-2 border-t border-zinc-800 pt-3">
                  <button onClick={() => handleEdit(item)} className="flex-1 py-2 flex items-center justify-center bg-zinc-800 text-zinc-600 rounded-lg hover:text-gold transition-colors"><Edit2 size={12} /></button>
                  <button onClick={() => handleDelete(item.id)} className="flex-1 py-2 flex items-center justify-center bg-zinc-800 text-zinc-600 rounded-lg hover:text-red-500 transition-colors"><Trash2 size={12} /></button>
                </div>
             </div>
             <div className="space-y-1.5 pt-1">
                <div className="flex items-center space-x-1.5 overflow-hidden">
                   <Mail size={10} className="text-zinc-600 shrink-0" />
                   <p className="text-[9px] text-zinc-400 truncate">{item.email || "---"}</p>
                </div>
                <div className="flex items-center space-x-1.5 overflow-hidden">
                   <Info size={10} className="text-gold shrink-0" />
                   <p className="text-[9px] text-zinc-500 font-bold uppercase truncate">{item.event_type || "TBD"}</p>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
