"use client";
import { m } from "framer-motion";

export default function Marquee() {
  return (
    <div className="w-full bg-[#2A1D1C] py-4 overflow-hidden flex whitespace-nowrap border-y border-[#FFF8DC]/20">
      <m.div 
        animate={{ x: ["0%", "-50%"] }} 
        transition={{ repeat: Infinity, ease: "linear", duration: 15 }}
        className="flex gap-16 pr-16 text-[#FFF8DC] font-space uppercase tracking-widest text-xl md:text-3xl"
      >
        <span>SOUL AGENCY</span> <span>//</span> <span>TRIVANDRUM</span> <span>//</span> <span>SHAPING LEGACY</span> <span>//</span> <span>SOUL AGENCY</span> <span>//</span> <span>TRIVANDRUM</span> <span>//</span> <span>SHAPING LEGACY</span> <span>//</span>
      </m.div>
    </div>
  );
}
