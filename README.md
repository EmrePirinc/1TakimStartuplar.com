# 🚀 1TakımStartuplar.com

**1TakımStartuplar.com**, Sakarya Üniversitesi ekosistemindeki öğrenci startup'larını, projelerini ve takımlarını bir araya getiren kapsamlı bir vitrin ve topluluk platformudur. 

Bu platform, öğrencilerin girişimlerini sergilemelerine, yeni ekip üyeleri bulmalarına, mentorluk desteği almalarına ve ekosistemdeki fırsatlardan haberdar olmalarına olanak tanır.

---

## ✨ Temel Özellikler

*   **🔍 Startup Vitrini:** SAÜ ekosistemindeki tüm aktif startup'ların detaylı profilleri ve başarı hikayeleri.
*   **🤝 Takım Eşleşme (Co-founder Finder):** Projesine ortak arayanlar veya bir ekibe dahil olmak isteyenler için ilan sistemi.
*   **🎓 Mentor Ağı:** Alanında uzman isimlerle öğrencileri buluşturan randevu ve danışmanlık sistemi.
*   **📅 Etkinlik Takvimi:** Ekosistemdeki workshop, ideathon ve networking etkinliklerinin merkezi takibi.
*   **💼 Fırsat Merkezi:** Yarışmalar, hibe programları ve staj imkanlarının duyurulduğu dinamik bölümler.
*   **🌍 Çok Dilli Destek:** Tam kapsamlı Türkçe ve İngilizce dil desteği (next-intl).
*   **🛡️ Gelişmiş Admin Paneli:** İçerik yönetimi, onay süreçleri ve platform istatistiklerinin takibi.

---

## 🛠️ Teknoloji Yığını

Platform, en modern ve performanslı teknolojiler üzerine **Monorepo** mimarisiyle inşa edilmiştir.

| Katman | Teknoloji |
|---|---|
| **Framework** | [Next.js 15](https://nextjs.org/) (App Router, Turbopack) |
| **Dil** | [TypeScript 5.8](https://www.typescriptlang.org/) |
| **Stil / UI** | [Tailwind CSS v4](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/) |
| **Veritabanı** | [Firebase Firestore](https://firebase.google.com/docs/firestore) & [Prisma](https://www.prisma.io/) (Opsiyonel) |
| **Kimlik Doğrulama** | [Auth.js](https://authjs.dev/) (Google OAuth) |
| **i18n** | [next-intl](https://next-intl-docs.vercel.app/) |
| **Monorepo** | [Turborepo](https://turbo.build/) + pnpm workspaces |
| **Kalite Araçları** | [Biome](https://biomejs.dev/) (Lint & Format), [Husky](https://typicode.github.io/husky/) |
| **İzleme / Log** | [Sentry](https://sentry.io/) & [Axiom](https://axiom.co/) |

---

## 📂 Proje Yapısı

```bash
1TakimStartuplar.com/
├── apps/
│   └── web/                  # Next.js Frontend Uygulaması
│       ├── src/app/[locale]/ # i18n tabanlı App Router yapısı
│       ├── components/       # Modüler UI bileşenleri
│       └── messages/         # TR/EN Çeviri dosyaları
├── packages/
│   ├── auth/                 # Kimlik doğrulama mantığı ve RBAC (Rol Tabanlı Erişim)
│   ├── db/                   # Firebase Admin SDK & Prisma modelleri
│   ├── shared/               # Ortak tipler, Zod şemaları ve yardımcılar
│   └── ui/                   # Paylaşımlı tasarım sistemi bileşenleri
├── turbo.json                # Turborepo konfigürasyonu
└── pnpm-workspace.yaml       # Monorepo çalışma alanı tanımı
```

---

## 🚀 Hızlı Başlangıç

### Gereksinimler
- **Node.js** >= 22
- **pnpm** >= 10

### Kurulum Adımları

1.  **Projeyi Klonlayın:**
    ```bash
    git clone https://github.com/EmrePirinc/1TakimStartuplar.com.git
    cd 1TakimStartuplar.com
    ```

2.  **Bağımlılıkları Yükleyin:**
    ```bash
    pnpm install
    ```

3.  **Ortam Değişkenlerini Ayarlayın:**
    `apps/web/.env.example` dosyasını `.env` olarak kopyalayın ve gerekli anahtarları (Firebase, Google Auth vb.) doldurun.

4.  **Geliştirme Sunucusunu Başlatın:**
    ```bash
    pnpm dev
    ```
    Uygulama `http://localhost:3000` adresinde çalışmaya başlayacaktır.

---

## 📜 Lisans

Bu proje Sakarya Üniversitesi öğrenci ekosistemi için özel olarak geliştirilmiştir. Tüm hakları saklıdır.

---

## 👨‍💻 Geliştirici

**Emre Pirinç** - [@EmrePirinc](https://github.com/EmrePirinc) tarafından geliştirilmektedir.
