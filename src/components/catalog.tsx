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
    <div className="catalog-panel">
      <div className="catalog-toolbar"><label className="search-control"><Search size={16}/><input className="field" aria-label="Cari menu" placeholder="Cari nasi box, prasmanan, dessert…" value={query} onChange={event => setQuery(event.target.value)}/></label><label className="sort-control"><SlidersHorizontal size={15}/><span className="sr-only">Urutkan harga</span><select className="field" aria-label="Urutkan harga" value={sort} onChange={event => setSort(event.target.value)}><option value="featured">Pilihan Shafata</option><option value="low">Harga terendah</option><option value="high">Harga tertinggi</option></select></label></div>
      <div className="filter-row" aria-label="Filter kategori"><button className="filter-chip" aria-pressed={category === "all"} onClick={() => setCategory("all")}>Semua menu <small>{products.length}</small></button>{categories.map(item => { const count = products.filter(product => product.categoryId === item.id).length; return <button key={item.id} className="filter-chip" aria-pressed={category === item.id} onClick={() => setCategory(item.id)}>{item.name}<small>{count}</small></button>; })}</div>
      <div className="catalog-result" aria-live="polite"><p>Menampilkan <strong>{filtered.length}</strong> dari {products.length} pilihan</p><span>{category === "all" ? "Semua kategori" : categories.find(item => item.id === category)?.name}</span></div>
    </div>
    {filtered.length ? <div className="grid-cards catalog-grid">{filtered.map(product => <ProductCard key={product.slug} product={product} whatsapp={whatsapp}/>)}</div> : <div className="catalog-empty"><span className="catalog-empty-icon"><Search size={22}/></span><p className="serif">Belum ada sajian yang cocok.</p><p>Coba kata kunci atau kategori lain.</p><button className="btn btn-outline" onClick={() => { setQuery(""); setCategory("all"); }}>Tampilkan semua menu</button></div>}
  </>;
}
