"use client";

import { useTranslations } from "next-intl";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";

const FileCarousel = dynamic(
  () => import("@/components/features/file-viewer").then((m) => m.FileCarousel),
  { ssr: false },
);

interface PortfolioFile {
  url: string;
  name: string;
  type: string;
  storagePath?: string;
}

const skills = [
  {
    category: "ai",
    items: [
      "Artificial Intelligence",
      "Machine Learning",
      "LLM",
      "Prompt Engineering",
      "Data Science",
      "Data Analysis",
    ],
  },
  { category: "sap", items: ["SAP Business One", "SAP ERP", "SAP Joule AI", "Crystal Reports"] },
  {
    category: "dev",
    items: ["Python", "SQL", "HTML/CSS", "Figma", "Test Automation", "Blockchain"],
  },
  {
    category: "business",
    items: [
      "Project Management",
      "Business Analysis",
      "Scrum",
      "Kanban",
      "ISO 9001",
      "Microsoft Excel",
    ],
  },
] as const;

const experiences = [
  { role: "founder", company: "1 Takım Startuplar", period: "2026.02 –", type: "startup" },
  { role: "hero_consultant", company: "AIFTeam", period: "2026.01 – 2026.02", type: "work" },
  { role: "sap_consultant", company: "AIFTeam", period: "2025.07 – 2026.02", type: "work" },
  { role: "sap_intern", company: "AIFTeam", period: "2025.02 – 2025.06", type: "work" },
  { role: "ai_content", company: "Seratu Medya", period: "2024.07 – 2024.09", type: "work" },
  { role: "packaging", company: "TTT-auto", period: "2023.08 – 2023.10", type: "work" },
  { role: "social_media", company: "TİİBÖT", period: "2022.03 – 2022.06", type: "volunteer" },
] as const;

const projects = [
  { key: "tubitak", tags: ["AI", "Research", "TÜBİTAK"], slidesUrl: null },
  { key: "sap_anadolu", tags: ["SAP B1", "ERP", "Go-Live"], slidesUrl: null },
  { key: "qdms", tags: ["ISO 9001", "Scrum", "QMS"], slidesUrl: null },
  { key: "sma", tags: ["Mobile", "UI/UX", "Social Impact"], slidesUrl: null },
  { key: "uber", tags: ["Business Analysis", "UML", "Wireframe"], slidesUrl: null },
  { key: "epark", tags: ["Blockchain", "AI", "IoT"], slidesUrl: null },
  { key: "1takim", tags: ["Next.js", "AI", "Startup"], slidesUrl: null },
] as const;

const certifications = [
  { name: "SAP Certified – SAP Business One", org: "SAP", year: "2026", featured: true },
  {
    name: "Artificial Intelligence – 2602 Early Release Series",
    org: "SAP",
    year: "2026",
    featured: true,
  },
  {
    name: "Introduction to Large Language Models",
    org: "Google Cloud",
    year: "2026",
    featured: false,
  },
  {
    name: "Insider One AI Weekend Certification",
    org: "Insider One",
    year: "2026",
    featured: false,
  },
  {
    name: "Google Cloud Introduction to Data Engineering",
    org: "IDSA",
    year: "2026",
    featured: false,
  },
  {
    name: "Python ile Programlamaya Giriş DATACAMP'25",
    org: "Boğaziçi Üniversitesi",
    year: "2025",
    featured: false,
  },
  { name: "Querying MS SQL", org: "Miuul", year: "2025", featured: false },
  { name: "Uygulamalarla SQL Öğreniyorum", org: "BTK Akademi", year: "2025", featured: false },
  { name: "SAP Business One Katılım Sertifikası", org: "UpexTech", year: "2025", featured: false },
  { name: "Data Analysis in Excel", org: "DataCamp", year: "2024", featured: false },
  { name: "Time Series Analysis in Python", org: "DataCamp", year: "2024", featured: false },
  {
    name: "Business Analysis and PO with AI Assistance",
    org: "BA-WORKS",
    year: "2024",
    featured: false,
  },
  {
    name: "Veri Ön İşleme",
    org: "T.C. Cumhurbaşkanlığı Dijital Dönüşüm Ofisi",
    year: "2024",
    featured: false,
  },
  {
    name: "Yeni Başlayanlar için BlockChain",
    org: "SAÜ Blockchain Topluluğu",
    year: "2022",
    featured: false,
  },
  {
    name: "Blockchain Okuryazarlığı Farkındalık Eğitimi",
    org: "Habitat Derneği",
    year: "2022",
    featured: false,
  },
];

const events = [
  { name: "CSCON'26 (IEEE Computer Society Congress)", org: "IEEE", year: "2026" },
  {
    name: "Veri Bilimi ve Yapay Zeka Zirvesi Datacamp'2025",
    org: "Boğaziçi Üniversitesi",
    year: "2025",
  },
  { name: "Veri Bilimi Zirvesi Datacamp24", org: "Boğaziçi Üniversitesi", year: "2024" },
  {
    name: "Haliç Üniversitesi Bilişim ve İnovasyon Zirvesi",
    org: "Haliç Üniversitesi",
    year: "2023",
  },
  { name: "Boğaziçi DataCamp'22 Veri Bilimi Zirvesi", org: "Boğaziçi Üniversitesi", year: "2022" },
  {
    name: "How to Start Girişimcilik Zirvesi",
    org: "Boğaziçi Üniversitesi İşletme Kulübü",
    year: "2022",
  },
  { name: "Boğaziçi DataCamp'21 Veri Bilimi Zirvesi", org: "Boğaziçi Üniversitesi", year: "2021" },
];

const esportsAchievements = [
  { key: "turkey_2nd", year: "2021" },
  { key: "super_league", year: "2020" },
  { key: "mvp_champion_1", year: "2020" },
  { key: "mvp_champion_2", year: "2020" },
  { key: "paycell_4", year: "2020" },
  { key: "paycell_tdm_2", year: "2020" },
  { key: "ininal", year: "2020" },
] as const;

export default function PortfolioPage() {
  const t = useTranslations("Portfolio");
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [projectFiles, setProjectFiles] = useState<Record<string, PortfolioFile[]>>({});
  const [uploading, setUploading] = useState<Record<string, boolean>>({});
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [showEvents, setShowEvents] = useState(false);
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});

  const loadFiles = useCallback(async () => {
    try {
      const res = await fetch("/api/portfolio");
      const data = await res.json();
      if (data.files) setProjectFiles(data.files);
    } catch {
      // silent
    }
  }, []);

  useEffect(() => {
    loadFiles();
    fetch("/api/admin/me")
      .then((res) => res.json())
      .then((data) => {
        const role = data.user?.role ?? data.role;
        if (role === "ADMIN" || role === "SUPER_ADMIN") setIsAdmin(true);
      })
      .catch(() => {});
    // Load profile photo from team data
    fetch("/api/team")
      .then((res) => res.json())
      .then((members) => {
        if (Array.isArray(members)) {
          const emre = members.find((m: { id: string }) => m.id === "emre-pirinc");
          if (emre?.image) setPhotoUrl(emre.image);
        }
      })
      .catch(() => {});
  }, [loadFiles]);

  function handlePhotoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) setPhotoUrl(URL.createObjectURL(file));
  }

  async function handleFileUpload(projectKey: string, e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;

    setUploading((prev) => ({ ...prev, [projectKey]: true }));

    for (const file of Array.from(files)) {
      try {
        // Step 1: Get presigned upload URL
        const urlRes = await fetch("/api/portfolio/upload-url", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            projectKey,
            fileName: file.name,
            contentType: file.type,
          }),
        });
        const urlData = await urlRes.json();
        if (!urlRes.ok) continue;

        // Step 2: Upload file directly to Firebase Storage
        const formData = new FormData();
        for (const [key, value] of Object.entries(urlData.uploadUrl.fields)) {
          formData.append(key, value as string);
        }
        formData.append("file", file);
        await fetch(urlData.uploadUrl.url, { method: "POST", body: formData });

        // Step 3: Save metadata to Firestore
        const metaRes = await fetch("/api/portfolio/save-meta", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            projectKey,
            storagePath: urlData.storagePath,
            fileName: file.name,
            contentType: file.type,
          }),
        });
        const metaData = await metaRes.json();
        if (metaData.url) {
          setProjectFiles((prev) => ({
            ...prev,
            [projectKey]: [
              ...(prev[projectKey] ?? []),
              {
                url: metaData.url,
                storagePath: metaData.storagePath,
                name: metaData.name,
                type: metaData.type,
              },
            ],
          }));
        }
      } catch {
        // silent
      }
    }

    setUploading((prev) => ({ ...prev, [projectKey]: false }));
    e.target.value = "";
  }

  async function handleDeleteFile(projectKey: string, fileUrl: string, storagePath?: string) {
    try {
      await fetch("/api/portfolio", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectKey, fileUrl, storagePath }),
      });
      setProjectFiles((prev) => ({
        ...prev,
        [projectKey]: (prev[projectKey] ?? []).filter((f) => f.url !== fileUrl),
      }));
    } catch {
      // silent
    }
  }

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-accent/30 bg-secondary">
            {photoUrl ? (
              <img src={photoUrl} alt="Emre Pirinç" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-3xl font-bold text-accent">
                EP
              </div>
            )}
          </div>
          {isAdmin && (
            <label
              htmlFor="photo-upload"
              className="mt-2 cursor-pointer text-[12px] font-medium text-accent hover:underline"
            >
              {t("upload_photo")}
              <input
                id="photo-upload"
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </label>
          )}

          <h1 className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Emre Pirinc
          </h1>
          <p className="mt-2 text-lg font-medium text-accent">{t("tagline")}</p>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
            {t("bio")}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/hakkimizda"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-[13px] font-medium text-foreground transition-all hover:border-accent/30 hover:shadow-md"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4" />
                <path d="M12 8h.01" />
              </svg>
              {t("about_link")}
            </a>
            <a
              href="/files/emre-pirinc-cv.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-[13px] font-medium text-foreground transition-all hover:border-accent/30 hover:shadow-md"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
              CV
            </a>
            <a
              href="https://github.com/EmrePirinc"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-[13px] font-medium text-foreground transition-all hover:border-accent/30 hover:shadow-md"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
              </svg>
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/emre-pirinc"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-[13px] font-medium text-foreground transition-all hover:border-accent/30 hover:shadow-md"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
            <a
              href="mailto:info@1takimstartuplar.com"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-2 text-[13px] font-medium text-foreground transition-all hover:border-accent/30 hover:shadow-md"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              {t("contact_me")}
            </a>
          </div>
        </div>

        {/* Experience */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            {t("experience_title")}
          </h2>
          <div className="relative mt-8 flex flex-col gap-6">
            {/* Center line — desktop only */}
            <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-border sm:block" />
            {/* Left line — mobile only */}
            <div className="pointer-events-none absolute inset-y-0 left-3 w-px bg-border sm:hidden" />

            {experiences.map((exp, i) => {
              const isEven = i % 2 === 0;
              const dotClass =
                exp.type === "startup"
                  ? "border-cta bg-cta/10"
                  : exp.type === "volunteer"
                    ? "border-green-500 bg-green-500/10"
                    : "border-accent bg-background";

              const card = (
                <div className="rounded-2xl border border-border/60 bg-card p-5 transition-all hover:border-accent/30 hover:shadow-md">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[15px] font-semibold text-foreground">
                      {t(`exp_${exp.role}`)}
                    </h3>
                    <span className="text-[12px] font-medium text-muted-foreground">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-[13px] font-medium text-accent">{exp.company}</p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-muted-foreground">
                    {t(`exp_${exp.role}_desc`)}
                  </p>
                </div>
              );

              const dot = (
                <div
                  className={`relative z-10 h-6 w-6 shrink-0 rounded-full border-2 ${dotClass}`}
                />
              );

              return (
                <div key={exp.role}>
                  {/* Mobile: dot left, card right */}
                  <div className="flex items-start gap-4 sm:hidden">
                    <div className="mt-3.5 shrink-0">{dot}</div>
                    <div className="flex-1">{card}</div>
                  </div>

                  {/* Desktop: alternating grid */}
                  <div className="hidden sm:grid sm:grid-cols-[1fr_2.5rem_1fr] sm:items-start sm:gap-6">
                    <div>{isEven && card}</div>
                    <div className="flex justify-center pt-3.5">{dot}</div>
                    <div>{!isEven && card}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Education */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            {t("education_title")}
          </h2>
          <div className="relative mt-8 flex flex-col gap-6">
            {/* Center line — desktop only */}
            <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-border sm:block" />
            {/* Left line — mobile only */}
            <div className="pointer-events-none absolute inset-y-0 left-3 w-px bg-border sm:hidden" />

            {[
              { key: "sau", period: "2021 – 2025", extra: "GPA: 3.27" },
              { key: "istanbul", period: "2025 – 2027", extra: null },
              { key: "bakircay", period: "2019 – 2021", extra: null },
            ].map(({ key, period, extra }, i) => {
              const isEven = i % 2 === 0;

              const card = (
                <div className="rounded-2xl border border-border/60 bg-card p-5 transition-all hover:border-accent/30 hover:shadow-md">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[15px] font-semibold text-foreground">{t(`edu_${key}`)}</h3>
                    <span className="text-[12px] font-medium text-muted-foreground">{period}</span>
                  </div>
                  <p className="mt-1 text-[13px] text-accent">{t(`edu_${key}_dept`)}</p>
                  {extra && <p className="mt-1 text-[13px] text-muted-foreground">{extra}</p>}
                </div>
              );

              const dot = (
                <div className="relative z-10 h-6 w-6 shrink-0 rounded-full border-2 border-accent bg-background" />
              );

              return (
                <div key={key}>
                  {/* Mobile */}
                  <div className="flex items-start gap-4 sm:hidden">
                    <div className="mt-3.5 shrink-0">{dot}</div>
                    <div className="flex-1">{card}</div>
                  </div>

                  {/* Desktop alternating */}
                  <div className="hidden sm:grid sm:grid-cols-[1fr_2.5rem_1fr] sm:items-start sm:gap-6">
                    <div>{isEven && card}</div>
                    <div className="flex justify-center pt-3.5">{dot}</div>
                    <div>{!isEven && card}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Projects */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            {t("projects_title")}
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {projects.map((project) => {
              const files = projectFiles[project.key] ?? [];
              const isUploading = uploading[project.key] ?? false;

              return (
                <div
                  key={project.key}
                  className="rounded-2xl border border-border/60 bg-card p-6 transition-all duration-200 hover:border-accent/30 hover:shadow-md"
                >
                  <h3 className="text-[15px] font-semibold text-foreground">
                    {t(`proj_${project.key}`)}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                    {t(`proj_${project.key}_desc`)}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-accent/10 px-2 py-0.5 text-[11px] font-medium text-accent"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Google Slides embed */}
                  {project.slidesUrl && (
                    <div className="mt-4 overflow-hidden rounded-xl border border-border/60">
                      <iframe
                        src={project.slidesUrl}
                        title={t(`proj_${project.key}`)}
                        className="h-64 w-full sm:h-80"
                        allowFullScreen
                      />
                    </div>
                  )}

                  {/* Uploaded files viewer */}
                  <FileCarousel
                    files={files}
                    isAdmin={isAdmin}
                    projectKey={project.key}
                    onDelete={(url, path) => handleDeleteFile(project.key, url, path)}
                  />

                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => fileInputRefs.current[project.key]?.click()}
                      disabled={isUploading}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-secondary px-3 py-1.5 text-[12px] font-medium text-muted-foreground transition-all hover:bg-accent/10 hover:text-accent disabled:opacity-50"
                    >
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
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" y1="3" x2="12" y2="15" />
                      </svg>
                      {isUploading ? t("uploading") : t("upload_pdf")}
                    </button>
                  )}
                  <input
                    ref={(el) => {
                      fileInputRefs.current[project.key] = el;
                    }}
                    type="file"
                    accept=".pdf,.pptx,.ppt,image/*"
                    multiple
                    onChange={(e) => handleFileUpload(project.key, e)}
                    className="hidden"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">{t("certs_title")}</h2>

          {/* Featured — SAP official certs */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {certifications
              .filter((c) => c.featured)
              .map((cert) => (
                <div
                  key={cert.name}
                  className="flex items-start gap-4 rounded-2xl border border-accent/40 bg-accent/5 p-5 shadow-sm"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-[12px] font-bold text-accent">
                    {cert.year.slice(2)}
                  </div>
                  <div>
                    <span className="mb-1 inline-block rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
                      {t("certs_official")}
                    </span>
                    <p className="text-[14px] font-semibold text-foreground">{cert.name}</p>
                    <p className="text-[12px] text-muted-foreground">{cert.org}</p>
                  </div>
                </div>
              ))}
          </div>

          {/* Regular certs — show 5 initially */}
          {(() => {
            const regular = certifications.filter((c) => !c.featured);
            const visible = showAllCerts ? regular : regular.slice(0, 5);
            const hidden = regular.length - 5;
            return (
              <div className="mt-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  {visible.map((cert) => (
                    <div
                      key={cert.name}
                      className="flex items-start gap-3 rounded-xl border border-border/60 bg-card p-4"
                    >
                      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-secondary text-[11px] font-bold text-muted-foreground">
                        {cert.year.slice(2)}
                      </div>
                      <div>
                        <p className="text-[13px] font-semibold text-foreground">{cert.name}</p>
                        <p className="text-[12px] text-muted-foreground">{cert.org}</p>
                      </div>
                    </div>
                  ))}
                </div>
                {hidden > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowAllCerts((v) => !v)}
                    className="mt-4 flex items-center gap-1.5 text-[13px] font-medium text-accent hover:underline"
                  >
                    {showAllCerts ? t("certs_show_less") : `${hidden} ${t("certs_show_more")}`}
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
                      className={`transition-transform ${showAllCerts ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                )}
              </div>
            );
          })()}

          {/* Seminars & Events */}
          <div className="mt-8 rounded-2xl border border-border/60 bg-card p-5">
            <button
              type="button"
              onClick={() => setShowEvents((v) => !v)}
              className="flex w-full items-center justify-between gap-2"
            >
              <div className="flex items-center gap-2">
                <span className="text-[15px] font-semibold text-foreground">
                  {t("events_title")}
                </span>
                <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                  {events.length}
                </span>
              </div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`shrink-0 text-muted-foreground transition-transform ${showEvents ? "rotate-180" : ""}`}
                aria-hidden="true"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {showEvents && (
              <div className="mt-4 space-y-2.5 border-t border-border/60 pt-4">
                {events.map((ev) => (
                  <div key={ev.name} className="flex items-start gap-3">
                    <span className="mt-0.5 shrink-0 text-[11px] font-bold text-muted-foreground/60">
                      {ev.year}
                    </span>
                    <div>
                      <p className="text-[13px] font-medium text-foreground">{ev.name}</p>
                      <p className="text-[11px] text-muted-foreground">{ev.org}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* E-Sports */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            {t("esports_title")}
          </h2>
          <p className="mt-2 text-[14px] text-muted-foreground">{t("esports_subtitle")}</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {esportsAchievements.map((achievement) => (
              <div
                key={achievement.key}
                className="rounded-2xl border border-border/60 bg-card p-5 transition-all duration-200 hover:border-accent/30 hover:shadow-md"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cta/10">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-cta"
                      aria-hidden="true"
                    >
                      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
                      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
                      <path d="M4 22h16" />
                      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
                      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
                      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-foreground">
                      {t(`esports_${achievement.key}`)}
                    </p>
                    <p className="text-[12px] text-muted-foreground">{achievement.year}</p>
                  </div>
                </div>
                <p className="mt-2 text-[13px] text-muted-foreground">
                  {t(`esports_${achievement.key}_desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Languages */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            {t("languages_title")}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-border/60 bg-card p-6">
              <h3 className="text-[15px] font-semibold text-foreground">{t("lang_tr")}</h3>
              <p className="mt-1 text-[13px] text-muted-foreground">{t("lang_tr_level")}</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-card p-6">
              <h3 className="text-[15px] font-semibold text-foreground">{t("lang_en")}</h3>
              <p className="mt-1 text-[13px] text-muted-foreground">{t("lang_en_level")}</p>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">{t("skills_title")}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {skills.map((group) => (
              <div key={group.category} className="rounded-2xl border border-border/60 bg-card p-6">
                <h3 className="text-[13px] font-semibold uppercase tracking-wider text-accent">
                  {t(`skill_${group.category}`)}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-secondary px-3 py-1.5 text-[13px] font-medium text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact CTA */}
        <div className="mt-16 rounded-2xl border border-accent/20 bg-accent/5 p-6 text-center sm:p-8">
          <h2 className="text-xl font-bold text-foreground">{t("cta_title")}</h2>
          <p className="mt-2 text-[14px] text-muted-foreground">{t("cta_text")}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-3">
            <a
              href="https://linkedin.com/in/emre-pirinc"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-[13px] font-semibold text-white transition-all hover:bg-accent/90 hover:shadow-lg"
            >
              LinkedIn
            </a>
            <a
              href="mailto:info@1takimstartuplar.com"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-2.5 text-[13px] font-semibold text-foreground transition-all hover:border-accent/30 hover:shadow-md"
            >
              {t("contact_me")}
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
