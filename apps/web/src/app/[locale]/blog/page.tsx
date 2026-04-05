"use client";

import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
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

export default function BlogPage() {
  const t = useTranslations("Blog");
  const tCommon = useTranslations("Common");
  const locale = useLocale();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/blog")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data)) setPosts(data);
      })
      .finally(() => setLoading(false));
  }, []);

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

  return (
    <main className="py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("title")}
          </h1>
          <p className="mt-3 text-[15px] text-muted-foreground">{t("subtitle")}</p>
        </div>

        {loading ? (
          <p className="mt-16 text-center text-muted-foreground">{tCommon("loading")}</p>
        ) : posts.length === 0 ? (
          <p className="mt-16 text-center text-muted-foreground">{t("no_posts")}</p>
        ) : (
          <div className="mt-10 space-y-6">
            {posts.map((post) => {
              const content = locale === "tr" ? post.contentTr : post.contentEn;
              const preview = post.excerpt ?? content?.slice(0, 200) ?? "";

              return (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}` as "/blog"}
                  className="group block rounded-2xl border border-border/60 bg-card overflow-hidden transition-all duration-300 hover:border-accent/30 hover:shadow-lg hover:-translate-y-1"
                >
                  <div className="flex flex-col sm:flex-row">
                    {post.coverImageUrl && (
                      <div className="h-48 w-full shrink-0 sm:h-auto sm:w-56">
                        <img
                          src={post.coverImageUrl}
                          alt={post.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    )}
                    <div className="flex-1 p-6">
                      <h2 className="text-[18px] font-bold text-foreground group-hover:text-accent transition-colors">
                        {post.title}
                      </h2>
                      <div className="mt-2 flex items-center gap-3 text-[12px] text-muted-foreground">
                        {post.author && <span>{post.author}</span>}
                        {post.publishedAt && (
                          <>
                            {post.author && <span className="h-3 w-px bg-border" />}
                            <span>{formatDate(post.publishedAt)}</span>
                          </>
                        )}
                      </div>
                      {preview && (
                        <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground line-clamp-3">
                          {preview}
                        </p>
                      )}
                      <span className="mt-4 inline-block text-[13px] font-semibold text-accent">
                        {tCommon("read_more")} →
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
