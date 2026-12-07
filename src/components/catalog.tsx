"use client";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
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
    <div className="catalog-tools"><label className="search-control"><Search size={16}/><input className="field" aria-label="Cari menu" placeholder="Cari menu favorit…" value={query} onChange={event => setQuery(event.target.value)}/></label><label><span className="sr-only">Urutkan harga</span><select className="field" aria-label="Urutkan harga" value={sort} onChange={event => setSort(event.target.value)}><option value="featured">Pilihan kami</option><option value="low">Harga terendah</option><option value="high">Harga tertinggi</option></select></label></div>
    <div className="filter-row" aria-label="Filter kategori"><button className="filter-chip" aria-pressed={category === "all"} onClick={() => setCategory("all")}>Semua menu</button>{categories.map(item => <button key={item.id} className="filter-chip" aria-pressed={category === item.id} onClick={() => setCategory(item.id)}>{item.name}</button>)}</div>
    {filtered.length ? <div className="grid-cards" style={{ marginTop: 22 }}>{filtered.map(product => <ProductCard key={product.slug} product={product} whatsapp={whatsapp}/>)}</div> : <div style={{ padding: "60px 20px", textAlign: "center", color: "var(--muted)" }}><p className="serif" style={{ color: "var(--forest)", fontSize: 25 }}>Belum ada sajian yang cocok.</p><p style={{ fontSize: 12 }}>Coba kata kunci atau kategori lain.</p><button className="btn btn-outline" onClick={() => { setQuery(""); setCategory("all"); }}>Hapus filter</button></div>}
  </>;
}
