import Link from "next/link";
import { ArrowUpRight, Instagram, MapPin, UtensilsCrossed } from "lucide-react";
import { waLink } from "@/lib/utils";

const navigation = [["Beranda", "/"], ["Tentang", "/tentang"], ["Menu", "/menu"], ["Galeri", "/galeri"], ["Kontak", "/kontak"]];

export function Navbar({ whatsapp }: { whatsapp: string }) {
  const target = whatsapp ? waLink(whatsapp, "Halo Shafata Catering, saya ingin bertanya mengenai layanan catering.") : "/kontak";
  return <header className="site-header">
    <div className="wrap nav-bar">
      <Link href="/" aria-label="Shafata Catering, beranda" className="brand-lockup">
        <span className="brand-mark"><UtensilsCrossed size={17}/></span>
        <span><strong className="brand-word">shafata</strong><small className="brand-caption">CATERING</small></span>
      </Link>
      <nav className="nav-desktop" aria-label="Navigasi utama">{navigation.map(([name, href]) => <Link className="nav-link" href={href} key={href}>{name}</Link>)}</nav>
      <Link className="btn btn-gold nav-cta" href={target} target={whatsapp ? "_blank" : undefined} rel={whatsapp ? "noreferrer" : undefined}>Konsultasi <ArrowUpRight size={14}/></Link>
    </div>
    <nav className="nav-mobile" aria-label="Navigasi utama mobile">{navigation.map(([name, href]) => <Link key={href} href={href}>{name}</Link>)}</nav>
  </header>;
}

type Setting = { whatsapp: string; address: string; instagram: string; email: string } | null;

export function Footer({ setting }: { setting: Setting }) {
  const whatsapp = setting?.whatsapp || process.env.WHATSAPP_NUMBER || "";
  const orderLink = whatsapp ? waLink(whatsapp, "Halo Shafata Catering, saya ingin memesan.") : "/kontak";
  return <footer className="footer"><div className="wrap">
    <div className="footer-grid">
      <div><Link href="/" className="brand-lockup" style={{ color: "white" }}><span className="brand-mark" style={{ background: "#fff", color: "var(--forest)" }}><UtensilsCrossed size={17}/></span><span><strong className="brand-word">shafata</strong><small className="brand-caption">CATERING</small></span></Link><p style={{ maxWidth: 290, color: "#c4cfc4", lineHeight: 1.8, fontSize: 12, margin: "18px 0" }}>Sajian yang diracik penuh perhatian untuk membuat momen kebersamaan terasa lebih dekat.</p><Link className="btn btn-gold" style={{ minHeight: 42, paddingInline: 15, fontSize: 10 }} href={orderLink} target={whatsapp ? "_blank" : undefined} rel={whatsapp ? "noreferrer" : undefined}>Pesan melalui WhatsApp <ArrowUpRight size={14}/></Link></div>
      <div><b style={{ fontSize: 11, letterSpacing: ".08em" }}>JELAJAHI</b><div className="footer-links">{[["Tentang kami", "/tentang"], ["Menu catering", "/menu"], ["Galeri sajian", "/galeri"], ["Hubungi kami", "/kontak"]].map(([name, href]) => <Link href={href} key={href}>{name}</Link>)}</div></div>
      <div><b style={{ fontSize: 11, letterSpacing: ".08em" }}>LAYANAN</b><div className="footer-links">{["Nasi box", "Prasmanan", "Pernikahan", "Rapat & seminar"].map(name => <Link key={name} href="/menu">{name}</Link>)}</div></div>
      <div><b style={{ fontSize: 11, letterSpacing: ".08em" }}>TEMUKAN KAMI</b><div className="footer-links">{setting?.address && <span style={{ display: "flex", gap: 8, lineHeight: 1.6 }}><MapPin size={14}/>{setting.address}</span>}{setting?.email && <a href={`mailto:${setting.email}`}>{setting.email}</a>}{setting?.instagram && <a href={setting.instagram} target="_blank" rel="noreferrer" style={{ display: "flex", gap: 8, alignItems: "center" }}><Instagram size={14}/>Instagram</a>}<Link href="/admin/login">Masuk admin</Link></div></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Shafata Catering · Dibuat dengan sepenuh hati.</span><span>Hidangan istimewa, momen bermakna.</span></div>
  </div></footer>;
}
