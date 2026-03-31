# 1TakimStartuplar.com

Sakarya Universitesi ogrenci startup vitrin platformu. Ogrenci takim ve startuplarin kesfedildigi, basvurularin yapildigi, etkinlik ve firsatlarin duyuruldugu topluluk platformudur.

## Teknoloji Yigini

| Katman | Teknoloji |
|---|---|
| Framework | Next.js 15 (App Router, Turbopack) |
| Dil | TypeScript 5.8 |
| Stil | Tailwind CSS v4 + shadcn/ui |
| Veritabani | Neon Postgres + Prisma ORM |
| Kimlik Dogrulama | Auth.js (Google OAuth + Magic Link) |
| Uluslararasilastirma | next-intl v4 (TR / EN) |
| Monorepo | Turborepo + pnpm workspaces |
| Linting / Format | Biome |
| Commit | Husky + commitlint (Conventional Commits) |
| Hata Takibi | Sentry |
| Loglama | Axiom |

## Proje Yapisi

```
1TakimStartuplar.com/
├── apps/
│   └── web/                  # Next.js web uygulamasi
│       ├── src/
│       │   ├── app/[locale]/  # i18n route'lar (TR varsayilan, EN /en/ prefix)
│       │   ├── components/    # UI bilesenleri
│       │   ├── lib/           # Yardimci fonksiyonlar (cn, auth)
│       │   └── i18n/          # next-intl yapilandirmasi
│       ├── messages/          # tr.json + en.json ceviri dosyalari
│       └── public/            # Statik dosyalar
├── packages/
│   ├── auth/                  # Auth.js yapilandirmasi, RBAC
│   ├── db/                    # Prisma schema, repository pattern
│   ├── shared/                # Zod semalari, tipler, sabitler
│   └── ui/                    # Paylasimli UI bilesenleri
├── turbo.json
├── biome.json
└── pnpm-workspace.yaml
```

### Sayfalar

| Route | Aciklama |
|---|---|
| `/` | Ana sayfa |
| `/startuplar` | Startup vitrin listesi |
| `/basvuru` | Startup basvuru formu |
| `/etkinlikler` | Etkinlik takvimi |
| `/blog` | Blog yazilari |
| `/duyurular` | Duyurular |
| `/mentorler` | Mentor listesi |
| `/firsatlar` | Firsatlar ve destek programlari |
| `/takim-bul` | Takim eslesme |
| `/kaynaklar` | Kaynak arsivi |
| `/basari-hikayeleri` | Basari hikayeleri |
| `/hakkimizda` | Hakkimizda |
| `/iletisim` | Iletisim |
| `/admin` | Yonetim paneli |

## Gereksinimler

- **Node.js** >= 22
- **pnpm** >= 10

## Kurulum

```bash
# 1. Repoyu klonla
git clone https://github.com/<kullanici>/1TakimStartuplar.com.git
cd 1TakimStartuplar.com

# 2. Bagimlimliklari yukle
pnpm install

# 3. Ortam degiskenlerini ayarla
cp apps/web/.env.example apps/web/.env
cp packages/db/.env.example packages/db/.env
# .env dosyalarini kendi degerlerinle doldur

# 4. Prisma client olustur
cd packages/db && npx prisma generate && cd ../..

# 5. Veritabani migration'larini calistir
cd packages/db && npx prisma migrate dev && cd ../..

# 6. Gelistirme sunucusunu baslat
pnpm dev
```

Uygulama varsayilan olarak `http://localhost:3000` adresinde calisir.

## Ortam Degiskenleri

### apps/web/.env

| Degisken | Aciklama |
|---|---|
| `DATABASE_URL` | Neon Postgres baglanti URL'i |
| `AUTH_SECRET` | Auth.js secret key |
| `AUTH_GOOGLE_ID` | Google OAuth client ID |
| `AUTH_GOOGLE_SECRET` | Google OAuth client secret |
| `AUTH_RESEND_KEY` | Resend API key (Magic Link e-posta) |
| `NEXT_PUBLIC_SENTRY_DSN` | Sentry DSN |
| `SENTRY_ORG` | Sentry organizasyon slug'i |
| `SENTRY_PROJECT` | Sentry proje adi |
| `SENTRY_AUTH_TOKEN` | Sentry auth token |
| `NEXT_PUBLIC_AXIOM_DATASET` | Axiom dataset adi |
| `NEXT_PUBLIC_AXIOM_TOKEN` | Axiom ingest token |
| `NEXT_PUBLIC_SITE_URL` | Site URL'i (varsayilan: `http://localhost:3000`) |

### packages/db/.env

| Degisken | Aciklama |
|---|---|
| `DATABASE_URL` | Neon Postgres baglanti URL'i |

## Komutlar

```bash
pnpm dev          # Gelistirme sunucusu (Turbopack)
pnpm build        # Production build
pnpm lint         # Biome lint kontrolu
pnpm typecheck    # TypeScript tip kontrolu
pnpm format       # Biome ile kod formatlama
pnpm test         # Testleri calistir
pnpm clean        # Build ciktilerini temizle
```

### Veritabani

```bash
cd packages/db
npx prisma generate     # Prisma client olustur
npx prisma migrate dev  # Migration olustur ve calistir
npx prisma db push      # Schema'yi dogrudan uygula
npx prisma studio       # Gorsel veritabani yoneticisi
```

## Lisans

Bu proje ozel bir projedir. Tum haklari saklidir.
