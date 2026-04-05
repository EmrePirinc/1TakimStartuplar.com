"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

function useCountUp(end: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    started.current = false;
    setCount(0);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && !started.current) {
          started.current = true;
          const startTime = Date.now();
          const tick = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - (1 - progress) ** 3;
            setCount(Math.floor(eased * end));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, duration]);

  return { count, ref };
}

const STAT_KEYS = ["stats_startups", "stats_members", "stats_events", "stats_mentors"] as const;
const STAT_ICONS = ["rocket", "users", "calendar", "star"] as const;

const iconPaths: Record<string, string> = {
  rocket:
    "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09zM12 15l-3-3M22 2l-7.5 7.5M9.5 14.5 8 13M15.5 9.5 14 8M22 2l-1 8-5.5-5.5L22 2zM7 22s4-2 4-8M2 17s2-4 8-4",
  users:
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M12.5 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM20 8v6M23 11h-6",
  calendar:
    "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
};

export function StatsSection() {
  const t = useTranslations("Home");
  const [values, setValues] = useState([0, 0, 0, 0]);

  useEffect(() => {
    fetch("/api/stats")
      .then((r) => r.json())
      .then((data) => {
        setValues([data.startups ?? 0, data.members ?? 0, data.events ?? 0, data.mentors ?? 0]);
      });
  }, []);

  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:gap-8 lg:px-8">
        {STAT_KEYS.map((key, i) => (
          <StatCard
            key={key}
            label={t(key)}
            value={values[i] ?? 0}
            icon={STAT_ICONS[i] ?? "rocket"}
            delay={i * 100}
          />
        ))}
      </div>
    </section>
  );
}

function StatCard({
  label,
  value,
  icon,
  delay,
}: {
  label: string;
  value: number;
  icon: string;
  delay: number;
}) {
  const { count, ref } = useCountUp(value);

  return (
    <div
      ref={ref}
      className="group relative rounded-2xl border border-border/60 bg-card p-6 text-center transition-all duration-300 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 hover:-translate-y-1"
      style={{ animation: `slideUp 0.5s ease-out ${delay}ms both` }}
    >
      {/* Icon */}
      <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/[0.08] text-accent transition-colors group-hover:bg-accent/[0.12]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {iconPaths[icon]
            ?.split("M")
            .filter(Boolean)
            .map((d) => (
              <path key={d.slice(0, 8)} d={`M${d}`} />
            ))}
        </svg>
      </div>

      {/* Number */}
      <span className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        {count}
      </span>

      {/* Label */}
      <p className="mt-1.5 text-[13px] font-medium text-muted-foreground">{label}</p>
    </div>
  );
}
