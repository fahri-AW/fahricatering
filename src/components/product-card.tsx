import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { rupiah } from "@/lib/utils";

type Product = { slug: string; name: string; image: string; price: number; unit: string; description: string; category: { name: string } };

export function ProductCard({ product, whatsapp = "" }: { product: Product; whatsapp?: string }) {
  const phone = whatsapp.replace(/\D/g, "");
  const contact = phone ? `https://wa.me/${phone}?text=${encodeURIComponent(`Halo Shafata Catering, saya tertarik dengan ${product.name}.`)}` : "/kontak";
  return <article className="product-card">
    <Link href={`/menu/${product.slug}`} className="product-image"><Image src={product.image} alt={product.name} fill sizes="(max-width:700px) 92vw, 360px"/><span className="product-category">{product.category.name}</span></Link>
    <div className="product-body"><h3 className="product-name"><Link href={`/menu/${product.slug}`}>{product.name}</Link></h3><p className="product-description">{product.description}</p><div className="product-meta"><span className="product-price">{rupiah(product.price)} <small className="product-unit">/{product.unit}</small></span><Link href={`/menu/${product.slug}`} className="product-arrow" aria-label={`Lihat detail ${product.name}`}><ArrowUpRight size={18}/></Link></div><Link href={contact} target={phone ? "_blank" : undefined} rel={phone ? "noreferrer" : undefined} className="btn btn-outline product-ask"><MessageCircle size={14}/> Tanya menu ini</Link></div>
  </article>;
}
