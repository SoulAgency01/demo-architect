"use client";
import { useState } from "react";
import Link from "next/link";
import { m, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" }, { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" }, { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" }
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <m.header 
        initial={{ y: "-100%" }} animate={{ y: 0 }} transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
        className="fixed top-0 left-0 w-full z-[999999] px-6 py-6 md:px-12 flex justify-between items-center backdrop-blur-xl bg-[#2A1D1C]/60 border-b border-[#FFF8DC]/10"
      >
        <div className="md:hidden font-space font-bold text-[#FFF8DC] tracking-widest uppercase">SOUL</div>
        
        <nav className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-space uppercase tracking-widest text-[#FFF8DC] hover:opacity-70 hover:-translate-y-1 hover:scale-105 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] gpu-accelerate">
              {link.label}
            </Link>
          ))}
        </nav>

        <button onClick={() => setIsOpen(true)} className="md:hidden text-[#FFF8DC] font-space text-sm tracking-widest uppercase hover:-translate-y-1 hover:scale-105 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] gpu-accelerate">MENU</button>
      </m.header>

      <AnimatePresence>
        {isOpen && (
          <m.div 
            initial={{ opacity: 0, y: "-100%" }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: "-100%" }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[9999999] bg-[#2A1D1C] flex flex-col items-center justify-center px-6"
          >
            <button onClick={() => setIsOpen(false)} className="absolute top-8 right-8 text-[#FFF8DC] font-space text-sm tracking-widest uppercase hover:-translate-y-1 hover:scale-105 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] gpu-accelerate">CLOSE</button>
            <div className="flex flex-col gap-8 text-center">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="text-4xl sm:text-5xl font-space uppercase tracking-widest text-[#FFF8DC] hover:opacity-60 hover:-translate-y-1 hover:scale-105 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] gpu-accelerate">
                  {link.label}
                </Link>
              ))}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
