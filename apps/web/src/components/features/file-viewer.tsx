"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

interface PortfolioFile {
  url: string;
  name: string;
  type: string;
  storagePath?: string;
}

function proxyUrl(url: string, name?: string): string {
  if (url.includes("storage.googleapis.com") || url.includes("firebasestorage")) {
    const base = `/api/portfolio/file?url=${encodeURIComponent(url)}`;
    return name ? `${base}&name=${encodeURIComponent(name)}` : base;
  }
  return url;
}

function downloadName(projectKey: string, fileName: string): string {
  const ext = fileName.includes(".") ? fileName.slice(fileName.lastIndexOf(".")) : "";
  return `${projectKey}${ext}`;
}

function PdfNavigation({
  currentPage,
  numPages,
  onPrev,
  onNext,
  onGoTo,
}: {
  currentPage: number;
  numPages: number;
  onPrev: () => void;
  onNext: () => void;
  onGoTo: (page: number) => void;
}) {
  const [inputValue, setInputValue] = useState(String(currentPage));

  useEffect(() => {
    setInputValue(String(currentPage));
  }, [currentPage]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const page = Number.parseInt(inputValue, 10);
    if (page >= 1 && page <= numPages) {
      onGoTo(page);
    } else {
      setInputValue(String(currentPage));
    }
  }

  return (
    <div className="flex items-center justify-between border-t border-border/60 bg-background/80 px-3 py-2">
      <button
        type="button"
        onClick={onPrev}
        disabled={currentPage <= 1}
        className="rounded-lg px-3 py-1 text-[13px] font-medium text-foreground hover:bg-secondary disabled:opacity-30"
      >
        &larr;
      </button>
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-1 text-[12px] font-medium text-muted-foreground"
      >
        <input
          type="number"
          min={1}
          max={numPages}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onClick={(e) => e.stopPropagation()}
          className="w-12 rounded-md border border-border bg-background px-1.5 py-0.5 text-center text-[12px] text-foreground focus:outline-none focus:ring-1 focus:ring-accent"
        />
        <span>/ {numPages}</span>
      </form>
      <button
        type="button"
        onClick={onNext}
        disabled={currentPage >= numPages}
        className="rounded-lg px-3 py-1 text-[13px] font-medium text-foreground hover:bg-secondary disabled:opacity-30"
      >
        &rarr;
      </button>
    </div>
  );
}

function PdfViewer({ file }: { file: PortfolioFile }) {
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [zoom, setZoom] = useState(0.7);
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(350);

  const baseFullscreenWidth = Math.min(
    typeof window !== "undefined" ? window.innerWidth * 0.6 : 600,
    700,
  );

  useEffect(() => {
    if (containerRef.current) {
      setWidth(containerRef.current.offsetWidth - 2);
    }
  }, []);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (!fullscreen) return;
      if (e.key === "Escape") setFullscreen(false);
      if (e.key === "ArrowLeft") setCurrentPage((p) => Math.max(1, p - 1));
      if (e.key === "ArrowRight") setCurrentPage((p) => Math.min(numPages, p + 1));
      if (e.key === "+" || e.key === "=") setZoom((z) => Math.min(2, z + 0.1));
      if (e.key === "-") setZoom((z) => Math.max(0.3, z - 0.1));
      if (e.key === "F11") {
        e.preventDefault();
        if (document.fullscreenElement) {
          document.exitFullscreen();
        } else {
          document.documentElement.requestFullscreen();
        }
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [fullscreen, numPages]);

  if (error) {
    return (
      <div className="flex h-48 items-center justify-center rounded-xl border border-border/60 bg-secondary text-[13px] text-muted-foreground">
        PDF yüklenemedi
      </div>
    );
  }

  return (
    <>
      <div
        ref={containerRef}
        className="cursor-pointer overflow-hidden rounded-xl border border-border/60 bg-secondary"
        onClick={() => numPages > 0 && setFullscreen(true)}
        onKeyDown={(e) => e.key === "Enter" && numPages > 0 && setFullscreen(true)}
      >
        {loading && (
          <div className="flex h-48 items-center justify-center text-[13px] text-muted-foreground">
            Yükleniyor...
          </div>
        )}
        <Document
          file={proxyUrl(file.url)}
          onLoadSuccess={({ numPages: n }) => {
            setNumPages(n);
            setLoading(false);
          }}
          onLoadError={() => {
            setError(true);
            setLoading(false);
          }}
          className="flex justify-center"
          loading={null}
        >
          <Page pageNumber={currentPage} width={width} />
        </Document>
        {numPages > 0 && (
          <PdfNavigation
            currentPage={currentPage}
            numPages={numPages}
            onPrev={() => setCurrentPage((p) => Math.max(1, p - 1))}
            onNext={() => setCurrentPage((p) => Math.min(numPages, p + 1))}
            onGoTo={(p) => setCurrentPage(p)}
          />
        )}
      </div>

      {/* Fullscreen PDF */}
      {fullscreen && (
        <div
          className="fixed inset-0 z-50 flex h-full w-full flex-col items-center justify-center bg-black/90 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setFullscreen(false);
          }}
          onKeyDown={(e) => e.key === "Escape" && setFullscreen(false)}
        >
          {/* Top bar: close + zoom controls */}
          <div className="absolute top-4 right-4 left-4 z-10 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.3, z - 0.1))}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-[16px] font-bold text-white hover:bg-white/30"
                title="Uzaklaş (-)"
              >
                −
              </button>
              <span className="min-w-[50px] text-center text-[13px] font-medium text-white">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2, z + 0.1))}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-[16px] font-bold text-white hover:bg-white/30"
                title="Yakınlaş (+)"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => {
                  if (document.fullscreenElement) {
                    document.exitFullscreen();
                  } else {
                    document.documentElement.requestFullscreen();
                  }
                }}
                className="ml-1 rounded-full bg-white/20 px-3 py-1.5 text-[12px] font-medium text-white hover:bg-white/30"
                title="Tam Ekran (F11)"
              >
                Tam Ekran
              </button>
            </div>
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-lg text-white hover:bg-white/30"
            >
              &times;
            </button>
          </div>

          <div className="max-h-[85vh] max-w-[95vw] overflow-auto rounded-xl bg-white">
            <Document file={proxyUrl(file.url)} className="flex justify-center" loading={null}>
              <Page pageNumber={currentPage} width={baseFullscreenWidth * zoom} />
            </Document>
          </div>
          <div className="mt-3 rounded-xl bg-black/50 px-1">
            <PdfNavigation
              currentPage={currentPage}
              numPages={numPages}
              onPrev={() => setCurrentPage((p) => Math.max(1, p - 1))}
              onNext={() => setCurrentPage((p) => Math.min(numPages, p + 1))}
              onGoTo={setCurrentPage}
            />
          </div>
        </div>
      )}
    </>
  );
}

function ImageViewer({ file }: { file: PortfolioFile }) {
  const [lightbox, setLightbox] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setLightbox(true)}
        className="block w-full overflow-hidden rounded-xl border border-border/60 bg-secondary transition-all hover:shadow-md"
      >
        <img src={proxyUrl(file.url)} alt={file.name} className="w-full object-contain" />
      </button>
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex h-full w-full items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={() => setLightbox(false)}
          onKeyDown={(e) => e.key === "Escape" && setLightbox(false)}
        >
          <img
            src={proxyUrl(file.url)}
            alt={file.name}
            className="max-h-[90vh] max-w-[90vw] rounded-xl object-contain"
          />
          <button
            type="button"
            onClick={() => setLightbox(false)}
            className="absolute right-4 top-4 rounded-full bg-white/20 px-3 py-1 text-lg text-white hover:bg-white/30"
          >
            &times;
          </button>
        </div>
      )}
    </>
  );
}

function PptxViewer({ file, projectKey }: { file: PortfolioFile; projectKey: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border/60 bg-secondary">
      <div className="flex items-center gap-3 p-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-orange-500"
            aria-hidden="true"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[14px] font-medium text-foreground">{file.name}</p>
          <p className="text-[12px] text-muted-foreground">PowerPoint Sunumu</p>
        </div>
      </div>
      <div className="flex gap-2 border-t border-border/60 px-4 py-3">
        <a
          href={proxyUrl(file.url, downloadName(projectKey, file.name))}
          download={downloadName(projectKey, file.name)}
          className="flex-1 rounded-lg bg-accent px-4 py-2 text-center text-[13px] font-medium text-white transition-all hover:bg-accent/90"
        >
          İndir / Aç
        </a>
      </div>
    </div>
  );
}

export function FileCarousel({
  files,
  isAdmin,
  onDelete,
  projectKey,
}: {
  files: PortfolioFile[];
  isAdmin: boolean;
  onDelete: (fileUrl: string, storagePath?: string) => void;
  projectKey: string;
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi, onSelect]);

  if (files.length === 0) return null;

  if (files.length === 1) {
    const file = files[0];
    if (!file) return null;
    return (
      <div className="relative mt-4">
        <SingleFileViewer file={file} projectKey={projectKey} />
        {isAdmin && (
          <button
            type="button"
            onClick={() => onDelete(file.url, file.storagePath)}
            className="absolute right-2 top-2 z-10 rounded-lg bg-destructive/90 px-2 py-1 text-[11px] font-medium text-white hover:bg-destructive"
          >
            &times;
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="mt-4">
      <div className="overflow-hidden rounded-xl" ref={emblaRef}>
        <div className="flex">
          {files.map((file) => (
            <div key={file.url} className="relative min-w-0 flex-[0_0_100%]">
              <SingleFileViewer file={file} projectKey={projectKey} />
              {isAdmin && (
                <button
                  type="button"
                  onClick={() => onDelete(file.url, file.storagePath)}
                  className="absolute right-2 top-2 z-10 rounded-lg bg-destructive/90 px-2 py-1 text-[11px] font-medium text-white hover:bg-destructive"
                >
                  &times;
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="mt-2 flex items-center justify-between">
        <button
          type="button"
          onClick={() => emblaApi?.scrollPrev()}
          disabled={selectedIndex === 0}
          className="rounded-lg px-3 py-1 text-[13px] font-medium text-foreground hover:bg-secondary disabled:opacity-30"
        >
          &larr;
        </button>
        <div className="flex gap-1.5">
          {scrollSnaps.map((_, i) => (
            <button
              type="button"
              key={`dot-${files[i]?.name ?? i}`}
              onClick={() => emblaApi?.scrollTo(i)}
              className={`h-2 w-2 rounded-full transition-all ${i === selectedIndex ? "bg-accent w-4" : "bg-border"}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => emblaApi?.scrollNext()}
          disabled={selectedIndex === files.length - 1}
          className="rounded-lg px-3 py-1 text-[13px] font-medium text-foreground hover:bg-secondary disabled:opacity-30"
        >
          &rarr;
        </button>
      </div>
    </div>
  );
}

function SingleFileViewer({ file, projectKey }: { file: PortfolioFile; projectKey: string }) {
  const isPdf = file.type === "application/pdf";
  const isPptx =
    file.type.includes("presentation") ||
    file.type.includes("powerpoint") ||
    file.name.endsWith(".pptx") ||
    file.name.endsWith(".ppt");
  const isImage = file.type.startsWith("image/");

  if (isPdf) return <PdfViewer file={file} />;
  if (isPptx) return <PptxViewer file={file} projectKey={projectKey} />;
  if (isImage) return <ImageViewer file={file} />;

  const dlName = downloadName(projectKey, file.name);
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border/60 bg-secondary p-4">
      <p className="text-[13px] text-muted-foreground">{file.name}</p>
      <a
        href={proxyUrl(file.url, dlName)}
        download={dlName}
        className="text-[12px] font-medium text-accent hover:underline"
      >
        İndir
      </a>
    </div>
  );
}
