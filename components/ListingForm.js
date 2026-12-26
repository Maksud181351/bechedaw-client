"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { X } from "lucide-react";
import { api, uploadImage, useFetch } from "@/lib/api";
import { Spinner } from "./ui";

export default function ListingForm({ initial }) {
  const router = useRouter();
  const cats = useFetch("/categories", { auth: false });
  const [f, setF] = useState({ title: "", description: "", price: "", categoryId: "", condition: "used", location: "", images: [], ...initial, categoryId: initial?.categoryId || "" });
  const [busy, setBusy] = useState(false);
  const [up, setUp] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const addImages = async (e) => {
    const files = [...e.target.files].slice(0, 6 - f.images.length);
    if (!files.length) return;
    setUp(true);
    try { const urls = []; for (const file of files) urls.push(await uploadImage(file)); setF((o) => ({ ...o, images: [...o.images, ...urls] })); } catch (err) { toast.error(err.message); }
    setUp(false); e.target.value = "";
  };
  const submit = async (e) => {
    e.preventDefault();
    if (f.title.trim().length < 3) return toast.error("Title must be at least 3 characters");
    if (f.description.trim().length < 10) return toast.error("Description must be at least 10 characters");
    if (!(Number(f.price) > 0)) return toast.error("Enter a valid price");
    if (!f.categoryId) return toast.error("Select a category");
    if (!f.location.trim()) return toast.error("Location is required");
    if (!f.images.length) return toast.error("Add at least one image");
    setBusy(true);
    try {
      const body = { title: f.title, description: f.description, price: Number(f.price), categoryId: f.categoryId, condition: f.condition, location: f.location, images: f.images };
      await api(initial ? `/seller/listings/${initial._id}` : "/seller/listings", { method: initial ? "PUT" : "POST", body });
      toast.success(initial ? "Listing updated and sent for re-approval" : "Listing submitted for admin approval");
      router.push("/dashboard/seller/listings");
    } catch (err) { toast.error(err.message); }
    setBusy(false);
  };
  return (
    <form onSubmit={submit} className="card max-w-3xl space-y-4 p-6">
      <div><label className="label">Title</label><input className="input" value={f.title} onChange={set("title")} /></div>
      <div><label className="label">Description</label><textarea rows={5} className="input" value={f.description} onChange={set("description")} /></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label className="label">Price (৳)</label><input type="number" min="1" className="input" value={f.price} onChange={set("price")} /></div>
        <div><label className="label">Category</label><select className="input" value={f.categoryId} onChange={set("categoryId")}><option value="">Select…</option>{(cats.data || []).map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}</select></div>
        <div><label className="label">Condition</label><select className="input" value={f.condition} onChange={set("condition")}>{["new", "like-new", "used", "refurbished"].map((c) => <option key={c}>{c}</option>)}</select></div>
        <div><label className="label">Location</label><input className="input" value={f.location} onChange={set("location")} placeholder="e.g. Mirpur, Dhaka" /></div>
      </div>
      <div>
        <label className="label">Images (up to 6)</label>
        <div className="flex flex-wrap gap-3">{f.images.map((u) => <div key={u} className="relative"><img src={u} alt="" className="h-24 w-28 rounded-xl object-cover" /><button type="button" aria-label="Remove image" onClick={() => setF({ ...f, images: f.images.filter((x) => x !== u) })} className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-clay text-white"><X size={14} /></button></div>)}
          {f.images.length < 6 && <label className="grid h-24 w-28 cursor-pointer place-items-center rounded-xl border-2 border-dashed border-jade/30 text-center text-xs text-jade hover:bg-jade-soft">{up ? <Spinner /> : "+ Add"}<input type="file" accept="image/*" multiple hidden onChange={addImages} /></label>}</div>
      </div>
      <button className="btn-primary" disabled={busy || up}>{busy && <Spinner />}{initial ? "Save changes" : "Submit listing"}</button>
    </form>
  );
}
