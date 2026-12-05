"use client";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/product-card";
type Product = React.ComponentProps<typeof ProductCard>["product"] & { categoryId: string };
type Category = { id: string; name: string; slug: string };

export function Catalog({ products, categories, whatsapp, initialCategory }: { products: Product[]; categories: Category[]; whatsapp?: string; initialCategory?: string }) {
  const initial = categories.find(category => category.slug === initialCategory)?.id || "all";
  const [category, setCategory] = useState(initial);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const filtered = useMemo(() => products.filter(product => (category === "all" || product.categoryId === category) && `${product.name} ${product.description}`.toLowerCase().includes(query.toLowerCase())).sort((a, b) => sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : 0), [products, category, query, sort]);
  return <>
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap", margin: "28px 0" }}><label style={{ position: "relative", flex: "1 1 240px" }}><Search size={16} style={{ position: "absolute", left: 14, top: 14, color: "var(--muted)" }}/><input className="field" aria-label="Cari menu" placeholder="Cari menu favorit…" value={query} onChange={e => setQuery(e.target.value)} style={{ paddingLeft: 40 }}/></label><label style={{ position: "relative" }}><SlidersHorizontal size={15} style={{ position: "absolute", left: 12, top: 15 }}/><select className="field" aria-label="Urutkan harga" value={sort} onChange={e => setSort(e.target.value)} style={{ paddingLeft: 34 }}><option value="featured">Urutan awal</option><option value="low">Harga terendah</option><option value="high">Harga tertinggi</option></select></label></div>
    <div style={{ display: "flex", gap: 9, overflowX: "auto", paddingBottom: 12 }}><button className="btn" onClick={() => setCategory("all")} style={{ padding: "10px 14px", background: category === "all" ? "var(--forest)" : "transparent", color: category === "all" ? "white" : "var(--forest)" }}>Semua menu</button>{categories.map(item => <button key={item.id} className="btn" onClick={() => setCategory(item.id)} style={{ whiteSpace: "nowrap", padding: "10px 14px", background: category === item.id ? "var(--forest)" : "transparent", color: category === item.id ? "white" : "var(--forest)" }}>{item.name}</button>)}</div>
    {filtered.length ? <div className="grid-cards" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 22, marginTop: 22 }}>{filtered.map(product => <ProductCard key={product.slug} product={product} whatsapp={whatsapp}/>)}</div> : <div style={{ padding: 55, textAlign: "center", color: "var(--muted)" }}>Menu belum tersedia untuk pencarian ini.</div>}
  </>;
}
