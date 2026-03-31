import { Link } from "@/i18n/navigation";

interface EventCardProps {
  event: {
    slug: string;
    title: string;
    descriptionTr: string | null;
    type: string;
    startDate: string | Date;
    endDate: string | Date;
    location: string | null;
    isOnline: boolean;
    capacity: number | null;
    imageUrl: string | null;
  };
}

const typeLabels: Record<string, { tr: string; color: string }> = {
  WORKSHOP: {
    tr: "Workshop",
    color: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
  },
  DEMO_DAY: {
    tr: "Demo Day",
    color: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  },
  MEETUP: {
    tr: "Bulusma",
    color: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  },
  WEBINAR: {
    tr: "Webinar",
    color: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300",
  },
  HACKATHON: {
    tr: "Hackathon",
    color: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
  },
};

export function EventCard({ event }: EventCardProps) {
  const start = new Date(event.startDate);
  const typeInfo = typeLabels[event.type] ?? {
    tr: event.type,
    color: "bg-secondary text-muted-foreground",
  };

  const day = start.getDate();
  const month = start.toLocaleDateString("tr-TR", { month: "short" }).toUpperCase();
  const time = start.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" });

  const isPast = start < new Date();

  return (
    <Link href={`/etkinlikler/${event.slug}` as "/etkinlikler"} className="group block">
      <article
        className={`relative overflow-hidden rounded-2xl border border-border/60 bg-card transition-all duration-300 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 hover:-translate-y-1 ${isPast ? "opacity-70" : ""}`}
      >
        <div className="flex gap-4 p-5">
          {/* Date badge */}
          <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-brand/5 dark:bg-brand/10">
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand">
              {month}
            </span>
            <span className="text-2xl font-extrabold leading-none text-foreground">{day}</span>
          </div>

          {/* Info */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span
                className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${typeInfo.color}`}
              >
                {typeInfo.tr}
              </span>
              {event.isOnline && (
                <span className="rounded-md bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-700 dark:bg-green-900/30 dark:text-green-300">
                  Online
                </span>
              )}
            </div>
            <h3 className="mt-1.5 line-clamp-1 text-base font-semibold text-foreground transition-colors group-hover:text-accent">
              {event.title}
            </h3>
            <div className="mt-1.5 flex items-center gap-3 text-[12px] text-muted-foreground">
              <span className="flex items-center gap-1">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                {time}
              </span>
              {event.location && (
                <span className="flex items-center gap-1 truncate">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {event.location}
                </span>
              )}
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
