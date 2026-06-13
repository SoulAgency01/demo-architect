"use client";
import { m } from "framer-motion";

export default function Manifesto() {
  return (
    <section className="w-full py-32 px-6 md:px-16 bg-[#FFF8DC] flex justify-center items-center overflow-hidden">
      <m.div 
        initial={{ y: 50 }} whileInView={{ y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
        className="max-w-5xl text-center flex flex-col gap-8"
      >
        <h2 className="text-3xl md:text-5xl lg:text-7xl font-space uppercase text-[#2A1D1C] leading-tight tracking-tighter hover:-translate-y-1 hover:scale-[1.02] transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] gpu-accelerate cursor-default">
          We do not merely occupy space. <br/> We dictate its rhythm.
        </h2>
        <p className="text-lg md:text-2xl font-inter text-[#2A1D1C]/70 max-w-3xl mx-auto">
          In an era of mass reproduction, we engineer singular masterworks. Every material chosen, every line drawn, is an unapologetic declaration of permanence for Trivandrum&apos;s elite.
        </p>
      </m.div>
    </section>
  );
}
