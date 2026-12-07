import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Clock3 } from "lucide-react";
import { db } from "@/lib/db";
import { rupiah } from "@/lib/utils";
import { BookingForm } from "@/components/booking-form";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await db.product.findUnique({ where: { slug } });
  return product ? { title: product.name, description: product.description, openGraph: { images: [product.image] } } : { title: "Menu tidak ditemukan" };
}

export default async function Detail({ params }: Props) {
  const { slug } = await params;
  const [product, setting, products] = await Promise.all([
    db.product.findUnique({ where: { slug }, include: { category: true } }),
    db.businessSettings.findUnique({ where: { id: "main" } }),
    db.product.findMany({ where: { active: true }, select: { id: true, name: true, price: true, unit: true, minimumOrder: true } }),
  ]);
  if (!product || !product.active) notFound();
  const whatsapp = setting?.whatsapp || process.env.WHATSAPP_NUMBER || "";
  const contact = whatsapp ? `https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`Halo Shafata Catering, saya tertarik dengan ${product.name}.`)}` : "/kontak";

  return <main><div className="wrap detail-crumb"><Link href="/menu">Menu</Link> <span aria-hidden="true">/</span> {product.category.name} <span aria-hidden="true">/</span> {product.name}</div>
    <section className="wrap detail-grid"><div className="detail-photo"><Image src={product.image} alt={product.name} fill priority sizes="(max-width:700px) 92vw, 55vw"/></div><div className="detail-copy"><p className="eyebrow">{product.category.name}</p><h1 className="detail-title">{product.name}</h1><p className="detail-description">{product.description}</p><div className="detail-price">{rupiah(product.price)} <span className="muted" style={{ fontSize: 12, fontWeight: 400 }}>/{product.unit}</span></div><div className="detail-contents"><b style={{ fontSize: 12 }}>Isi paket</b><ul>{product.contents.map(item => <li key={item}><Check size={14}/>{item}</li>)}</ul><p className="muted" style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 11 }}><Clock3 size={14}/> Minimum {product.minimumOrder} {product.unit}</p></div><div className="detail-actions"><Link className="btn btn-gold" href={`/pesan?produk=${product.id}`}>Pesan paket ini <ArrowRight size={15}/></Link><Link className="btn btn-outline" href={contact} target={whatsapp ? "_blank" : undefined} rel={whatsapp ? "noreferrer" : undefined}>Tanya via WhatsApp</Link></div></div></section>
    <section className="section section-cream"><div className="wrap" style={{ maxWidth: 970 }}><div className="section-head"><div><p className="eyebrow">Rencanakan pesanan</p><h2 className="section-title" style={{ fontSize: "clamp(32px,4vw,45px)" }}>Sesuaikan untuk acara Anda.</h2></div></div><BookingForm products={products} initialId={product.id} whatsapp={whatsapp}/></div></section>
  </main>;
}
