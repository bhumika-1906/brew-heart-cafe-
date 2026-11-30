 "use client";
import Image from "next/image";
import { Star, Plus } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/types";
import { useCafe } from "./cafe-provider";
export function ProductCard({product}:{product:Product}){
 const {add}=useCafe();
 return <motion.article layout initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} className="product-card group overflow-hidden rounded-[22px] border border-[#eee4d8] bg-white">
  <div className="relative h-[220px] overflow-hidden bg-[#f0e6d9]"><Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="product-image object-cover"/>{product.tag&&<span className="absolute left-4 top-4 rounded-full bg-[#fffdf9]/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-[#76513C]">{product.tag}</span>}</div>
  <div className="p-5"><div className="flex items-center justify-between gap-2"><span className="text-[9px] font-bold uppercase tracking-[.16em] text-[#9b8067]">{product.category}</span><span className="flex items-center gap-1 text-[11px] font-semibold"><Star size={12} fill="#C89B5C" stroke="#C89B5C"/>{product.rating}</span></div><h3 className="display mt-2 text-[21px] font-semibold">{product.name}</h3><p className="mt-2 min-h-[42px] text-xs leading-5 text-[#88796d]">{product.description}</p><div className="mt-5 flex items-center justify-between"><span className="text-lg font-bold">₹{product.price}</span><button onClick={()=>add(product)} className="flex items-center gap-2 rounded-full bg-[#3B241C] px-4 py-2.5 text-[10px] font-bold uppercase tracking-wider text-white transition hover:-translate-y-0.5 hover:bg-[#76513C]"><Plus size={14}/> Add</button></div></div>
 </motion.article>;
}