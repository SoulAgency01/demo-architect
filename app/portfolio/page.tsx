"use client";

import { m } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    title: "The Obsidian Residence",
    location: "Trivandrum",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000",
    size: "large",
  },
  {
    title: "Coastal Minimalist",
    location: "Varkala",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000",
    size: "small",
  },
  {
    title: "Glass House Estate",
    location: "Kovalam",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2000",
    size: "small",
  },
];

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-[#FFF8DC] pt-32 md:pt-48 px-4 sm:px-8 md:px-16 lg:px-32 pb-32">
      <m.h1 
        initial={{ y: 40, opacity: 0.01 }} 
        whileInView={{ y: 0, opacity: 1 }} 
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-5xl sm:text-6xl md:text-8xl font-space text-[#2A1D1C] uppercase tracking-tighter mb-16"
      >
        Portfolio
      </m.h1>
      
      {/* Asymmetric Masonry Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Large left image */}
        <m.div 
          initial={{ y: 40, opacity: 0.01 }} 
          whileInView={{ y: 0, opacity: 1 }} 
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="md:col-span-2 md:row-span-2 relative h-[70vh] md:h-[85vh] overflow-hidden group"
        >
          <Image src={projects[0].image} alt={projects[0].title} fill className="object-cover hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]" />
          <div className="absolute bottom-0 left-0 p-8 bg-gradient-to-t from-black/60 to-transparent w-full">
            <h2 className="font-space text-3xl font-bold text-white">{projects[0].title}</h2>
            <p className="font-inter text-white/80 text-sm uppercase tracking-widest mt-2">{projects[0].location}</p>
          </div>
        </m.div>
        
        {/* Top right */}
        <m.div 
          initial={{ y: 40, opacity: 0.01 }} 
          whileInView={{ y: 0, opacity: 1 }} 
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="relative h-[40vh] md:h-[41vh] overflow-hidden group"
        >
          <Image src={projects[1].image} alt={projects[1].title} fill className="object-cover hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]" />
          <div className="absolute bottom-0 left-0 p-6 bg-gradient-to-t from-black/60 to-transparent w-full">
            <h2 className="font-space text-2xl font-bold text-white">{projects[1].title}</h2>
            <p className="font-inter text-white/80 text-xs uppercase tracking-widest mt-1">{projects[1].location}</p>
          </div>
        </m.div>
        
        {/* Bottom right */}
        <m.div 
          initial={{ y: 40, opacity: 0.01 }} 
          whileInView={{ y: 0, opacity: 1 }} 
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative h-[40vh] md:h-[41vh] overflow-hidden group"
        >
          <Image src={projects[2].image} alt={projects[2].title} fill className="object-cover hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)]" />
          <div className="absolute bottom-0 left-0 p-6 bg-gradient-to-t from-black/60 to-transparent w-full">
            <h2 className="font-space text-2xl font-bold text-white">{projects[2].title}</h2>
            <p className="font-inter text-white/80 text-xs uppercase tracking-widest mt-1">{projects[2].location}</p>
          </div>
        </m.div>
      </div>
    </div>
  );
}
