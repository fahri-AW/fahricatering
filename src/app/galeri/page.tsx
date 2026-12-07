import type { Metadata } from "next";
import Image from "next/image";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Galeri Dokumentasi Catering", description: "Galeri hidangan, prasmanan, nasi box, dan dokumentasi acara Shafata Catering." };

export default async function Galeri({ searchParams }: { searchParams: Promise<{ kategori?: string }> }) {
  const { kategori } = await searchParams;
  const [items, categories] = await Promise.all([
    db.gallery.findMany({ where: { active: true, ...(kategori ? { category: kategori } : {}) }, orderBy: { createdAt: "desc" } }),
    db.gallery.findMany({ where: { active: true }, select: { category: true }, distinct: ["category"] }),
  ]);
  return <main><section className="menu-hero"><div className="wrap"><p className="eyebrow">Inspirasi sajian & suasana</p><h1 className="section-title">Cerita di setiap meja.</h1><p className="muted">Lihat ragam hidangan dan inspirasi untuk momen yang ingin Anda rayakan.</p><div className="gallery-filter"><a className="btn btn-outline" href="/galeri">Semua foto</a>{categories.map(item => <a key={item.category} className="btn btn-outline" href={`/galeri?kategori=${encodeURIComponent(item.category)}`}>{item.category}</a>)}</div></div></section><section className="section"><div className="wrap"><div className="gallery-masonry">{items.map(item => <article className="gallery-shot" key={item.id}><Image src={item.image} alt={item.alt} fill sizes="(max-width:700px) 48vw, 34vw"/><span className="gallery-chip">{item.title}</span></article>)}</div>{!items.length && <div style={{ padding: 55, textAlign: "center" }}><p className="serif" style={{ fontSize: 25, color: "var(--forest)" }}>Galeri sedang disiapkan.</p><p className="muted" style={{ fontSize: 12 }}>Dokumentasi untuk kategori ini belum tersedia.</p></div>}</div></section></main>;
}
