import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

interface BlogCardProps {
  post: {
    slug: string;
    title: string;
    excerpt: string | null;
    coverImageUrl: string | null;
    publishedAt: string | Date | null;
    author: {
      name: string | null;
      image: string | null;
    };
  };
}

export function BlogCard({ post }: BlogCardProps) {
  const t = useTranslations("Common");

  const formattedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("tr-TR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <Link href={`/blog/${post.slug}` as "/blog"} className="group block">
      <article className="overflow-hidden rounded-2xl border border-border/60 bg-card transition-all duration-300 hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5 hover:-translate-y-1">
        {/* Cover Image */}
        <div className="aspect-[16/9] overflow-hidden bg-secondary">
          {post.coverImageUrl ? (
            <img
              src={post.coverImageUrl}
              alt={post.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-3xl text-muted-foreground/30">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                <path d="M18 14h-8M15 18h-5" />
              </svg>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="line-clamp-2 text-base font-semibold text-foreground transition-colors group-hover:text-accent">
            {post.title}
          </h3>
          {post.excerpt && (
            <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-muted-foreground">
              {post.excerpt}
            </p>
          )}

          {/* Author + Date */}
          <div className="mt-4 flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary text-[11px] font-bold text-muted-foreground">
              {post.author.image ? (
                <img
                  src={post.author.image}
                  alt=""
                  className="h-full w-full rounded-full object-cover"
                />
              ) : (
                (post.author.name?.charAt(0) ?? "?")
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="truncate text-[12px] font-medium text-foreground">{post.author.name}</p>
              {formattedDate && (
                <p className="text-[11px] text-muted-foreground">{formattedDate}</p>
              )}
            </div>
            <span className="text-[12px] font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
              {t("read_more")}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
