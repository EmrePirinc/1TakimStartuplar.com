"use client";

import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  contentTr: string | null;
  contentEn: string | null;
  excerpt: string | null;
  coverImageUrl: string | null;
  author: string | null;
  published: boolean;
  publishedAt: string | null;
  createdAt: string;
}

export default function BlogDetailPage() {
  const tCommon = useTranslations("Common");
  const locale = useLocale();
  const params = useParams();
  const slug = params.slug as string;

  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/blog")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const found = data.find((p: BlogPost) => p.slug === slug);
          setPost(found ?? null);
        }
      })
      .finally(() => setLoading(false));
  }, [slug]);

  function formatDate(dateStr: string | null) {
    if (!dateStr) return "";
    try {
      return new Date(dateStr).toLocaleDateString(locale === "tr" ? "tr-TR" : "en-US", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } catch {
      return "";
    }
  }

  const content = post ? (locale === "tr" ? post.contentTr : post.contentEn) : null;

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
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
            <path d="m15 18-6-6 6-6" />
          </svg>
          {tCommon("back")}
        </Link>

        {loading ? (
          <p className="mt-16 text-center text-muted-foreground">{tCommon("loading")}</p>
        ) : !post ? (
          <p className="mt-16 text-center text-muted-foreground">{tCommon("no_results")}</p>
        ) : (
          <article className="mt-8">
            {post.coverImageUrl && (
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={post.coverImageUrl}
                  alt={post.title}
                  className="h-64 w-full object-cover sm:h-80"
                />
              </div>
            )}

            <h1 className="mt-8 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {post.title}
            </h1>

            <div className="mt-4 flex items-center gap-3 text-[14px] text-muted-foreground">
              {post.author && <span className="font-medium">{post.author}</span>}
              {post.publishedAt && (
                <>
                  {post.author && <span className="h-4 w-px bg-border" />}
                  <span>{formatDate(post.publishedAt)}</span>
                </>
              )}
            </div>

            {content && (
              <div className="mt-8 text-[15px] leading-relaxed text-foreground whitespace-pre-line">
                {content}
              </div>
            )}
          </article>
        )}
      </div>
    </main>
  );
}
