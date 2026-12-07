import type { Metadata } from "next";
import { Instagram, MapPin, Phone, Mail } from "lucide-react";
import { db } from "@/lib/db";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Kontak Shafata Catering",
  description: "Hubungi Shafata Catering untuk pemesanan, konsultasi menu, dan informasi layanan catering.",
};

export default async function Kontak() {
  const settings = await db.businessSettings.findUnique({ where: { id: "main" } });
  const whatsapp = settings?.whatsapp || process.env.WHATSAPP_NUMBER || "";
  const contacts = [
    settings?.address && { icon: MapPin, label: "Alamat", value: settings.address },
    settings?.phone && { icon: Phone, label: "Telepon", value: settings.phone, href: `tel:${settings.phone}` },
    settings?.email && { icon: Mail, label: "Email", value: settings.email, href: `mailto:${settings.email}` },
    settings?.instagram && { icon: Instagram, label: "Instagram", value: "Instagram Shafata Catering", href: settings.instagram },
  ].filter(Boolean) as { icon: typeof MapPin; label: string; value: string; href?: string }[];

  return (
    <main>
      <section className="page-band"><div className="wrap">
        <p className="eyebrow">Kami siap mendengar</p>
        <h1>Mari mulai percakapan.</h1>
        <p>Ceritakan kebutuhan acara, jumlah tamu, atau pertanyaan Anda. Kami akan membantu menemukan sajian yang tepat.</p>
      </div></section>
      <section className="section"><div className="wrap contact-grid">
        <div>
          <p className="eyebrow">Informasi bisnis</p><h2 className="section-title">Temukan kami.</h2>
          <div className="contact-info">
            {contacts.map(({ icon: Icon, label, value, href }) => {
              const content = <><Icon size={19} aria-hidden="true"/><span><strong>{label}</strong><br/><span className="muted">{value}</span></span></>;
              return href ? <a className="contact-row" key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>{content}</a> : <div className="contact-row" key={label}>{content}</div>;
            })}
            {!contacts.length && <p className="muted">Informasi kontak bisnis akan tampil setelah diatur melalui dashboard admin.</p>}
            {whatsapp && <a className="btn" href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">Chat WhatsApp</a>}
          </div>
          {settings?.mapUrl && <div className="map-frame"><iframe title="Lokasi Shafata Catering di Google Maps" src={settings.mapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></div>}
        </div>
        {whatsapp ? <ContactForm whatsapp={whatsapp}/> : <div className="form-card"><p>Lengkapi nomor WhatsApp Shafata Catering pada dashboard admin agar pertanyaan dapat dikirim.</p></div>}
      </div></section>
    </main>
  );
}
