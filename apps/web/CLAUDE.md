# apps/web CLAUDE.md

Next.js 15 App Router ile olusturulmus web uygulamasi.

## Routing
- [locale]/ altinda tum sayfalar (TR varsayilan, EN /en/ prefix)
- next-intl v4 middleware ile locale routing
- Cevrilmis URL slug'lari: /hakkimizda (TR) = /en/about (EN)

## Bilesenler
- Server Components varsayilan
- "use client" sadece interaktif bolumler icin
- useTranslations() hook ile ceviri, hardcoded string YASAK
- Dark mode: Tailwind dark: variant, inline style YASAK
- cn() helper ile class birlestime

## Auth
- Auth init: src/lib/auth.ts (NextAuth wrapper)
- Route handler: src/app/api/auth/[...nextauth]/route.ts
- Auth config: @1takim/auth/config

## Env
- .env.example'da tum gerekli degiskenler listelenmis
- DATABASE_URL, AUTH_SECRET, Sentry DSN, Axiom vs.
