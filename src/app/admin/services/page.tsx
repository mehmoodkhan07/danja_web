"use client";

import { useEffect, useState } from "react";
import { getServices, addService, deleteService, updateService } from "@/app/actions";
import { Trash2, Plus, X, Tag, Check, Edit2, Camera } from "lucide-react";

type Service = {
  id: string;
  name: string;
  price: number | string;
  description?: string;
  features?: string | string[];
  created_at?: string;
};

export default function ServicesAdminPage() {
  const [items, setItems] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", price: "", description: "", features: "" });

  async function fetchData() {
    setLoading(true);
    const res = await getServices();
    if (res.success && res.data) setItems(res.data as Service[]);
    setLoading(false);
  }

  useEffect(() => { void fetchData(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this service?")) return;
    setLoading(true);
    await deleteService(id);
    await fetchData();
  };

  const handleEdit = (item: Service) => {
    setEditId(item.id);
    setForm({
      name: item.name || "",
      price: String(item.price || ""),
      description: item.description || "",
      features: typeof item.features === "string" ? item.features : (item.features || []).join(", ")
    });
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const data = {
      name: form.name,
      price: Number(form.price) || 0,
      description: form.description,
      features: form.features
    };

    let result;
    if (editId) {
      result = await updateService(editId, data);
    } else {
      result = await addService(data);
    }

    if (result.success) {
      setShowForm(false);
      setEditId(null);
      setForm({ name: "", price: "", description: "", features: "" });
      await fetchData();
    } else {
      alert("Error: " + result.error);
      setLoading(false);
    }
  };

  const getFeaturesList = (input?: string | string[]): string[] => {
    if (!input) return [];
    return typeof input === "string" ? input.split(",") : input;
  };

  if (loading && items.length === 0) return <div className="text-gold py-20 text-center font-bold">Checking Collections...</div>;

  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-serif text-white uppercase tracking-wider">Studio Collections</h1>
          <p className="text-sm text-zinc-500">Edit or build your photography packages.</p>
        </div>
        <button
          onClick={() => { setEditId(null); setForm({ name: "", price: "", description: "", features: "" }); setShowForm(true); }}
          className="bg-gold text-black px-6 py-4 rounded-xl flex items-center justify-center space-x-2 font-black uppercase text-[10px] tracking-[0.2em] shadow-lg shadow-[#D4AF371A]"
        >
          <Plus size={18} strokeWidth={3} />
          <span>Add New Service</span>
        </button>
      </header>

      {showForm && (
        <div className="fixed inset-0 z-[100] bg-[#000000F2] flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-2xl p-10 rounded-[2.5rem] space-y-8 relative max-h-[90vh] overflow-y-auto shadow-2xl">
            <button onClick={() => setShowForm(false)} className="absolute top-8 right-8 text-zinc-600 hover:text-white"><X size={28} /></button>
            <div className="space-y-1">
              <h2 className="text-2xl font-serif text-white uppercase">{editId ? "Edit" : "Create"} Service Card</h2>
              <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Pricing and details configuration</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[11px] uppercase font-black text-zinc-400 tracking-widest block pl-1">Package Name</label>
                  <input required placeholder="e.g. Dream Wedding" className="w-full bg-black border border-zinc-800 p-5 rounded-2xl text-white text-sm outline-none focus:border-gold transition-colors" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="space-y-3">
                  <label className="text-[11px] uppercase font-black text-zinc-400 tracking-widest block pl-1">Price (Numbers only)</label>
                  <div className="relative">
                    <span className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-600 font-bold">$</span>
                    <input required type="number" placeholder="0" className="w-full bg-black border border-zinc-800 py-5 pl-10 pr-5 rounded-2xl text-white text-sm outline-none focus:border-gold transition-colors" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[11px] uppercase font-black text-zinc-400 tracking-widest block pl-1">Description (Short Tagline)</label>
                <input placeholder="A one-sentence capture of the vibe..." className="w-full bg-black border border-zinc-800 p-5 rounded-2xl text-white text-sm outline-none focus:border-gold transition-colors" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>

              <div className="space-y-3">
                <label className="text-[11px] uppercase font-black text-zinc-400 tracking-widest block pl-1">Features (Separated by commas)</label>
                <textarea rows={4} placeholder="Feature 1, Feature 2, Feature 3..." className="w-full bg-black border border-zinc-800 p-5 rounded-2xl text-white text-sm outline-none focus:border-gold resize-none transition-colors" value={form.features} onChange={e => setForm({ ...form, features: e.target.value })} />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-6 bg-gold text-black font-black uppercase text-xs tracking-[0.4em] rounded-2xl shadow-xl shadow-[#D4AF3733] hover:scale-[1.01] transition-all disabled:opacity-50"
              >
                {loading ? "Processing..." : editId ? "Confirm Edits" : "Complete Registration"}
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {items.length === 0 && !loading && (
          <div className="col-span-full py-32 border border-dashed border-zinc-800 rounded-[3rem] text-center space-y-4">
            <Tag className="w-16 h-16 text-zinc-900 mx-auto" />
            <p className="text-zinc-700 font-serif italic text-xl">No collections created yet.</p>
          </div>
        )}
        {items.map((item) => (
          <div key={item.id} className="bg-zinc-900 border border-zinc-800 rounded-[2.5rem] overflow-hidden flex flex-col hover:border-[#D4AF374D] transition-all shadow-xl group">
            <div className="p-10 flex-grow flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <div className="bg-[#D4AF371A] p-5 rounded-2xl border border-[#D4AF371A] shadow-inner">
                    <Tag className="text-gold" size={24} />
                  </div>
                  <div className="flex space-x-3">
                    <button onClick={() => handleEdit(item)} className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-gold hover:border-[#D4AF370D]0 transition-all bg-[#00000066] glass-blur">
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => handleDelete(item.id)} className="w-12 h-12 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-500 hover:text-red-500 hover:border-red-500/50 transition-all bg-[#00000066] glass-blur">
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>

                <div>
                  <h2 className="text-4xl font-serif text-white italic tracking-tight">{item.name}</h2>
                  <p className="text-2xl font-black text-gold mt-2 uppercase tracking-widest">${item.price}</p>
                  {item.description && <p className="text-sm text-zinc-500 mt-4 italic font-serif leading-relaxed line-clamp-2">&quot;{item.description}&quot;</p>}
                </div>

                <div className="space-y-4 pt-6 border-t border-zinc-800">
                  <p className="text-[10px] uppercase font-black text-zinc-600 tracking-[0.2em] mb-3">Service Inclusions</p>
                  <div className="grid grid-cols-1 gap-3">
                    {getFeaturesList(item.features).map((feat, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <span className="w-5 h-5 rounded-full bg-[#D4AF371A] flex items-center justify-center border border-[#D4AF3733]">
                          <Check size={12} className="text-gold" />
                        </span>
                        <span className="text-xs text-zinc-400 font-medium tracking-wide">{feat.trim()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
