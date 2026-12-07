import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Clock3, HeartHandshake, Leaf, ShieldCheck, Star } from "lucide-react";
import { db } from "@/lib/db";
import { ProductCard } from "@/components/product-card";

const hero = "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1500&q=88";

export default async function Home() {
  const [products, reviews, gallery, settings, categories] = await Promise.all([
    db.product.findMany({ where: { active: true, featured: true }, include: { category: true }, take: 3 }),
    db.testimonial.findMany({ where: { active: true }, take: 3 }),
    db.gallery.findMany({ where: { active: true }, take: 3 }),
    db.businessSettings.findUnique({ where: { id: "main" } }),
    db.category.findMany({ where: { products: { some: { active: true } } }, take: 6 }),
  ]);
  const ld = { "@context": "https://schema.org", "@type": "LocalBusiness", name: "Shafata Catering", description: "Catering berkualitas untuk nasi box, prasmanan, pernikahan, rapat, dan acara keluarga.", servesCuisine: "Indonesian", url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000", ...(settings?.address ? { address: { "@type": "PostalAddress", streetAddress: settings.address, addressCountry: "ID" } } : {}), ...(settings?.phone ? { telephone: settings.phone } : {}), ...(settings?.instagram ? { sameAs: [settings.instagram] } : {}) };
  const promises = [[Leaf, "Bahan pilihan", "Dipersiapkan dengan cermat untuk rasa yang konsisten."], [HeartHandshake, "Pelayanan hangat", "Komunikasi yang ramah dari konsultasi hingga acara."], [Clock3, "Disajikan tepat waktu", "Pengiriman disesuaikan dengan kebutuhan acara."], [ShieldCheck, "Harga transparan", "Rincian paket dan estimasi jelas sejak awal."]];

  return <main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }}/>
    <section className="hero-section"><div className="wrap hero-inner">
      <div className="hero-copy fade-in"><div className="hero-kicker"><i/> Sajian untuk momen bermakna</div><h1 className="hero-title">Hidangan istimewa <em>untuk setiap momen.</em></h1><p className="hero-description">Dari meja keluarga hingga perayaan besar, kami hadirkan sajian penuh perhatian dan pelayanan yang terasa dekat.</p><div className="hero-actions"><Link className="btn btn-gold" href="/pesan">Rencanakan acara <ArrowRight size={15}/></Link><Link className="btn btn-outline" href="/menu">Jelajahi menu <ArrowUpRight size={15}/></Link></div><div className="hero-assurance"><span><Check size={14}/> Menu dapat disesuaikan</span><span><Check size={14}/> Pemesanan mudah</span></div></div>
      <div className="hero-visual fade-in"><div className="hero-photo"><Image src={hero} alt="Sajian segar untuk momen bersama" fill priority sizes="(max-width:700px) 90vw, 48vw"/><span className="hero-caption">SHAFATA · CATERING</span></div><div className="hero-orbit">Untuk setiap<span>momen</span></div><div className="hero-note"><span className="hero-note-mark"><Leaf size={17}/></span><span><strong>Diracik sepenuh hati</strong><small>Rasa rumahan, sambutan istimewa</small></span></div></div>
    </div></section>

    <section className="section section-cream"><div className="wrap"><div className="section-head"><div className="section-head-copy"><p className="eyebrow">Temukan sajian yang pas</p><h2 className="section-title">Satu meja, banyak cerita.</h2><p className="section-intro">Pilihan menu untuk makan bersama, acara keluarga, rapat, hingga hari istimewa Anda.</p></div><Link href="/menu" className="nav-link">Semua pilihan <ArrowUpRight size={15} style={{ verticalAlign: "middle", marginLeft: 5 }}/></Link></div><div className="category-grid">{categories.map((category, index) => <Link key={category.id} href={`/menu?kategori=${category.slug}`} className="category-tile"><span className="category-index">0{index + 1} / SHAFATA</span><span className="category-name">{category.name}<ArrowUpRight className="category-arrow" size={17}/></span></Link>)}</div></div></section>

    <section className="section"><div className="wrap"><div className="section-head"><div className="section-head-copy"><p className="eyebrow">Favorit pelanggan</p><h2 className="section-title">Sajian yang selalu dirindukan.</h2><p className="section-intro">Pilihan andalan kami, dibuat agar setiap suapan terasa istimewa.</p></div><Link href="/menu" className="btn btn-outline">Lihat semua menu <ArrowRight size={15}/></Link></div>{products.length ? <div className="grid-cards">{products.map(product => <ProductCard key={product.id} product={product} whatsapp={settings?.whatsapp || process.env.WHATSAPP_NUMBER || ""}/>)}</div> : <p className="muted">Menu pilihan segera hadir. <Link href="/kontak">Hubungi kami</Link> untuk konsultasi.</p>}</div></section>

    <section className="section promise-section"><div className="wrap promise-grid"><div><p className="eyebrow" style={{ color: "var(--gold-pale)" }}>Lebih dari sekadar hidangan</p><h2 className="promise-title">Perhatian terasa di setiap sajian.</h2><p className="promise-copy">Setiap acara punya cerita dan kebutuhan yang berbeda. Tim kami membantu merencanakan sajian dengan teliti, komunikasi yang jelas, dan pelayanan yang ramah.</p><Link href="/tentang" className="btn btn-outline-light" style={{ marginTop: 18 }}>Kenali Shafata <ArrowRight size={15}/></Link></div><div className="promise-list">{promises.map(([Icon, title, desc]: any) => <div className="promise-item" key={title}><span className="promise-icon"><Icon size={18}/></span><div><strong>{title}</strong><small>{desc}</small></div></div>)}</div></div></section>

    {reviews.length > 0 && <section className="section section-cream"><div className="wrap"><div className="section-head"><div><p className="eyebrow">Cerita dari pelanggan</p><h2 className="section-title">Momen baik, cerita baik.</h2></div></div><div className="grid-cards">{reviews.map(review => <article className="quote-card" key={review.id}><div className="quote-stars">{Array.from({ length: review.rating }, (_, index) => <Star key={index} size={13} fill="currentColor"/>)}</div><p className="quote-text">“{review.quote}”</p><b className="quote-author">{review.name}</b><span className="quote-role">{review.role}</span></article>)}</div></div></section>}

    {gallery.length > 0 && <section className="section"><div className="wrap"><div className="section-head"><div><p className="eyebrow">Inspirasi momen bersama</p><h2 className="section-title">Cerita di setiap meja.</h2></div><Link href="/galeri" className="nav-link">Lihat galeri <ArrowUpRight size={15} style={{ verticalAlign: "middle", marginLeft: 4 }}/></Link></div><div className="gallery-grid">{gallery.map(item => <Link className="gallery-item" href="/galeri" key={item.id}><Image src={item.image} alt={item.alt} fill sizes="(max-width:700px) 48vw, 34vw"/><span className="gallery-label">{item.title}</span></Link>)}</div></div></section>}

    <section style={{ padding: "0 0 clamp(64px,8vw,100px)" }}><div className="wrap closing-panel"><div><p className="eyebrow">Acara berikutnya, lebih istimewa</p><h2 className="closing-title">Mari siapkan hidangannya bersama.</h2><p className="muted" style={{ margin: 0, fontSize: 12 }}>Ceritakan rencana Anda. Kami bantu menemukan sajian yang pas.</p></div><Link className="btn btn-gold" href="/pesan">Mulai pemesanan <ArrowRight size={15}/></Link></div></section>
  </main>;
}
