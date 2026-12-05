import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { db } from "@/lib/db";
const key=()=>{if(!process.env.AUTH_SECRET||process.env.AUTH_SECRET.length<32)throw new Error("AUTH_SECRET minimal 32 karakter.");return new TextEncoder().encode(process.env.AUTH_SECRET)};
export async function createSession(id:string,role:string){const t=await new SignJWT({role}).setProtectedHeader({alg:"HS256"}).setSubject(id).setIssuedAt().setExpirationTime("8h").sign(key());(await cookies()).set("shafata_session",t,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:28800});}
export async function clearSession(){(await cookies()).delete("shafata_session");}
export async function getAdmin(){try{const token=(await cookies()).get("shafata_session")?.value;if(!token)return null;const {payload}=await jwtVerify(token,key());if(payload.role!=="ADMIN"||!payload.sub)return null;return await db.admin.findUnique({where:{id:payload.sub},select:{id:true,email:true,name:true,role:true}});}catch{return null;}}
