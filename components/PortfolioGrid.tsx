"use client";

import { m } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    title: "The Cliff House",
    category: "Residential",
    location: "Varkala",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
  {
    title: "Serenity Villa",
    category: "Luxury Home",
    location: "Kovalam",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  },
  {
    title: "Azure Retreat",
    category: "Commercial",
    location: "Trivandrum",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200",
  },
  {
    title: "Palm Haven",
    category: "Residential",
    location: "Poovar",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2000",
  },
];

const containerVariants = {
  hidden: { y: 20 },
  visible: {
    y: 0,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { y: 40 },
  visible: {
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.76, 0, 0.24, 1],
    },
  },
};

export default function PortfolioGrid() {
  return (
    <section className="py-32 lg:py-48 px-6 lg:px-8 bg-[#FFF8DC]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <m.div
          initial={{ y: 40 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="mb-20"
        >
          <span className="font-inter text-sm font-medium text-[#674846] tracking-widest uppercase">
            Selected Works
          </span>
          <h2 className="font-space text-4xl md:text-5xl lg:text-6xl font-bold text-[#2A1D1C] mt-4 max-w-3xl">
            Architectural Masterworks
          </h2>
        </m.div>

        {/* Grid */}
        <m.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 gap-8 lg:gap-12"
        >
          {projects.map((project, index) => (
            <m.article
              key={index}
              variants={itemVariants}
              className="group cursor-pointer"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#2A1D1C]/5 group">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  loading="lazy"
                  className="object-cover hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] gpu-accelerate"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Project Info */}
              <div className="mt-6 flex justify-between items-start">
                <div>
                  <h3 className="font-space text-2xl font-bold text-[#2A1D1C] group-hover:text-[#674846] hover:-translate-y-1 hover:scale-105 transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] gpu-accelerate">
                    {project.title}
                  </h3>
                  <p className="font-inter text-[#2A1D1C]/60 mt-1">
                    {project.category}
                  </p>
                </div>
                <span className="font-inter text-sm text-[#674846]/60 tracking-wider">
                  {project.location}
                </span>
              </div>
            </m.article>
          ))}
        </m.div>
      </div>
    </section>
  );
}
