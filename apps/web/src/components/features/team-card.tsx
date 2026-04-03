interface TeamCardProps {
  member: {
    name: string;
    role: string;
    image: string | null;
    department: string | null;
    bio: string | null;
    email: string | null;
    expertise: string[];
    linkedinUrl: string | null;
    githubUrl: string | null;
    websiteUrl: string | null;
    cvUrl: string | null;
  };
}

export function TeamCard({ member }: TeamCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card transition-all duration-300 hover:border-sky-300/50 hover:bg-sky-50/40 hover:shadow-xl hover:shadow-sky-100/30 hover:-translate-y-1.5 dark:hover:border-sky-500/30 dark:hover:bg-sky-950/20 dark:hover:shadow-sky-900/20">
      {/* Top gradient accent */}
      <div className="h-1.5 bg-gradient-to-r from-sky-400 via-blue-500 to-sky-400 opacity-60 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="p-6 text-center">
        {/* Avatar */}
        <div className="relative mx-auto h-24 w-24">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-sky-100 to-blue-100 text-3xl font-bold text-brand ring-4 ring-background transition-all duration-300 group-hover:scale-110 group-hover:ring-sky-200/60 dark:from-sky-900/40 dark:to-blue-900/40 dark:group-hover:ring-sky-700/50">
            {member.image ? (
              <img
                src={member.image}
                alt={member.name}
                className="h-full w-full rounded-full object-cover"
              />
            ) : (
              member.name.charAt(0)
            )}
          </div>
          {/* Online indicator */}
          <div className="absolute bottom-0.5 right-0.5 h-4 w-4 rounded-full border-2 border-card bg-success" />
        </div>

        {/* Info */}
        <h3 className="mt-5 text-[16px] font-bold text-foreground">{member.name}</h3>
        <p className="mt-1 text-[13px] font-semibold text-accent">{member.role}</p>
        {member.department && (
          <p className="mt-1 text-[12px] text-muted-foreground">{member.department}</p>
        )}

        {/* Expertise tags */}
        {member.expertise.length > 0 && (
          <div className="mt-4 flex flex-wrap justify-center gap-1.5">
            {member.expertise.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-brand/5 px-2.5 py-0.5 text-[10px] font-semibold text-brand dark:bg-brand/10"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {/* Bio */}
        {member.bio && (
          <p className="mt-4 text-[12px] leading-relaxed text-muted-foreground">{member.bio}</p>
        )}

        {/* Social Links */}
        {(member.linkedinUrl ||
          member.githubUrl ||
          member.websiteUrl ||
          member.cvUrl ||
          member.email) && (
          <div className="mt-5 border-t border-border/40 pt-4">
            <h4 className="mb-3 flex items-center justify-center gap-1.5 text-[12px] font-bold text-foreground">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="text-accent"
              >
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
              </svg>
              Bağlantılar
            </h4>
            <div className="flex flex-col gap-2">
              {member.linkedinUrl && (
                <a
                  href={member.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-[#0A66C2]/20 bg-[#0A66C2]/5 px-3 py-2 text-[12px] font-semibold text-[#0A66C2] transition-all duration-200 hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  LinkedIn Profili
                </a>
              )}
              {member.websiteUrl && (
                <a
                  href={member.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-accent/20 bg-accent/5 px-3 py-2 text-[12px] font-semibold text-accent transition-all duration-200 hover:bg-accent hover:text-white hover:border-accent"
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
                    className="shrink-0"
                  >
                    <path d="M15 3h6v6M14 10l6.1-6.1M10 14 3.9 20.1M9 21H3v-6" />
                  </svg>
                  Portföy
                </a>
              )}
              {member.cvUrl && (
                <a
                  href={member.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-cta/20 bg-cta/5 px-3 py-2 text-[12px] font-semibold text-cta transition-all duration-200 hover:bg-cta hover:text-white hover:border-cta"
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
                    className="shrink-0"
                  >
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10 9 9 9 8 9" />
                  </svg>
                  CV
                </a>
              )}
              {member.githubUrl && (
                <a
                  href={member.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-xl border border-foreground/10 bg-foreground/5 px-3 py-2 text-[12px] font-semibold text-foreground transition-all duration-200 hover:bg-foreground hover:text-background hover:border-foreground"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                  </svg>
                  GitHub
                </a>
              )}
              {member.email && (
                <a
                  href={`mailto:${member.email}`}
                  className="flex items-center gap-2 rounded-xl border border-success/20 bg-success/5 px-3 py-2 text-[12px] font-semibold text-success transition-all duration-200 hover:bg-success hover:text-white hover:border-success"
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
                    className="shrink-0"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                  E-posta Gönder
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
