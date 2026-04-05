"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";

interface EventItem {
  id: string;
  title: string;
  slug: string;
  descriptionTr: string | null;
  descriptionEn: string | null;
  type: string;
  startDate: string;
  endDate: string;
  location: string | null;
  isOnline: boolean;
  capacity: number | null;
  imageUrl: string | null;
}

const EVENT_TYPES = ["WORKSHOP", "DEMO_DAY", "MEETUP", "WEBINAR", "HACKATHON"] as const;

const TYPE_LABELS: Record<string, Record<string, string>> = {
  tr: {
    WORKSHOP: "Workshop",
    DEMO_DAY: "Demo Day",
    MEETUP: "Buluşma",
    WEBINAR: "Webinar",
    HACKATHON: "Hackathon",
  },
  en: {
    WORKSHOP: "Workshop",
    DEMO_DAY: "Demo Day",
    MEETUP: "Meetup",
    WEBINAR: "Webinar",
    HACKATHON: "Hackathon",
  },
};

const TYPE_COLORS: Record<string, string> = {
  WORKSHOP: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  DEMO_DAY: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  MEETUP: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  WEBINAR: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  HACKATHON: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
};

export default function EventsPage() {
  const t = useTranslations("Events");
  const tCommon = useTranslations("Common");
  const locale = useLocale();

  const [events, setEvents] = useState<EventItem[]>([]);
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const [typeFilter, setTypeFilter] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/events")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setEvents(data);
      })
      .finally(() => setLoading(false));
  }, []);

  const now = new Date();
  const upcoming = events.filter((e) => new Date(e.startDate) >= now);
  const past = events.filter((e) => new Date(e.startDate) < now).reverse();
  const shown = tab === "upcoming" ? upcoming : past;
  const filtered = typeFilter ? shown.filter((e) => e.type === typeFilter) : shown;

  function formatDate(dateStr: string) {
    try {
      return new Date(dateStr).toLocaleDateString(locale === "tr" ? "tr-TR" : "en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateStr;
    }
  }

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("title")}
          </h1>
          <p className="mt-3 text-[15px] text-muted-foreground">{t("subtitle")}</p>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex gap-1 rounded-xl bg-secondary p-1">
          <button
            type="button"
            onClick={() => setTab("upcoming")}
            className={`flex-1 rounded-lg px-4 py-2.5 text-[13px] font-semibold transition-all ${
              tab === "upcoming"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t("upcoming")} ({upcoming.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("past")}
            className={`flex-1 rounded-lg px-4 py-2.5 text-[13px] font-semibold transition-all ${
              tab === "past"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t("past")} ({past.length})
          </button>
        </div>

        {/* Type filter */}
        <div className="mt-4">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="h-10 rounded-xl border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          >
            <option value="">
              {tCommon("filter")}: {tCommon("view_all")}
            </option>
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {TYPE_LABELS[locale]?.[type] ?? type}
              </option>
            ))}
          </select>
        </div>

        {/* Event list */}
        {loading ? (
          <p className="mt-16 text-center text-muted-foreground">{tCommon("loading")}</p>
        ) : filtered.length === 0 ? (
          <p className="mt-16 text-center text-muted-foreground">{t("no_events")}</p>
        ) : (
          <div className="mt-6 space-y-4">
            {filtered.map((event) => {
              const desc = locale === "tr" ? event.descriptionTr : event.descriptionEn;
              const isPast = new Date(event.startDate) < now;

              return (
                <div
                  key={event.id}
                  className={`rounded-2xl border border-border/60 bg-card overflow-hidden transition-all hover:shadow-md ${isPast ? "opacity-70" : ""}`}
                >
                  <div className="flex flex-col sm:flex-row">
                    {/* Image */}
                    {event.imageUrl && (
                      <div className="h-48 w-full shrink-0 sm:h-auto sm:w-48">
                        <img
                          src={event.imageUrl}
                          alt={event.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}

                    {/* Content */}
                    <div className="flex-1 p-6">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${TYPE_COLORS[event.type] ?? "bg-secondary text-foreground"}`}
                        >
                          {TYPE_LABELS[locale]?.[event.type] ?? event.type}
                        </span>
                        {event.isOnline && (
                          <span className="rounded-full bg-success/10 px-2.5 py-0.5 text-[11px] font-semibold text-success">
                            Online
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 text-[16px] font-bold text-foreground">{event.title}</h3>

                      {/* Date */}
                      <div className="mt-2 flex items-center gap-1.5 text-[13px] text-muted-foreground">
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
                          aria-hidden="true"
                        >
                          <rect width="18" height="18" x="3" y="4" rx="2" />
                          <path d="M16 2v4M8 2v4M3 10h18" />
                        </svg>
                        {formatDate(event.startDate)}
                      </div>

                      {/* Location */}
                      {event.location && (
                        <div className="mt-1 flex items-center gap-1.5 text-[13px] text-muted-foreground">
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
                            aria-hidden="true"
                          >
                            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                            <circle cx="12" cy="10" r="3" />
                          </svg>
                          {event.location}
                        </div>
                      )}

                      {/* Capacity */}
                      {event.capacity && (
                        <p className="mt-1 text-[12px] text-muted-foreground">
                          {locale === "tr" ? "Kapasite" : "Capacity"}: {event.capacity}
                        </p>
                      )}

                      {/* Description */}
                      {desc && (
                        <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground line-clamp-2">
                          {desc}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
