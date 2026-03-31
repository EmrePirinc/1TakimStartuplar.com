# CLAUDE.md — 1TakimStartuplar.com

## Proje Ozeti
Sakarya Universitesi ogrenci startup vitrin platformu.
Next.js 15 (App Router) + Tailwind v4 + shadcn/ui + Prisma + Neon Postgres.
Turborepo monorepo: apps/web + packages/db, shared, auth, ui.

## Mimari
- apps/web/src/app/[locale]/ — i18n route'lar (TR varsayilan, EN /en/ prefix)
- apps/web/src/components/ — UI bilesenler (theme-provider, cookie-consent vs.)
- apps/web/src/lib/ — yardimci fonksiyonlar (cn, auth)
- apps/web/src/i18n/ — next-intl config (routing, request, navigation)
- apps/web/messages/ — tr.json + en.json ceviri dosyalari
- packages/db/src/repositories/ — Prisma repository pattern
- packages/db/prisma/schema.prisma — veritabani semalari
- packages/shared/src/ — Zod semalari, TypeScript tipleri, sabitler, enumlar
- packages/auth/src/ — Auth.js config, RBAC helpers
- packages/ui/src/ — Paylasimli UI bilesenler (Button vs.)

## Konvansiyonlar
- Named export kullan, default export KULLANMA (Next.js route dosyalari haric)
- cn() helper ile conditional Tailwind class
- Tum DB erisimi packages/db/src/repositories/ uzerinden
- Server Components varsayilan, "use client" sadece interaktif bolumler
- Zod ile tum input sinirlarinda validasyon
- Dosya adlari kebab-case: startup-card.tsx, use-checkout.ts
- Test dosyalari yanyana: startup-card.test.tsx
- Cift dil: tum UI string'ler messages/tr.json + en.json'da
- `as const` pattern kullan, TypeScript enum KULLANMA

## Komutlar
- pnpm dev — gelistirme sunucusu
- pnpm build — production build
- pnpm lint — biome check
- pnpm typecheck — tsc --noEmit
- pnpm format — biome format
- cd packages/db && npx prisma generate — prisma client olustur
- cd packages/db && npx prisma migrate dev — migration calistir

## YAPMA
- any tipi KULLANMA — unknown + daraltma kullan
- Barrel file'lardan ayni modul icinde import YAPMA
- CSS modules KULLANMA — sadece Tailwind
- Credentials auth KULLANMA — OAuth + Magic Link
- Prisma'yi dogrudan component'te cagirma — repository kullan
- console.log birakma — logger kullan
- Hardcoded string KULLANMA — ceviri dosyasina ekle
