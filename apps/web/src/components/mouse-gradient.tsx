"use client";

import { useEffect, useRef } from "react";

export function MouseGradient() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let animationId: number;
    let targetX = 50;
    let targetY = 50;
    let currentX = 50;
    let currentY = 50;

    function animate() {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      if (ref.current) {
        ref.current.style.background = `
          radial-gradient(800px circle at ${currentX}% ${currentY}%, hsl(217 91% 60% / 0.12), transparent 40%),
          radial-gradient(600px circle at ${currentX + 10}% ${currentY - 10}%, hsl(199 89% 48% / 0.08), transparent 40%),
          radial-gradient(400px circle at ${currentX - 5}% ${currentY + 5}%, hsl(222 65% 40% / 0.06), transparent 40%)
        `;
      }
      animationId = requestAnimationFrame(animate);
    }

    function handleMouseMove(e: MouseEvent) {
      targetX = (e.clientX / window.innerWidth) * 100;
      targetY = (e.clientY / window.innerHeight) * 100;
    }

    window.addEventListener("mousemove", handleMouseMove);
    animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return <div ref={ref} className="pointer-events-none fixed inset-0 z-0" aria-hidden="true" />;
}
