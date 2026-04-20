"use client";

import { useEffect, useState } from "react";
import { getGalleryItems, deleteGalleryItem, addGalleryItem, updateGalleryItem, uploadImage } from "@/app/actions";
import { Trash2, Plus, X, Image as ImageIcon, CheckCircle, Edit2, Upload, Loader2, Filter } from "lucide-react";
import Image from "next/image";

type GalleryItem = {
  id: string;
  image_url: string;
  title: string;
  category: string;
  created_at?: string;
};

const CATEGORIES = ["Weddings", "Couples", "Family", "Western Lifestyle"];

export default function GalleryAdminPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ title: "", category: "Weddings", image_url: "" });
  const [filter, setFilter] = useState("All");

  async function fetchData() {
    setLoading(true);
    const res = await getGalleryItems();
    if (res.success && res.data) setItems(res.data as GalleryItem[]);
    setLoading(false);
  }

  useEffect(() => { void fetchData(); }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    const res = await uploadImage(formData);
    if (res.success && res.url) {
      setForm({ ...form, image_url: res.url });
    } else {
      alert("Upload failed: " + (res.error || "Unknown error"));
    }
    setIsUploading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure? This will permanently remove the piece from your portfolio.")) return;
    setLoading(true);
    await deleteGalleryItem(id);
    await fetchData();
  };

  const handleEdit = (item: GalleryItem) => {
    setEditId(item.id);
    setForm({
      title: item.title || "",
      category: item.category || "Weddings",
      image_url: item.image_url || ""
    });
    setShowForm(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const res = editId 
      ? await updateGalleryItem(editId, form) 
      : await addGalleryItem(form);

    if (res.success) {
      setShowForm(false);
      setEditId(null);
      setForm({ title: "", category: "Weddings", image_url: "" });
      await fetchData();
    } else {
      alert("Save failed: " + res.error);
      setLoading(false);
    }
  };

  const filtered = filter === "All" ? items : items.filter(i => i.category === filter);

  if (loading && items.length === 0) return <div className="text-gold py-20 text-center font-bold">Updating Portfolio...</div>;

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between">
        <div className="mb-4 md:mb-0">
          <h1 className="text-2xl font-serif text-white uppercase tracking-wider">Gallery Curation</h1>
          <p className="text-sm text-zinc-500">Manage your online portfolio assets.</p>
        </div>
        <button 
          onClick={() => { setEditId(null); setForm({ title: "", category: "Weddings", image_url: "" }); setShowForm(true); }}
          className="bg-gold text-black px-8 py-4 rounded-xl flex items-center justify-center space-x-2 font-black uppercase text-[10px] tracking-[0.2em] shadow-lg shadow-[#D4AF371A]"
        >
          <Plus size={18} strokeWidth={3} />
          <span>Upload Image</span>
        </button>
      </header>

      {/* Filter System */}
      <div className="flex bg-zinc-900 border border-zinc-800 p-1.5 rounded-2xl overflow-x-auto no-scrollbar shadow-inner space-x-2">
         <button 
           onClick={() => setFilter("All")}
           className={`px-8 py-3.5 rounded-xl text-[10px] uppercase font-black tracking-widest transition-all shrink-0 ${filter === "All" ? "bg-white text-black shadow-lg" : "text-zinc-500 hover:text-white"}`}
         >
           Show All
         </button>
         {CATEGORIES.map(cat => (
           <button 
             key={cat}
             onClick={() => setFilter(cat)}
             className={`px-8 py-3.5 rounded-xl text-[10px] uppercase font-black tracking-widest transition-all shrink-0 ${filter === cat ? "bg-white text-black shadow-lg" : "text-zinc-500 hover:text-white"}`}
           >
             {cat}
           </button>
         ))}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-[100] bg-[#000000F2] flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-xl p-10 rounded-[2.5rem] space-y-8 relative max-h-[90vh] overflow-y-auto shadow-2xl">
            <button onClick={() => setShowForm(false)} className="absolute top-8 right-8 text-zinc-600 hover:text-white"><X size={28} /></button>
            <div className="space-y-1">
              <h2 className="text-2xl font-serif text-white uppercase">{editId ? "Update" : "Register"} Piece</h2>
              <p className="text-[10px] text-zinc-500 uppercase font-black tracking-widest">Provide the metadata for this asset</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-3">
                <label className="text-[11px] uppercase font-black text-zinc-400 tracking-widest block pl-1">Photo Selection</label>
                <div className="relative group">
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleFileUpload} 
                    className="absolute inset-0 opacity-0 cursor-pointer z-10"
                    disabled={isUploading}
                  />
                  <div className={`relative w-full rounded-3xl border-2 border-dashed flex flex-col items-center justify-center transition-all ${form.image_url ? 'border-gold bg-[#D4AF370D]' : 'border-zinc-800 bg-black hover:border-zinc-700'}`}>
                    {/* iOS 13 aspect ratio fallback */}
                    <div className="pb-[56.25%] w-full" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        {isUploading ? (
                        <Loader2 className="w-12 h-12 text-gold animate-spin" />
                        ) : form.image_url ? (
                        <div className="w-full h-full relative p-2">
                            <Image src={form.image_url} alt="Selection Preview" fill className="object-cover rounded-2xl" unoptimized />
                            <div className="absolute inset-0 bg-[#0000000D]0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl">
                            <p className="text-white text-[10px] font-black uppercase tracking-widest">Change Image</p>
                            </div>
                        </div>
                        ) : (
                        <>
                            <Upload className="w-12 h-12 text-zinc-800 mb-4" />
                            <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest text-center">Click to browse or drop file</p>
                        </>
                        )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[11px] uppercase font-black text-zinc-400 tracking-widest block pl-1">Story Title</label>
                <input required placeholder="Assign a meaningful name..." className="w-full bg-black border border-zinc-800 p-5 rounded-2xl text-white text-sm outline-none focus:border-gold transition-colors" value={form.title} onChange={e => setForm({...form, title: e.target.value})} />
              </div>

              <div className="space-y-3">
                <label className="text-[11px] uppercase font-black text-zinc-400 tracking-widest block pl-1">Display Category</label>
                <select className="w-full bg-black border border-zinc-800 p-5 rounded-2xl text-white text-sm outline-none focus:border-gold transition-colors appearance-none" value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <button 
                type="submit" 
                disabled={loading || isUploading || !form.image_url}
                className="w-full py-6 bg-gold text-black font-black uppercase text-xs tracking-[0.4em] rounded-2xl shadow-xl shadow-[#D4AF3733] hover:scale-[1.01] transition-all disabled:opacity-50"
              >
                {loading ? "Syncing..." : editId ? "Confirm Selection Edits" : "Complete Portfolio Entry"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Responsive Asset Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8">
        {filtered.length === 0 && !loading && (
          <div className="col-span-full py-40 border border-dashed border-zinc-800 rounded-[3rem] text-center space-y-4">
             <ImageIcon className="w-20 h-20 text-zinc-900 mx-auto" />
             <p className="text-zinc-700 font-serif italic text-xl">No assets found in &apos;{filter}&apos;</p>
          </div>
        )}
        {filtered.map((item) => (
          <div key={item.id} className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col group relative">
            <div className="relative bg-black w-full overflow-hidden">
               {/* iOS 13 aspect ratio fallback */}
              <div className="pb-[125%] w-full" />
              <Image 
                src={item.image_url} 
                alt={item.title} 
                fill 
                className="absolute inset-0 object-cover opacity-70 group-hover:opacity-100 transition-all duration-500 scale-100 group-hover:scale-105" 
                unoptimized 
              />
              <div className="absolute top-2 right-2 flex flex-col space-y-1.5 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all translate-y-0 md:translate-y-4 md:group-hover:translate-y-0">
                 <button 
                   onClick={() => handleEdit(item)} 
                   className="w-8 h-8 md:w-11 md:h-11 bg-[#0000000D]0 md:bg-[#FFFFFF1A] border border-[#FFFFFF1A] text-white rounded-full flex items-center justify-center hover:bg-gold hover:text-black transition-all shadow-2xl backdrop-blur-xl"
                   title="Edit Asset"
                 >
                   <Edit2 size={12} />
                 </button>
                 <button 
                   onClick={() => handleDelete(item.id)} 
                   className="w-8 h-8 md:w-11 md:h-11 bg-[#0000000D]0 md:bg-red-500/10 border border-red-500/20 text-red-500 rounded-full flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-2xl backdrop-blur-xl"
                   title="Delete Asset"
                 >
                   <Trash2 size={12} />
                 </button>
              </div>
            </div>
            <div className="p-3 md:p-6 flex items-center justify-between border-t border-zinc-800">
              <div className="truncate pr-2">
                <p className="text-[10px] md:text-xs font-serif italic text-white uppercase tracking-[0.1em] truncate mb-0.5">{item.title}</p>
                <div className="flex items-center space-x-1 uppercase font-black text-[7px] md:text-[9px] text-zinc-500 tracking-widest">
                   <Filter size={6} />
                   <span>{item.category}</span>
                </div>
              </div>
              <div className="w-6 h-6 md:w-8 md:h-8 rounded-full bg-[#D4AF371A] flex items-center justify-center border border-[#D4AF371A] shrink-0">
                 <CheckCircle size={10} className="text-gold" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
