"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollTestPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Parallax effects for sections
    gsap.utils.toArray<HTMLElement>(".scroll-section").forEach((section, i) => {
      gsap.fromTo(
        section,
        {
          y: i % 2 === 0 ? 100 : -100,
          opacity: 0,
          scale: 0.9,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "cubic-bezier(0.76, 0, 0.24, 1)",
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            end: "top 20%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Parallax for images
    gsap.utils.toArray<HTMLElement>(".parallax-image").forEach((image) => {
      gsap.fromTo(
        image,
        {
          y: 0,
        },
        {
          y: -100,
          ease: "none",
          scrollTrigger: {
            trigger: image,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });

    // Fade in for text blocks
    gsap.utils.toArray<HTMLElement>(".fade-text").forEach((text) => {
      gsap.fromTo(
        text,
        {
          y: 50,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "cubic-bezier(0.76, 0, 0.24, 1)",
          scrollTrigger: {
            trigger: text,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    // Scale up for cards
    gsap.utils.toArray<HTMLElement>(".scale-card").forEach((card) => {
      gsap.fromTo(
        card,
        {
          scale: 0.8,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: "cubic-bezier(0.76, 0, 0.24, 1)",
          scrollTrigger: {
            trigger: card,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  }, { scope: containerRef });

  return (
    <main ref={containerRef} className="min-h-[300vh] bg-obsidian">
      {/* Section 1 */}
      <section className="scroll-section min-h-screen flex items-center justify-center px-6">
        <div className="max-w-6xl w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="fade-text">
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Scroll Test
                <span className="block bg-gradient-to-r from-amethyst-400 to-violet-400 bg-clip-text text-transparent">
                  Section One
                </span>
              </h2>
              <p className="text-xl text-gray-400">
                Testing smooth scroll with GSAP ScrollTrigger animations.
                This section fades in and slides up as you scroll.
              </p>
            </div>
            <div className="parallax-image h-96 bg-gradient-to-br from-amethyst-500/20 to-violet-600/20 rounded-2xl border border-amethyst-500/20 flex items-center justify-center">
              <span className="text-6xl">🎯</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 */}
      <section className="scroll-section min-h-screen flex items-center justify-center px-6">
        <div className="max-w-6xl w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="parallax-image h-96 bg-gradient-to-br from-violet-500/20 to-amethyst-600/20 rounded-2xl border border-amethyst-500/20 flex items-center justify-center order-2 md:order-1">
              <span className="text-6xl">⚡</span>
            </div>
            <div className="fade-text order-1 md:order-2">
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Parallax
                <span className="block bg-gradient-to-r from-amethyst-400 to-violet-400 bg-clip-text text-transparent">
                  Effects
                </span>
              </h2>
              <p className="text-xl text-gray-400">
                This image has a parallax effect that moves at a different speed
                than the scroll. Notice how it lags behind as you scroll.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section className="scroll-section min-h-screen flex items-center justify-center px-6">
        <div className="max-w-6xl w-full">
          <div className="text-center mb-12 fade-text">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Scale
              <span className="block bg-gradient-to-r from-amethyst-400 to-violet-400 bg-clip-text text-transparent">
                Animations
              </span>
            </h2>
            <p className="text-xl text-gray-400">
              These cards scale up as they enter the viewport.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="scale-card h-64 bg-gradient-to-br from-amethyst-500/10 to-violet-600/10 rounded-2xl border border-amethyst-500/20 flex items-center justify-center"
              >
                <span className="text-4xl font-bold text-white">Card {i}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4 */}
      <section className="scroll-section min-h-screen flex items-center justify-center px-6">
        <div className="max-w-6xl w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="fade-text">
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
                Performance
                <span className="block bg-gradient-to-r from-amethyst-400 to-violet-400 bg-clip-text text-transparent">
                  Optimized
                </span>
              </h2>
              <p className="text-xl text-gray-400">
                All animations use GSAP's useGSAP hook for proper cleanup and
                memory management. No ghost animations or memory leaks.
              </p>
            </div>
            <div className="parallax-image h-96 bg-gradient-to-br from-amethyst-500/20 to-violet-600/20 rounded-2xl border border-amethyst-500/20 flex items-center justify-center">
              <span className="text-6xl">🚀</span>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 */}
      <section className="scroll-section min-h-screen flex items-center justify-center px-6">
        <div className="max-w-4xl w-full text-center fade-text">
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Scroll Test
            <span className="block bg-gradient-to-r from-amethyst-400 to-violet-400 bg-clip-text text-transparent">
              Complete
            </span>
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            You've reached the end of the scroll test page. All animations are
            powered by GSAP ScrollTrigger with proper cleanup via useGSAP.
          </p>
          <div className="scale-card inline-block">
            <button className="px-8 py-4 bg-amethyst text-white font-medium rounded-lg hover:bg-amethyst-600 transition-colors">
              Back to Home
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
