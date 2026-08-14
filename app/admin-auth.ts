import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
const COOKIE = "zavelia_admin"; const MAX_AGE = 60 * 60 * 8;
function secret(){const v=process.env.AUTH_SECRET;if(!v||v.length<32)throw new Error("AUTH_SECRET must contain at least 32 characters.");return v;}
function signature(v:string){return createHmac("sha256",secret()).update(v).digest("base64url");}
export function credentialsMatch(email:string,password:string){const ee=process.env.ADMIN_EMAIL?.trim().toLowerCase(),ep=process.env.ADMIN_PASSWORD;if(!ee||!ep||ep.length<12)return false;const a=Buffer.from(`${email.trim().toLowerCase()}\0${password}`),b=Buffer.from(`${ee}\0${ep}`);return a.length===b.length&&timingSafeEqual(a,b);}
export async function createAdminSession(){const expires=Math.floor(Date.now()/1000)+MAX_AGE,payload=`${expires}.${signature(String(expires))}`;(await cookies()).set(COOKIE,payload,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",path:"/",maxAge:MAX_AGE});}
export async function clearAdminSession(){(await cookies()).set(COOKIE,"",{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",path:"/",maxAge:0});}
export async function isAdmin(){const value=(await cookies()).get(COOKIE)?.value;if(!value)return false;const [expires,supplied]=value.split(".");if(!expires||!supplied||Number(expires)<Date.now()/1000)return false;const a=Buffer.from(supplied),b=Buffer.from(signature(expires));return a.length===b.length&&timingSafeEqual(a,b);}
export async function isSameOrigin(request:Request){const origin=request.headers.get("origin"),host=(await headers()).get("host");if(!origin||!host)return false;try{return new URL(origin).host===host}catch{return false}}
