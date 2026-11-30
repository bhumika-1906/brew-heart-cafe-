 "use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CartLine, Product } from "@/types";

type CafeContextType = { cart: CartLine[]; add: (p:Product)=>void; update:(id:string,delta:number)=>void; remove:(id:string)=>void; count:number; subtotal:number; toast:string; notify:(s:string)=>void };
const CafeContext = createContext<CafeContextType | null>(null);
export function CafeProvider({children}:{children:React.ReactNode}) {
  const [cart,setCart] = useState<CartLine[]>([]);
  const [toast,setToast] = useState("");
  useEffect(()=>{ try { const saved=localStorage.getItem("brew-heart-cart"); if(saved) setCart(JSON.parse(saved)); } catch {} },[]);
  useEffect(()=>{ localStorage.setItem("brew-heart-cart",JSON.stringify(cart)); },[cart]);
  const notify=(s:string)=>{ setToast(s); window.setTimeout(()=>setToast(""),2200); };
  const add=(p:Product)=>{ setCart(old=>{ const found=old.find(x=>x.product.id===p.id); return found?old.map(x=>x.product.id===p.id?{...x,quantity:x.quantity+1}:x):[...old,{product:p,quantity:1}]; }); notify(`${p.name} added to your bag`); };
  const update=(id:string,delta:number)=>setCart(old=>old.map(x=>x.product.id===id?{...x,quantity:x.quantity+delta}:x).filter(x=>x.quantity>0));
  const remove=(id:string)=>setCart(old=>old.filter(x=>x.product.id!==id));
  const count=cart.reduce((n,x)=>n+x.quantity,0), subtotal=cart.reduce((n,x)=>n+x.product.price*x.quantity,0);
  const value=useMemo(()=>({cart,add,update,remove,count,subtotal,toast,notify}),[cart,count,subtotal,toast]);
  return <CafeContext.Provider value={value}>{children}{toast&&<div className="fixed bottom-5 left-1/2 z-[100] -translate-x-1/2 rounded-full bg-[#3B241C] px-5 py-3 text-xs font-semibold text-white shadow-xl">{toast}</div>}</CafeContext.Provider>;
}
export function useCafe(){ const c=useContext(CafeContext); if(!c) throw new Error("useCafe must be used inside CafeProvider"); return c; }