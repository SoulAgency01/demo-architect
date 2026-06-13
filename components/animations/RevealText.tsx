"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

interface RevealTextProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}

export default function RevealText({ 
  children, 
  delay = 0, 
  duration = 1.2,
  y = 50,
  className = ""
}: RevealTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    gsap.fromTo(
      containerRef.current,
      {
        y: y,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: duration,
        delay: delay,
        ease: "cubic-bezier(0.76, 0, 0.24, 1)",
      }
    );
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className={`reveal-text ${className}`}>
      {children}
    </div>
  );
}
