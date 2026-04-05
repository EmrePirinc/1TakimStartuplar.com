"use client";

import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

export function HeroSection() {
  const t = useTranslations("Home");
  const heroRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleMouseMove(e: MouseEvent) {
      if (!heroRef.current || !glowRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      glowRef.current.style.setProperty("--glow-x", `${x}%`);
      glowRef.current.style.setProperty("--glow-y", `${y}%`);
    }

    const el = heroRef.current;
    el?.addEventListener("mousemove", handleMouseMove);
    return () => el?.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section ref={heroRef} className="relative isolate overflow-hidden">
      {/* Layered backgrounds */}
      <div className="absolute inset-0 -z-10 bg-gradient-hero" />
      <div className="absolute inset-0 -z-10 bg-dot-pattern opacity-50" />

      {/* Mouse-following glow */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 [background:radial-gradient(600px_circle_at_var(--glow-x,50%)_var(--glow-y,50%),hsl(217_91%_60%_/_0.08),transparent_50%)] hover:opacity-100"
        style={{ opacity: 1 }}
        aria-hidden="true"
      />

      {/* Floating accent shapes */}
      <div
        className="pointer-events-none absolute -left-32 top-1/4 -z-10 h-[400px] w-[400px] animate-float rounded-full bg-accent/[0.04] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 bottom-1/4 -z-10 h-[350px] w-[350px] rounded-full bg-brand/[0.03] blur-3xl"
        style={{ animation: "float 8s ease-in-out 3s infinite" }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-4 pb-20 pt-20 sm:px-6 sm:pb-28 sm:pt-28 lg:px-8 lg:pb-36 lg:pt-32">
        <div className="mx-auto max-w-3xl text-center">
          {/* Pill badge */}
          <div className="animate-[fadeIn_0.6s_ease-out] mb-8 inline-flex items-center gap-2.5 rounded-full border border-accent/20 bg-accent/[0.06] px-4 py-2 text-[13px] font-medium text-accent backdrop-blur-sm">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Sakarya Üniversitesi Startup Ekosistemi
          </div>

          {/* Logo + Main heading */}
          <span className="animate-[slideUp_0.7s_ease-out] mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl shadow-lg sm:h-24 sm:w-24">
            <img
              src="/images/logo.jpg"
              alt="1TakimStartuplar"
              className="hidden h-20 w-20 rounded-2xl object-contain sm:h-24 sm:w-24 dark:block"
              style={{ filter: "invert(1) hue-rotate(180deg)" }}
            />
            <img
              src="/images/logo.jpg"
              alt="1TakimStartuplar"
              className="block h-20 w-20 rounded-2xl object-contain sm:h-24 sm:w-24 dark:hidden"
            />
          </span>
          <h1 className="animate-[slideUp_0.7s_ease-out] text-[2.75rem] font-extrabold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-gradient-brand">1Takim</span>
            <br className="sm:hidden" /> <span className="text-foreground">Startuplar</span>
          </h1>

          {/* Subtitle */}
          <p className="animate-[slideUp_0.7s_ease-out_0.1s_both] mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg sm:leading-8">
            {t("hero_subtitle")}
          </p>

          {/* CTA buttons */}
          <div className="animate-[slideUp_0.7s_ease-out_0.2s_both] mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            {/* Primary CTA */}
            <Link
              href="/startuplar"
              className="btn-shine group inline-flex h-12 items-center gap-2.5 rounded-2xl bg-brand px-7 text-sm font-semibold text-brand-foreground shadow-lg shadow-brand/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand/20"
            >
              {t("hero_cta_startups")}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>

            {/* Secondary CTA */}
            <Link
              href="/iletisim"
              className="group inline-flex h-12 items-center gap-2 rounded-2xl border border-border bg-background px-7 text-sm font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
            >
              {t("hero_cta_apply")}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-muted-foreground transition-all duration-300 group-hover:text-accent group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                <path d="m6 17 5-5-5-5" />
                <path d="m13 17 5-5-5-5" />
              </svg>
            </Link>
          </div>

          {/* Supporter logos */}
          <div className="animate-[fadeIn_0.8s_ease-out_0.4s_both] mt-16">
            <p className="mb-6 text-[11px] font-medium uppercase tracking-widest text-muted-foreground/60">
              {t("partners")}
            </p>
            <div className="flex items-center justify-center gap-10 sm:gap-14">
              <img
                src="/images/sau-logo.png"
                alt="Sakarya Üniversitesi"
                width={120}
                height={48}
                className="h-auto w-[100px] object-contain opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 sm:w-[120px]"
              />
              <span className="h-10 w-px bg-border/60" />
              <img
                src="/images/ybs-logo.png"
                alt="SAÜ YBS Topluluğu"
                width={120}
                height={48}
                className="h-auto w-[100px] rounded-lg object-contain opacity-60 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 sm:w-[120px]"
              />
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-[13px] text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-accent"
                  aria-hidden="true"
                >
                  <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
                </svg>
                <span className="font-medium">SAU Startup Ekosistemi</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
