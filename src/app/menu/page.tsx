import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, MessageCircle } from "lucide-react";
import { db } from "@/lib/db";
import { Catalog } from "@/components/catalog";

export const metadata: Metadata = { title: "Menu Catering & Katalog Paket", description: "Jelajahi menu nasi box, prasmanan, snack box, paket pernikahan, dessert, dan minuman Shafata Catering." };

export default async function Menu({ searchParams }: { searchParams: Promise<{ kategori?: string }> }) {
  const [{ kategori }, products, categories, setting] = await Promise.all([
    searchParams,
    db.product.findMany({ where: { active: true }, include: { category: true }, orderBy: { featured: "desc" } }),
    db.category.findMany({ orderBy: { name: "asc" } }),
    db.businessSettings.findUnique({ where: { id: "main" } }),
  ]);
  const whatsapp = setting?.whatsapp || process.env.WHATSAPP_NUMBER || "";
  return <main>
    <section className="menu-hero"><div className="wrap menu-hero-grid">
      <div className="menu-hero-copy"><p className="eyebrow">Dari dapur Shafata, untuk momen Anda</p><h1>Menu yang membuat momen terasa lebih istimewa.</h1><p className="muted">Sajian rumahan pilihan, disiapkan sepenuh hati untuk rapat, kumpul keluarga, hingga hari pernikahan. Temukan paket yang pas, lalu ceritakan kebutuhan acara Anda.</p>
        <div className="menu-hero-actions"><a className="btn" href="#menu-katalog">Jelajahi menu <ArrowDown size={15}/></a><a className="btn btn-outline" href={whatsapp ? `https://wa.me/${whatsapp.replace(/\D/g,"")}?text=${encodeURIComponent("Halo Shafata Catering, saya ingin konsultasi menu.")}` : "/kontak"} target={whatsapp ? "_blank" : undefined} rel={whatsapp ? "noreferrer" : undefined}><MessageCircle size={15}/> Konsultasi menu</a></div>
        <div className="menu-hero-stats"><span><strong>{products.length.toString().padStart(2,"0")}</strong><small>pilihan sajian</small></span><i/><span><strong>{categories.length.toString().padStart(2,"0")}</strong><small>kategori menu</small></span></div>
      </div>
      <div className="menu-hero-visual"><Image src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85" alt="Aneka hidangan segar untuk acara dan keluarga" fill priority sizes="(max-width:700px) 92vw, 48vw"/><div className="menu-hero-stamp"><span>Disiapkan<br/>dengan hati</span><small>SHAFATA CATERING</small></div><div className="menu-hero-note"><span>PILIHAN SHAFATA</span><strong>Rasa yang mengundang kebersamaan</strong></div></div>
    </div></section>
    <section id="menu-katalog" className="section menu-catalog-section"><div className="wrap">
      <div className="catalog-heading"><div><p className="eyebrow">Jelajahi pilihan</p><h2 className="section-title">Temukan sajian untuk acara Anda.</h2></div><p className="muted">Setiap paket bisa dibicarakan kembali agar sesuai dengan jumlah tamu, waktu, dan kebutuhan acara.</p></div>
      <Catalog products={products} categories={categories} initialCategory={kategori} whatsapp={whatsapp}/>
    </div></section>
    <section className="section section-cream menu-custom-cta"><div className="wrap closing-panel"><div><p className="eyebrow">Belum menemukan yang pas?</p><h2 className="closing-title">Menu juga bisa disesuaikan dengan acara Anda.</h2><p className="muted" style={{fontSize:12,margin:0}}>Diskusikan pilihan hidangan, jumlah porsi, dan kebutuhan penyajian bersama tim Shafata.</p></div><a className="btn btn-gold" href={setting?.whatsapp ? `https://wa.me/${setting.whatsapp.replace(/\D/g,"")}?text=${encodeURIComponent("Halo Shafata Catering, saya ingin konsultasi menu untuk acara.")}` : "/kontak"} target={setting?.whatsapp ? "_blank" : undefined} rel={setting?.whatsapp ? "noreferrer" : undefined}>Konsultasi menu</a></div></section>
  </main>;
}
