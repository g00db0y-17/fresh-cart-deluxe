import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const AdminBanners = () => {
  const { toast } = useToast();
  const [banners, setBanners] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState({ title: "", subtitle: "", image: "", link: "", is_active: true, sort_order: "0" });

  const load = async () => { const { data } = await supabase.from("banners").select("*").order("sort_order"); setBanners(data || []); };
  useEffect(() => { load(); }, []);

  const handleSave = async () => {
    if (!form.title) { toast({ title: "Title required", variant: "destructive" }); return; }
    const data = { title: form.title, subtitle: form.subtitle || null, image: form.image || null, link: form.link || null, is_active: form.is_active, sort_order: parseInt(form.sort_order) };
    if (editing) { await supabase.from("banners").update(data).eq("id", editing); }
    else { await supabase.from("banners").insert(data); }
    toast({ title: editing ? "Updated" : "Created" });
    setShowForm(false); setEditing(null); setForm({ title: "", subtitle: "", image: "", link: "", is_active: true, sort_order: "0" }); load();
  };

  const handleDelete = async (id: string) => { if (!confirm("Delete?")) return; await supabase.from("banners").delete().eq("id", id); toast({ title: "Deleted" }); load(); };

  const inputCls = "w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30";

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>Banners</h1>
        <button onClick={() => { setForm({ title: "", subtitle: "", image: "", link: "", is_active: true, sort_order: "0" }); setEditing(null); setShowForm(true); }} className="btn-primary text-sm flex items-center gap-1.5"><Plus className="w-4 h-4" /> Add Banner</button>
      </div>
      {showForm && (
        <div className="bg-card rounded-xl border border-border p-4 space-y-3">
          <div className="grid sm:grid-cols-2 gap-3">
            <input className={inputCls} placeholder="Title *" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
            <input className={inputCls} placeholder="Subtitle" value={form.subtitle} onChange={e => setForm({ ...form, subtitle: e.target.value })} />
            <input className={inputCls} placeholder="Image URL" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} />
            <input className={inputCls} placeholder="Link URL" value={form.link} onChange={e => setForm({ ...form, link: e.target.value })} />
            <input className={inputCls} placeholder="Sort Order" type="number" value={form.sort_order} onChange={e => setForm({ ...form, sort_order: e.target.value })} />
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.is_active} onChange={e => setForm({ ...form, is_active: e.target.checked })} className="accent-primary" /> Active</label>
          </div>
          <div className="flex gap-2"><button onClick={handleSave} className="btn-primary text-sm">Save</button><button onClick={() => setShowForm(false)} className="px-4 py-2 text-sm rounded-lg border border-border hover:bg-muted">Cancel</button></div>
        </div>
      )}
      <div className="space-y-3">
        {banners.map(b => (
          <div key={b.id} className="bg-card rounded-xl border border-border p-4 flex items-center gap-4">
            {b.image && <img src={b.image} className="w-20 h-12 rounded object-cover" />}
            <div className="flex-1 min-w-0"><p className="font-semibold truncate">{b.title}</p><p className="text-xs text-muted-foreground">{b.subtitle}</p></div>
            <span className={`px-2 py-0.5 rounded-full text-xs ${b.is_active ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{b.is_active ? "Active" : "Inactive"}</span>
            <div className="flex gap-1">
              <button onClick={() => { setForm({ title: b.title, subtitle: b.subtitle || "", image: b.image || "", link: b.link || "", is_active: b.is_active, sort_order: String(b.sort_order || 0) }); setEditing(b.id); setShowForm(true); }} className="p-1.5 hover:bg-muted rounded"><Pencil className="w-3.5 h-3.5" /></button>
              <button onClick={() => handleDelete(b.id)} className="p-1.5 hover:bg-destructive/10 rounded text-destructive"><Trash2 className="w-3.5 h-3.5" /></button>
            </div>
          </div>
        ))}
        {banners.length === 0 && <p className="text-muted-foreground text-center py-8">No banners yet</p>}
      </div>
    </div>
  );
};

export default AdminBanners;
