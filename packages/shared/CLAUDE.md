# packages/shared CLAUDE.md

Web + mobil paylasimli paket. React import'u YASAK!

## Yapi
- types/index.ts — TypeScript arayuzleri (User, Startup, Event, BlogPost vs.)
- schemas/index.ts — Zod validasyon semalari
- constants/index.ts — Sabitler (LOCALES, XP_LEVELS, HEALTH_SCORE_THRESHOLDS)
- enums/index.ts — `as const` pattern ile enumlar (UserRole, StartupStage vs.)
- logger.ts — console.log yerine kullanilacak logger

## Kurallar
- TypeScript enum KULLANMA, `as const` pattern kullan
- React veya Next.js import'u YAPMA — bu paket framework-agnostic
