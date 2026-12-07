export const rupiah=(n:number)=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
export const waLink=(phone:string,message:string)=>phone?`https://wa.me/${phone.replace(/\D/g,"")}?text=${encodeURIComponent(message)}`:"#kontak";
export const slugify=(v:string)=>v.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
export const imageSafe=(v:string)=>/^https:\/\/(images\.unsplash\.com|res\.cloudinary\.com)\//.test(v)||/^\/(?!\/)[a-zA-Z0-9/_.,-]+\.(jpg|jpeg|png|webp|avif)$/i.test(v);
