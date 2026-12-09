import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, MessageCircle, Sparkles } from "lucide-react";
import { rupiah } from "@/lib/utils";

type Product = { slug: string; name: string; image: string; price: number; unit: string; description: string; contents: string[]; featured: boolean; minimumOrder: number; category: { name: string } };

export function ProductCard({ product, whatsapp = "" }: { product: Product; whatsapp?: string }) {
  const phone = whatsapp.replace(/\D/g, "");
  const contact = phone ? `https://wa.me/${phone}?text=${encodeURIComponent(`Halo Shafata Catering, saya tertarik dengan ${product.name}.`)}` : "/kontak";
  return <article className="product-card">
    <Link href={`/menu/${product.slug}`} className="product-image"><Image src={product.image} alt={product.name} fill sizes="(max-width:700px) 92vw, 360px"/><span className="product-category">{product.category.name}</span>{product.featured&&<span className="product-featured"><Sparkles size={12}/> Favorit</span>}<span className="product-image-arrow"><ArrowUpRight size={18}/></span></Link>
    <div className="product-body"><div className="product-title-line"><h3 className="product-name"><Link href={`/menu/${product.slug}`}>{product.name}</Link></h3><span className="product-minimum">Min. {product.minimumOrder} {product.unit}</span></div><p className="product-description">{product.description}</p>{product.contents?.length>0&&<ul className="product-contents">{product.contents.slice(0,3).map(item=><li key={item}><Check size={12}/>{item}</li>)}{product.contents.length>3&&<li className="product-more">+{product.contents.length-3} lainnya</li>}</ul>}<div className="product-meta"><span><small className="product-start">Mulai dari</small><strong className="product-price">{rupiah(product.price)}</strong><small className="product-unit">/{product.unit}</small></span><Link href={`/menu/${product.slug}`} className="product-arrow" aria-label={`Lihat detail ${product.name}`}>Lihat detail <ArrowUpRight size={15}/></Link></div><Link href={contact} target={phone ? "_blank" : undefined} rel={phone ? "noreferrer" : undefined} className="btn product-ask"><MessageCircle size={14}/> Pesan menu ini</Link></div>
  </article>;
}
