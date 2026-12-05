import assert from "node:assert/strict";
import test from "node:test";
import { imageSafe, rupiah, slugify, waLink } from "@/lib/utils";
import { orderSchema, productSchema } from "@/lib/validation";

test("harga memakai format Rupiah Indonesia", () => {
  assert.match(rupiah(125000), /Rp.*125\.000/);
});

test("slug mengubah aksen, spasi, dan tanda baca dengan konsisten", () => {
  assert.equal(slugify("Paket Pernikahan — Elegan!"), "paket-pernikahan-elegan");
});

test("tautan WhatsApp menyusun pesan dan tidak mengarang nomor", () => {
  assert.equal(waLink("+628123456789", "Saya tertarik"), "https://wa.me/628123456789?text=Saya%20tertarik");
  assert.equal(waLink("", "Pertanyaan"), "#kontak");
});

test("gambar membatasi URL ke host yang dikonfigurasi", () => {
  assert.equal(imageSafe("https://images.unsplash.com/photo-example"), true);
  assert.equal(imageSafe("https://images.example.com/photo.jpg"), false);
  assert.equal(imageSafe("//images.unsplash.com/photo.jpg"), false);
});

test("skema pesanan menolak nomor WhatsApp dan tanggal yang tidak valid", () => {
  const valid = { customerName: "Nadia Putri", whatsapp: "+628123456789", address: "Jl. Merdeka nomor 5", eventType: "Pernikahan", eventDate: "2027-05-20T05:00:00.000Z", items: [{ productId: "prod_1", quantity: 50 }] };
  assert.equal(orderSchema.safeParse(valid).success, true);
  assert.equal(orderSchema.safeParse({ ...valid, whatsapp: "hubungi-saya" }).success, false);
  assert.equal(orderSchema.safeParse({ ...valid, eventDate: "bukan tanggal" }).success, false);
  assert.equal(orderSchema.safeParse({ ...valid, items: [] }).success, false);
});

test("skema produk menolak harga nol dan isi paket tanpa teks", () => {
  const valid = { name: "Nasi Box", description: "Menu makan siang", image: "https://images.unsplash.com/box", price: 35000, unit: "porsi", minimumOrder: 10, featured: false, active: true, contents: ["Nasi", "Ayam"], categoryId: "cat_1" };
  assert.equal(productSchema.safeParse(valid).success, true);
  assert.equal(productSchema.safeParse({ ...valid, price: 0 }).success, false);
  assert.equal(productSchema.safeParse({ ...valid, contents: [""] }).success, false);
});
