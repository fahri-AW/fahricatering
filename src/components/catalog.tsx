"use client";
import { useMemo, useState } from "react";
import { Carrot, Coffee, CookingPot, Fish, Heart, PackageOpen, PartyPopper, Search, SlidersHorizontal, Utensils, Wine, type LucideIcon } from "lucide-react";
import { ProductCard } from "@/components/product-card";

type Product = React.ComponentProps<typeof ProductCard>["product"] & { categoryId: string };
type Category = { id: string; name: string; slug: string };
const categoryArtwork: Record<string, { description: string; Icon: LucideIcon }> = {
  "nasi-box": { description: "Praktis, lengkap, dan siap dibagikan.", Icon: PackageOpen },
  prasmanan: { description: "Hidangan hangat untuk menjamu bersama.", Icon: CookingPot },
  "snack-box": { description: "Kudapan pilihan untuk jeda acara.", Icon: Coffee },
  "paket-pernikahan": { description: "Sajian istimewa di hari bahagia.", Icon: Heart },
  "paket-acara": { description: "Teman pas untuk rapat hingga gathering.", Icon: PartyPopper },
  "kue-dessert": { description: "Sentuhan manis untuk penutup momen.", Icon: Coffee },
  minuman: { description: "Racikan segar untuk melengkapi hidangan.", Icon: Wine },
  "paket-prasmanan": { description: "Pilihan buffet untuk acara besar.", Icon: CookingPot },
  "paket-catering-harian": { description: "Menu makan praktis sehari-hari.", Icon: Utensils },
  "olahan-ayam": { description: "Aneka olahan ayam berbumbu.", Icon: CookingPot },
  "olahan-daging-sapi": { description: "Lauk sapi kaya rasa dan rempah.", Icon: CookingPot },
  "ikan-seafood": { description: "Pilihan ikan dan hasil laut.", Icon: Fish },
  "lauk-tambahan": { description: "Pelengkap untuk menu utama.", Icon: PackageOpen },
  sayuran: { description: "Sayur dan pelengkap lebih seimbang.", Icon: Carrot },
};

export function Catalog({ products, categories, whatsapp, initialCategory }: { products: Product[]; categories: Category[]; whatsapp?: string; initialCategory?: string }) {
  const initial = categories.find(category => category.slug === initialCategory)?.id || "all";
  const [category, setCategory] = useState(initial);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const [page, setPage] = useState(1);
  const filtered = useMemo(() => products.filter(product => (category === "all" || product.categoryId === category) && `${product.name} ${product.description} ${product.category.name} ${product.contents.join(" ")}`.toLocaleLowerCase("id-ID").includes(query.trim().toLocaleLowerCase("id-ID"))).sort((a, b) => sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : 0), [products, category, query, sort]);
  const pageSize = 12;
  const pageCount = Math.max(1,Math.ceil(filtered.length/pageSize));
  const currentPage = Math.min(page,pageCount);
  const pageProducts = filtered.slice((currentPage-1)*pageSize,currentPage*pageSize);
  const selectCategory = (value:string) => { setCategory(value); setPage(1); };
  return <>
    <div className="catalog-panel">
      <div className="catalog-toolbar"><label className="search-control"><Search size={16}/><input className="field" aria-label="Cari menu" placeholder="Cari nasi box, lauk, dessert…" value={query} onChange={event => {setQuery(event.target.value);setPage(1);}}/></label><label className="sort-control"><SlidersHorizontal size={15}/><span className="sr-only">Urutkan harga</span><select className="field" aria-label="Urutkan harga" value={sort} onChange={event => {setSort(event.target.value);setPage(1);}}><option value="featured">Pilihan Shafata</option><option value="low">Harga terendah</option><option value="high">Harga tertinggi</option></select></label></div>
      <div className="category-browser" aria-label="Jelajahi kategori"><button className="category-choice" aria-pressed={category === "all"} onClick={() => selectCategory("all")}><span className="category-choice-icon"><Utensils size={18}/></span><span className="category-choice-copy"><strong>Semua menu</strong><small>Jelajahi semua pilihan</small></span><span className="category-choice-count">{products.length}</span></button>{categories.map(item => { const count = products.filter(product => product.categoryId === item.id).length; const art = categoryArtwork[item.slug] ?? { description: "Pilihan sajian untuk momen Anda.", Icon: Utensils }; const Icon = art.Icon; return <button key={item.id} className="category-choice" aria-pressed={category === item.id} onClick={() => selectCategory(item.id)}><span className="category-choice-icon"><Icon size={18}/></span><span className="category-choice-copy"><strong>{item.name}</strong><small>{art.description}</small></span><span className="category-choice-count">{count}</span></button>; })}</div>
      <div className="catalog-result" aria-live="polite"><p>Menampilkan <strong>{filtered.length?((currentPage-1)*pageSize+1):0}–{Math.min(currentPage*pageSize,filtered.length)}</strong> dari {filtered.length} menu</p><span>{category === "all" ? "Semua kategori" : categories.find(item => item.id === category)?.name}</span></div>
    </div>
    {filtered.length ? <><div className="grid-cards catalog-grid">{pageProducts.map(product => <ProductCard key={product.slug} product={product} whatsapp={whatsapp}/>)}</div>{pageCount>1&&<nav className="catalog-pagination" aria-label="Halaman menu"><button className="pagination-button" disabled={currentPage===1} onClick={()=>setPage(currentPage-1)}>Sebelumnya</button><span>Halaman <strong>{currentPage}</strong> dari {pageCount}</span><button className="pagination-button" disabled={currentPage===pageCount} onClick={()=>setPage(currentPage+1)}>Berikutnya</button></nav>}</> : <div className="catalog-empty"><span className="catalog-empty-icon"><Search size={22}/></span><p className="serif">Belum ada sajian yang cocok.</p><p>Coba kata kunci atau kategori lain.</p><button className="btn btn-outline" onClick={() => { setQuery(""); selectCategory("all"); }}>Tampilkan semua menu</button></div>}
  </>;
}
