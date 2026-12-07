import type { Metadata } from "next";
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
  return <main><section className="menu-hero"><div className="wrap"><p className="eyebrow">Dibuat untuk dibagikan</p><h1 className="section-title">Menu yang punya cerita.</h1><p className="muted">Jelajahi sajian untuk keluarga, pernikahan, rapat, dan perayaan. Pilih paket favorit, lalu sesuaikan jumlah serta kebutuhan acara Anda.</p></div></section><section className="section"><div className="wrap"><Catalog products={products} categories={categories} initialCategory={kategori} whatsapp={setting?.whatsapp || process.env.WHATSAPP_NUMBER || ""}/></div></section></main>;
}
