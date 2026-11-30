 "use client";
import Link from "next/link";
import { useState } from "react";
import { Coffee, ShoppingBag, Menu, X, Sun, Moon } from "lucide-react";
import { useCafe } from "./cafe-provider";
export function Header(){
 const {count}=useCafe(); const [open,setOpen]=useState(false); const [dark,setDark]=useState(false);
 const links=[["Home","/"],["Our Story","/#story"],["Menu","/menu"],["Gallery","/#gallery"],["Contact","/#contact"]];
 return <header className="sticky top-0 z-50 border-b border-[#e9dfd2] bg-[#fffdf9]/90 backdrop-blur-xl">
  <div className="container flex h-[76px] items-center justify-between">
   <Link href="/" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-[#3B241C] text-[#F7F0E6]"><Coffee size={19}/></span><span><span className="display block text-[21px] font-bold leading-none">Brew-heart</span><span className="mt-1 block text-[8px] font-bold uppercase tracking-[.27em] text-[#987653]">Cafe · Since 2024</span></span></Link>
   <nav className="hidden items-center gap-8 md:flex">{links.map(([label,href])=><Link key={label} className="nav-link" href={href}>{label}</Link>)}</nav>
   <div className="flex items-center gap-2"><button aria-label="Toggle theme" onClick={()=>setDark(!dark)} className="hidden rounded-full p-2 text-[#76513C] hover:bg-[#F7F0E6] sm:block">{dark?<Sun size={18}/>:<Moon size={18}/>}</button><Link href="/checkout" aria-label="Shopping cart" className="relative rounded-full bg-[#F7F0E6] p-3 text-[#3B241C]"><ShoppingBag size={17}/>{count>0&&<span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#C89B5C] px-1 text-[10px] font-bold text-white">{count}</span>}</Link><button className="rounded-full p-2 md:hidden" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button></div>
  </div>
  {open&&<nav className="border-t border-[#e9dfd2] bg-[#fffdf9] px-6 py-5 md:hidden">{links.map(([label,href])=><Link onClick={()=>setOpen(false)} key={label} className="block py-3 text-xs font-bold uppercase tracking-widest" href={href}>{label}</Link>)}</nav>}
 </header>;
}