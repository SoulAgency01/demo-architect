"use client";

import { m } from "framer-motion";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FFF8DC] pt-32 md:pt-48 px-4 sm:px-8 md:px-16 lg:px-32 pb-32">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-start">
        {/* Left: Luxury Interior Image */}
        <m.div 
          initial={{ y: 40, opacity: 0.01 }} 
          whileInView={{ y: 0, opacity: 1 }} 
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative h-[70vh] lg:h-[80vh] lg:sticky lg:top-32 overflow-hidden"
        >
          <Image 
            src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000" 
            alt="Luxury interior" 
            fill 
            className="object-cover hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]" 
          />
        </m.div>
        
        {/* Right: Founder's Letter */}
        <m.div 
          initial={{ y: 40, opacity: 0.01 }} 
          whileInView={{ y: 0, opacity: 1 }} 
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:pt-16"
        >
          <span className="font-space text-xs uppercase tracking-widest text-[#674846] block mb-6">A Letter from the Founder</span>
          <h1 className="font-space text-5xl md:text-6xl font-bold text-[#2A1D1C] leading-tight mb-12">
            Engineering Spaces That Breathe
          </h1>
          <div className="space-y-8 text-[#2A1D1C] font-inter text-xl leading-relaxed">
            <p>
              Architecture is not merely the art of building. It is the discipline of shaping human experience through the manipulation of space, light, and material. Every structure we create is a dialogue between the aspirations of our clients and the immutable laws of physics.
            </p>
            <p>
              We do not impose our vision upon a site; we listen to what the land whispers. The angle of the sun, the direction of prevailing winds, the quality of soil—these are not constraints but collaborators in the creative process.
            </p>
            <p>
              Our commitment is to permanence. We build not for this decade, but for the next century. When concrete cures and steel settles, what remains is the quiet dignity of a space that serves its inhabitants with grace and precision.
            </p>
            <p className="font-space text-lg italic text-[#674846] pt-8 border-t border-[#2A1D1C]/10">
              — Ar. Vikram Menon, Founder & Principal Architect
            </p>
          </div>
        </m.div>
      </div>
    </div>
  );
}
