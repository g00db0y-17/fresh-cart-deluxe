import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Save } from "lucide-react";

const settingKeys = [
  { key: "site_name", label: "Site Name" },
  { key: "logo_url", label: "Logo URL" },
  { key: "favicon_url", label: "Favicon URL" },
  { key: "contact_email", label: "Contact Email" },
  { key: "contact_phone", label: "Contact Phone" },
  { key: "contact_address", label: "Contact Address" },
  { key: "delivery_fee", label: "Delivery Fee ($)" },
  { key: "free_delivery_min", label: "Free Delivery Min Order ($)" },
];

const AdminSettings = () => {
  const { toast } = useToast();
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase.from("site_settings").select("*");
      const map: Record<string, string> = {};
      (data || []).forEach(s => { map[s.key] = s.value || ""; });
      setSettings(map);
    };
    load();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    for (const { key } of settingKeys) {
      await supabase.from("site_settings").update({ value: settings[key] || "" }).eq("key", key);
    }
    setSaving(false);
    toast({ title: "Settings saved!" });
  };

  const inputCls = "w-full px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/30";

  return (
    <div className="space-y-4 max-w-2xl">
      <h1 className="text-2xl font-bold" style={{ fontFamily: "var(--font-display)" }}>Settings</h1>
      <div className="bg-card rounded-xl border border-border p-4 space-y-4">
        {settingKeys.map(({ key, label }) => (
          <div key={key}>
            <label className="text-sm font-medium mb-1 block">{label}</label>
            <input className={inputCls} value={settings[key] || ""} onChange={e => setSettings({ ...settings, [key]: e.target.value })} />
          </div>
        ))}
        <button onClick={handleSave} disabled={saving} className="btn-primary text-sm flex items-center gap-1.5">
          <Save className="w-4 h-4" /> {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>
    </div>
  );
};

export default AdminSettings;
