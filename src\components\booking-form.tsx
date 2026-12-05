"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Plus, Trash2 } from "lucide-react";
import { rupiah } from "@/lib/utils";

type Product = { id: string; name: string; price: number; unit: string; minimumOrder: number };
type Line = { productId: string; quantity: number };

export function BookingForm({ products, initialId, whatsapp }: { products: Product[]; initialId?: string; whatsapp: string }) {
  const [selected, setSelected] = useState(initialId || products[0]?.id || "");
  const [qty, setQty] = useState(products.find(p => p.id === (initialId || products[0]?.id))?.minimumOrder || 10);
  const [cart, setCart] = useState<Line[]>([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const router = useRouter();
  const lines = useMemo(() => [...cart, ...(selected ? [{ productId: selected, quantity: qty }] : [])].reduce((all, item) => {
    const found = all.find(line => line.productId === item.productId);
    if (found) found.quantity += item.quantity; else all.push({ ...item });
    return all;
  }, [] as Line[]), [cart, selected, qty]);
  const total = lines.reduce((sum, item) => sum + (products.find(p => p.id === item.productId)?.price || 0) * item.quantity, 0);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Open synchronously from the user gesture so browsers do not block WhatsApp after the API request.
    const popup = window.open("about:blank", "_blank");
    setBusy(true); setErr("");
    const d = new FormData(e.currentTarget);
    try {
      const date = String(d.get("date"));
      const res = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ customerName: d.get("name"), whatsapp: d.get("whatsapp"), address: d.get("address"), eventType: d.get("event"), eventDate: new Date(`${date}T12:00:00`).toISOString(), notes: d.get("notes"), items: lines }) });
      const data = await res.json();
      if (!res.ok) throw Error(data.error || "Pesanan gagal dikirim.");
      const itemText = data.items.map((item: { productName: string; quantity: number; subtotal: number }) => `• ${item.productName} × ${item.quantity} = ${rupiah(item.subtotal)}`).join("\n");
      const message = `Halo Shafata Catering! Saya ingin mengonfirmasi pesanan ${data.orderNumber}.\n\nNama: ${d.get("name")}\nJenis acara: ${d.get("event")}\nTanggal: ${date}\nAlamat: ${d.get("address")}\n\n${itemText}\n\nEstimasi total: ${rupiah(data.total)}\nCatatan: ${d.get("notes") || "-"}\nMohon konfirmasi ketersediaan. Terima kasih.`;
      const waUrl = `https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
      if (popup) { popup.opener = null; popup.location.href = waUrl; router.push(`/pesanan/berhasil?nomor=${data.orderNumber}`); }
      else { window.location.href = waUrl; return; }
    } catch (error) {
      popup?.close();
      setErr(error instanceof Error ? error.message : "Terjadi kesalahan.");
    } finally { setBusy(false); }
  }

  return <form onSubmit={submit} className="booking-grid" style={{ display: "grid", gridTemplateColumns: "1.25fr .75fr", gap: 25, alignItems: "start" }}>
    <div className="card" style={{ padding: 26 }}><p className="eyebrow">Detail pemesanan</p><h2 className="serif" style={{ fontWeight: 400, color: "var(--forest)", fontSize: 28 }}>Ceritakan rencana acara Anda.</h2>
      <div className="form-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 17 }}>
        <label><span className="label">Nama lengkap</span><input required name="name" className="field" placeholder="Nama Anda" maxLength={100}/></label>
        <label><span className="label">Nomor WhatsApp</span><input required name="whatsapp" className="field" type="tel" placeholder="08xxxxxxxxxx" minLength={8} maxLength={20}/></label>
        <label><span className="label">Jenis acara</span><select required name="event" className="field"><option value="">Pilih acara</option>{["Pernikahan", "Rapat / seminar", "Ulang tahun", "Acara keluarga", "Kampus / sekolah", "Gathering", "Lainnya"].map(x => <option key={x}>{x}</option>)}</select></label>
        <label><span className="label">Tanggal acara</span><input required name="date" className="field" type="date" min={new Date(Date.now() + 86400000).toISOString().slice(0, 10)}/></label>
        <label style={{ gridColumn: "1/-1" }}><span className="label">Alamat pengiriman</span><textarea required name="address" className="field" rows={2} maxLength={500} placeholder="Alamat lengkap lokasi acara"/></label>
        <label style={{ gridColumn: "1/-1" }}><span className="label">Catatan khusus (opsional)</span><textarea name="notes" className="field" rows={3} maxLength={500} placeholder="Alergi, preferensi, atau kebutuhan khusus"/></label>
      </div>
    </div>
    <aside className="card" style={{ padding: 24, position: "sticky", top: 94 }}><p className="eyebrow">Ringkasan pesanan</p>
      <label style={{ display: "block", marginTop: 18 }}><span className="label">Pilih menu</span><select className="field" value={selected} onChange={e => { setSelected(e.target.value); setQty(products.find(p => p.id === e.target.value)?.minimumOrder || 1); }}>{products.map(p => <option key={p.id} value={p.id}>{p.name} — {rupiah(p.price)}</option>)}</select></label>
      <label style={{ display: "block", marginTop: 14 }}><span className="label">Jumlah porsi / paket</span><input className="field" type="number" min={products.find(p => p.id === selected)?.minimumOrder || 1} max={10000} value={qty} onChange={e => setQty(Math.max(1, Number(e.target.value)))}/></label>
      <button type="button" className="btn btn-light" style={{ marginTop: 12, width: "100%" }} onClick={() => selected && setCart([...cart, { productId: selected, quantity: qty }])}><Plus size={15}/> Tambah menu</button>
      {cart.map((item, i) => <div key={`${item.productId}-${i}`} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "9px 0" }}>{products.find(p => p.id === item.productId)?.name} × {item.quantity}<button type="button" onClick={() => setCart(cart.filter((_, j) => i !== j))} aria-label="Hapus menu"><Trash2 size={14}/></button></div>)}
      <div style={{ borderTop: "1px solid #ebe9e2", marginTop: 18, paddingTop: 16, display: "flex", justifyContent: "space-between" }}><b>Estimasi total</b><b style={{ color: "var(--forest)" }}>{rupiah(total)}</b></div>
      <p className="muted" style={{ fontSize: 11, lineHeight: 1.5 }}>Total akhir dihitung ulang dari harga katalog saat pesanan disimpan.</p>{err && <p role="alert" style={{ color: "#ae3527", fontSize: 12 }}>{err}</p>}
      <button disabled={busy || !whatsapp} className="btn" style={{ width: "100%", marginTop: 10, opacity: (busy || !whatsapp) ? .65 : 1 }}>{busy ? "Mengirim…" : <>Kirim & konfirmasi <ArrowRight size={16}/></>}</button>{!whatsapp && <small className="muted">Nomor WhatsApp admin belum diatur.</small>}
    </aside>
  </form>;
}
