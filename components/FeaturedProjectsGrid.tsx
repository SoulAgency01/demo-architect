"use client";

import { m } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "The Pavilion House",
    location: "Trivandrum, Kerala",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    size: "large",
  },
  {
    id: 2,
    title: "Marina Residence",
    location: "Dubai, UAE",
    year: "2023",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80",
    size: "small",
  },
  {
    id: 3,
    title: "Sacred Earth Retreat",
    location: "Rishikesh, India",
    year: "2023",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80",
    size: "small",
  },
  {
    id: 4,
    title: "The Concrete Library",
    location: "Bangalore, India",
    year: "2022",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    size: "large",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const maskVariants = {
  hidden: { scaleX: 1 },
  visible: {
    scaleX: 0,
    transition: {
      duration: 1.2,
      ease: [0.76, 0, 0.24, 1],
    },
  },
};

const imageVariants = {
  hidden: { scale: 1.2, filter: "grayscale(100%)" },
  visible: {
    scale: 1,
    filter: "grayscale(100%)",
    transition: {
      duration: 1.4,
      ease: [0.76, 0, 0.24, 1],
    },
  },
};

export default function FeaturedProjectsGrid() {
  return (
    <section className="py-32 px-6 lg:px-8 bg-cornsilk">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <m.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="mb-20"
        >
          <span className="text-sm font-medium text-rose-ebony tracking-widest uppercase font-inter">
            Selected Works
          </span>
          <h2 className="font-space text-4xl md:text-5xl lg:text-6xl font-bold text-espresso mt-4 max-w-3xl">
            Projects That Define Generations
          </h2>
        </m.div>

        {/* Masonry Grid with Kinetic Masking */}
        <m.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 gap-8 lg:gap-12"
        >
          {projects.map((project, index) => (
            <m.article
              key={project.id}
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1 },
              }}
              className={`group cursor-pointer ${
                project.size === "large" ? "md:col-span-2" : ""
              }`}
            >
              <div className="relative overflow-hidden">
                {/* Image with Grayscale */}
                <m.div
                  variants={imageVariants}
                  className="relative aspect-[16/10] overflow-hidden"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    sizes={project.size === "large" ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
                    loading="lazy"
                  />
                </m.div>

                {/* Kinetic Mask Border Animation */}
                <m.div
                  variants={maskVariants}
                  className="absolute inset-0 border-[12px] border-cornsilk origin-right pointer-events-none"
                  style={{ borderColor: "#FFF8DC" }}
                />

                {/* Corner Accents */}
                <m.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="absolute top-6 left-6 w-12 h-12 border-l-2 border-t-2 border-rose-ebony/30"
                />
                <m.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1, duration: 0.6 }}
                  className="absolute bottom-6 right-6 w-12 h-12 border-r-2 border-b-2 border-rose-ebony/30"
                />
              </div>

              {/* Project Info */}
              <div className="mt-6 flex justify-between items-start">
                <div>
                  <h3 className="font-space text-2xl font-bold text-espresso group-hover:text-rose-ebony transition-colors duration-500">
                    {project.title}
                  </h3>
                  <p className="font-inter text-espresso/60 mt-1">
                    {project.location}
                  </p>
                </div>
                <span className="font-inter text-sm text-rose-ebony/60 tracking-wider">
                  {project.year}
                </span>
              </div>
            </m.article>
          ))}
        </m.div>

        {/* View All Link */}
        <m.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.4 }}
          className="mt-20 text-center"
        >
          <a
            href="/portfolio"
            className="inline-flex items-center gap-3 font-inter text-sm tracking-widest uppercase text-espresso hover:text-rose-ebony transition-colors duration-500 group"
          >
            <span>View Complete Portfolio</span>
            <span className="w-8 h-px bg-espresso group-hover:w-16 group-hover:bg-rose-ebony transition-all duration-500" />
          </a>
        </m.div>
      </div>
    </section>
  );
}
