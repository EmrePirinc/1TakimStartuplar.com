"use client";

import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

interface PortfolioFile {
  url: string;
  name: string;
  type: string;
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
  { key: "tubitak", tags: ["AI", "Research", "TÜBİTAK"] },
  { key: "sap_anadolu", tags: ["SAP B1", "ERP", "Go-Live"] },
  { key: "qdms", tags: ["ISO 9001", "Scrum", "QMS"] },
  { key: "sma", tags: ["Mobile", "UI/UX", "Social Impact"] },
  { key: "uber", tags: ["Business Analysis", "UML", "Wireframe"] },
  { key: "epark", tags: ["Blockchain", "AI", "IoT"] },
  { key: "1takim", tags: ["Next.js", "AI", "Startup"] },
] as const;

const certifications = [
  { name: "SAP Certified – SAP Business One", org: "SAP", year: "2026" },
  { name: "Artificial Intelligence – 2602 Early Release Series", org: "SAP", year: "2026" },
  { name: "Introduction to Large Language Models", org: "Google Cloud", year: "2026" },
  { name: "Insider One AI Weekend Certification", org: "Insider One", year: "2026" },
  { name: "Google Cloud Introduction to Data Engineering", org: "IDSA", year: "2026" },
  { name: "CSCON'26 (IEEE Computer Society Congress)", org: "IEEE", year: "2026" },
  {
    name: "Veri Bilimi ve Yapay Zeka Zirvesi Datacamp'2025",
    org: "Boğaziçi Üniversitesi",
    year: "2025",
  },
  {
    name: "Python ile Programlamaya Giriş DATACAMP'25",
    org: "Boğaziçi Üniversitesi",
    year: "2025",
  },
  { name: "Querying MS SQL", org: "Miuul", year: "2025" },
  { name: "Uygulamalarla SQL Öğreniyorum", org: "BTK Akademi", year: "2025" },
  { name: "SAP Business One Katılım Sertifikası", org: "UpexTech", year: "2025" },
  { name: "Data Analysis in Excel", org: "DataCamp", year: "2024" },
  { name: "Time Series Analysis in Python", org: "DataCamp", year: "2024" },
  { name: "Veri Bilimi Zirvesi Datacamp24", org: "Boğaziçi Üniversitesi", year: "2024" },
  { name: "Business Analysis and PO with AI Assistance", org: "BA-WORKS", year: "2024" },
  {
    name: "Veri Ön İşleme",
    org: "T.C. Cumhurbaşkanlığı Dijital Dönüşüm Ofisi",
    year: "2024",
  },
  {
    name: "Haliç Üniversitesi Bilişim ve İnovasyon Zirvesi",
    org: "Haliç Üniversitesi",
    year: "2023",
  },
  { name: "Yeni Başlayanlar için BlockChain", org: "SAÜ Blockchain Topluluğu", year: "2022" },
  { name: "Boğaziçi DataCamp'22 Veri Bilimi Zirvesi", org: "Boğaziçi Üniversitesi", year: "2022" },
  { name: "Blockchain Okuryazarlığı Farkındalık Eğitimi", org: "Habitat Derneği", year: "2022" },
  {
    name: "How to Start Girişimcilik Zirvesi",
    org: "Boğaziçi Üniversitesi İşletme Kulübü",
    year: "2022",
  },
  { name: "Boğaziçi DataCamp'21 Veri Bilimi Zirvesi", org: "Boğaziçi Üniversitesi", year: "2021" },
] as const;

const esportsAchievements = [
  { key: "turkey_2nd", year: "2021" },
  { key: "super_league", year: "2020" },
  { key: "mvp_champion_1", year: "2020" },
  { key: "mvp_champion_2", year: "2020" },
  { key: "paycell_4", year: "2020" },
  { key: "paycell_tdm_2", year: "2020" },
  { key: "ininal", year: "2020" },
] as const;

function FileViewer({ file }: { file: PortfolioFile }) {
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  const isPdf = file.type === "application/pdf";
  const isPptx =
    file.type.includes("presentation") ||
    file.type.includes("powerpoint") ||
    file.name.endsWith(".pptx") ||
    file.name.endsWith(".ppt");
  const isImage = file.type.startsWith("image/");

  if (isPdf) {
    return (
      <div className="rounded-xl border border-border/60 bg-secondary">
        <Document
          file={file.url}
          onLoadSuccess={({ numPages: n }) => setNumPages(n)}
          className="flex justify-center"
          loading={
            <div className="flex h-48 items-center justify-center text-[13px] text-muted-foreground">
              Loading...
            </div>
          }
        >
          <Page pageNumber={currentPage} width={400} />
        </Document>
        {numPages > 1 && (
          <div className="flex items-center justify-between border-t border-border/60 px-3 py-2">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage <= 1}
              className="rounded-lg px-3 py-1 text-[12px] font-medium text-foreground hover:bg-background disabled:opacity-40"
            >
              &larr;
            </button>
            <span className="text-[12px] text-muted-foreground">
              {currentPage} / {numPages}
            </span>
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(numPages, p + 1))}
              disabled={currentPage >= numPages}
              className="rounded-lg px-3 py-1 text-[12px] font-medium text-foreground hover:bg-background disabled:opacity-40"
            >
              &rarr;
            </button>
          </div>
        )}
      </div>
    );
  }

  if (isPptx) {
    return (
      <div className="rounded-xl border border-border/60 bg-secondary">
        <iframe
          src={`https://docs.google.com/gview?url=${encodeURIComponent(file.url)}&embedded=true`}
          title={file.name}
          className="h-64 w-full rounded-t-xl"
        />
        <div className="border-t border-border/60 px-3 py-2 text-center">
          <span className="text-[12px] text-muted-foreground">{file.name}</span>
        </div>
      </div>
    );
  }

  if (isImage) {
    return (
      <div className="rounded-xl border border-border/60 bg-secondary">
        <img src={file.url} alt={file.name} className="w-full rounded-xl object-contain" />
      </div>
    );
  }

  return null;
}

export default function PortfolioPage() {
  const t = useTranslations("Portfolio");
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [projectFiles, setProjectFiles] = useState<Record<string, PortfolioFile[]>>({});
  const [uploading, setUploading] = useState<Record<string, boolean>>({});
  const [isAdmin, setIsAdmin] = useState(false);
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
        if (data.role === "ADMIN" || data.role === "SUPER_ADMIN") setIsAdmin(true);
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
      const formData = new FormData();
      formData.append("file", file);
      formData.append("projectKey", projectKey);

      try {
        const res = await fetch("/api/portfolio", { method: "POST", body: formData });
        const data = await res.json();
        if (data.url) {
          setProjectFiles((prev) => ({
            ...prev,
            [projectKey]: [
              ...(prev[projectKey] ?? []),
              { url: data.url, name: data.name, type: data.type },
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

  async function handleDeleteFile(projectKey: string, fileUrl: string) {
    try {
      await fetch("/api/portfolio", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectKey, fileUrl }),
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

        {/* AI Vision */}
        <div className="mt-16 rounded-2xl border border-accent/20 bg-accent/5 p-6 sm:p-8">
          <h2 className="text-xl font-bold text-foreground">{t("vision_title")}</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            {t("vision_text")}
          </p>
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

        {/* Experience */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            {t("experience_title")}
          </h2>
          <div className="mt-8 space-y-0">
            {experiences.map((exp, i) => (
              <div key={exp.role} className="relative flex gap-4 pb-8 last:pb-0">
                {i < experiences.length - 1 && (
                  <div className="absolute left-[11px] top-6 h-full w-px bg-border" />
                )}
                <div
                  className={`relative z-10 mt-1.5 h-[22px] w-[22px] shrink-0 rounded-full border-2 ${exp.type === "startup" ? "border-cta bg-cta/10" : exp.type === "volunteer" ? "border-green-500 bg-green-500/10" : "border-accent bg-background"}`}
                />
                <div className="flex-1">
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
              </div>
            ))}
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

                  {/* Uploaded files viewer */}
                  {files.length > 0 && (
                    <div className="mt-4 space-y-3">
                      {files.map((file) => (
                        <div key={file.url} className="relative">
                          <FileViewer file={file} />
                          {isAdmin && (
                            <button
                              type="button"
                              onClick={() => handleDeleteFile(project.key, file.url)}
                              className="absolute right-2 top-2 rounded-lg bg-destructive/90 px-2 py-1 text-[11px] font-medium text-white hover:bg-destructive"
                            >
                              &times;
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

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
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="flex items-start gap-3 rounded-xl border border-border/60 bg-card p-4"
              >
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-[12px] font-bold text-accent">
                  {cert.year.slice(2)}
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-foreground">{cert.name}</p>
                  <p className="text-[12px] text-muted-foreground">{cert.org}</p>
                </div>
              </div>
            ))}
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

        {/* Education */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            {t("education_title")}
          </h2>
          <div className="mt-8 space-y-4">
            <div className="rounded-2xl border border-border/60 bg-card p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[15px] font-semibold text-foreground">{t("edu_sau")}</h3>
                <span className="text-[12px] font-medium text-muted-foreground">2021 – 2025</span>
              </div>
              <p className="mt-1 text-[13px] text-accent">{t("edu_sau_dept")}</p>
              <p className="mt-1 text-[13px] text-muted-foreground">GPA: 3.27</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-card p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[15px] font-semibold text-foreground">{t("edu_istanbul")}</h3>
                <span className="text-[12px] font-medium text-muted-foreground">2025 – 2027</span>
              </div>
              <p className="mt-1 text-[13px] text-accent">{t("edu_istanbul_dept")}</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-card p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[15px] font-semibold text-foreground">{t("edu_bakircay")}</h3>
                <span className="text-[12px] font-medium text-muted-foreground">2019 – 2021</span>
              </div>
              <p className="mt-1 text-[13px] text-accent">{t("edu_bakircay_dept")}</p>
            </div>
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
