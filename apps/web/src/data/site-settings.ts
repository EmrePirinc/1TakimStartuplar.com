import { readFile } from "node:fs/promises";
import { join } from "node:path";

export interface SiteSettings {
  branding: {
    primaryColor: string;
    accentColor: string;
    siteName: string;
    siteDescription: string;
    logoUrl: string | null;
    faviconUrl: string | null;
  };
  homepage: {
    sections: {
      id: string;
      visible: boolean;
      order: number;
      config?: Record<string, unknown>;
    }[];
  };
  social: {
    twitter: string;
    linkedin: string;
    instagram: string;
    github: string;
  };
  seo: {
    metaTitle: string;
    metaDescription: string;
    ogImage: string | null;
  };
  contact: {
    email: string;
    phone: string;
  };
}

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const raw = await readFile(join(process.cwd(), "src/data/site-settings.json"), "utf-8");
    return JSON.parse(raw);
  } catch {
    return defaultSettings;
  }
}

const defaultSettings: SiteSettings = {
  branding: {
    primaryColor: "#1e3a8a",
    accentColor: "#3b82f6",
    siteName: "1TakımStartuplar",
    siteDescription: "Sakarya Üniversitesi öğrenci startup vitrin platformu",
    logoUrl: null,
    faviconUrl: null,
  },
  homepage: {
    sections: [
      { id: "hero", visible: true, order: 1 },
      {
        id: "stats",
        visible: true,
        order: 2,
        config: { startups: 20, members: 100, events: 15, mentors: 10 },
      },
      { id: "featured", visible: true, order: 3, config: { count: 4 } },
      { id: "newsletter", visible: true, order: 4 },
    ],
  },
  social: { twitter: "", linkedin: "", instagram: "", github: "" },
  seo: {
    metaTitle: "1TakımStartuplar",
    metaDescription: "Sakarya Üniversitesi öğrenci startup vitrin platformu",
    ogImage: null,
  },
  contact: { email: "info@1takimstartuplar.com", phone: "" },
};
