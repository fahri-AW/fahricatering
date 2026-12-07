import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Leaf, ShieldCheck, Sparkles } from "lucide-react";

export const metadata: Metadata = { title: "Tentang Kami", description: "Kenali cerita, visi, misi, dan nilai layanan Shafata Catering." };

const values = [[Heart, "Misi kami", "Menghadirkan pengalaman catering yang hangat, praktis, dan dapat diandalkan."], [Sparkles, "Visi kami", "Menjadi teman tepercaya untuk setiap momen kebersamaan dan perayaan."], [Leaf, "Kualitas", "Merawat rasa dengan bahan pilihan dan persiapan yang cermat."], [ShieldCheck, "Kepercayaan", "Memberikan rincian menu, harga, dan komunikasi yang jelas."]];

export default function Tentang() {
  return <main><section className="page-band"><div className="wrap"><p className="eyebrow">Cerita Shafata</p><h1>Kami menyajikan lebih dari sekadar hidangan.</h1><p>Kami menghadirkan kehangatan di meja makan—dengan sajian yang dipikirkan matang, pelayanan tulus, dan kemudahan dalam setiap langkah.</p></div></section>
    <section className="section"><div className="wrap about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(30px,6vw,70px)", alignItems: "center" }}><div className="story-photo"><Image src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=85" alt="Inspirasi suasana dapur profesional" fill sizes="(max-width:700px) 90vw, 50vw"/></div><div><p className="eyebrow">Berangkat dari perhatian</p><h2 className="section-title">Setiap momen layak dirayakan dengan baik.</h2><p className="section-intro">Shafata Catering melayani kebutuhan sajian untuk individu dan keluarga, pernikahan, rapat, acara sekolah, hingga perusahaan. Di balik setiap pesanan ada rencana dan orang-orang yang ingin disambut hangat.</p><p className="section-intro">Karena itu, pilihan menu, komunikasi yang jernih, dan pelayanan sigap menjadi bagian penting dari setiap pengalaman bersama kami.</p><Link href="/menu" className="btn" style={{ marginTop: 13 }}>Kenali menu kami <ArrowRight size={15}/></Link></div></div></section>
    <section className="section section-cream"><div className="wrap"><p className="eyebrow">Apa yang kami perjuangkan</p><h2 className="section-title">Nilai yang menghidupkan setiap sajian.</h2><div className="grid-cards value-grid" style={{ marginTop: 30 }}>{values.map(([Icon, title, desc]: any) => <article key={title} className="value-card"><span className="promise-icon" style={{ background: "var(--cream)", color: "#9b7644" }}><Icon size={19}/></span><h3>{title}</h3><p>{desc}</p></article>)}</div></div></section>
    <section className="section"><div className="wrap closing-panel"><div><p className="eyebrow">Mari berkenalan</p><h2 className="closing-title">Punya momen yang ingin dirayakan?</h2><p className="muted" style={{ fontSize: 12, margin: 0 }}>Ceritakan rencana Anda, kami siap membantu.</p></div><Link href="/kontak" className="btn btn-gold">Hubungi kami <ArrowRight size={15}/></Link></div></section>
  </main>;
}
