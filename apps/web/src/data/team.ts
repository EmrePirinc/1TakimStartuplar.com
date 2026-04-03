export interface TeamMemberData {
  id: string;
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
}

export const founders: TeamMemberData[] = [
  {
    id: "emre-pirinc",
    name: "Emre Pirinç",
    role: "Kurucu & SAP Business One Uygulama Danışmanı",
    image: null,
    department: "Yönetim Bilişim Sistemleri",
    bio: "Yapay zekâ araştırmaları, kuantum donanımları ve yapay zekâ verimliliği üzerine çalışıyor. Yapay zekâ destekli ERP çözümleri ve İş Analistliği projeleri geliştiriyor. ABD merkezli bir girişim sürecini yürütüyor.",
    email: "info@1takimstartuplar.com",
    expertise: ["SAP B1", "Yapay Zekâ", "ERP", "İş Analistliği"],
    linkedinUrl: "https://www.linkedin.com/in/emre-pirinc",
    githubUrl: "https://github.com/EmrePirinc",
    websiteUrl: "/EmrePirinc-Portfolio",
    cvUrl: "/files/emre-pirinc-cv.pdf",
  },
  {
    id: "sema-saz",
    name: "Sema Saz",
    role: "İş Analisti",
    image: null,
    department: "Yönetim Bilişim Sistemleri '25",
    bio: "İş analizi ve CRM alanında deneyimli. Yapay zekâ ve teknik tarafa geçiş yaparak prototipleme ve vibe coding süreçlerinde aktif rol alıyor. Sosyoloji ve psikoloji alanlarında bilgi sahibi.",
    email: "semasazz7@gmail.com",
    expertise: ["İş Analizi", "CRM", "AI", "Vibe Coding"],
    linkedinUrl: "https://www.linkedin.com/in/sema-saz",
    githubUrl: "https://github.com/sema-saz",
    websiteUrl: "https://semasaz.vercel.app",
    cvUrl: null,
  },
  {
    id: "mustafa-badem",
    name: "Mustafa Badem",
    role: "SAP Business One Uygulama Danışmanı",
    image: null,
    department: "Yönetim Bilişim Sistemleri",
    bio: "SAP ekosisteminde birçok canlı geçiş projesinde görev almış. İş süreçleri ve ERP konularında uzman. AIFTeam bünyesinde aktif çalışıyor.",
    email: "mmustafabdm@gmail.com",
    expertise: ["SAP B1", "ERP", "Canlı Geçiş", "İş Süreçleri"],
    linkedinUrl: "https://www.linkedin.com/in/mustafa-badem-a21588227",
    githubUrl: null,
    websiteUrl: null,
    cvUrl: null,
  },
  {
    id: "furkan-teke",
    name: "Furkan Teke",
    role: "Full-Stack Geliştirici",
    image: null,
    department: "Yönetim Bilişim Sistemleri",
    bio: "Seratu Medya'da muhasebe ve ERP deneyimi kazanmış. Frontend, backend, SEO, e-ticaret, kampanya tasarımı, fotoğraf düzenleme, 3D teknik çizim ve donanım alanlarında çalışıyor.",
    email: null,
    expertise: ["Frontend", "Backend", "SEO", "E-ticaret", "3D Tasarım", "Donanım"],
    linkedinUrl: null,
    githubUrl: null,
    websiteUrl: null,
    cvUrl: null,
  },
  {
    id: "ahmet-hamdi-ozkurt",
    name: "Ahmet Hamdi Özkurt",
    role: "Yapay Zekâ Geliştirici",
    image: null,
    department: "Yönetim Bilişim Sistemleri '26",
    bio: "Yapay zekâ ve yazılım geliştirme alanında çalışıyor. Alfatek bünyesinde projeler yürütüyor, Upwork üzerinden uluslararası freelance işler alıyor. Emrah Aydemir mentorlüğünde ilerliyor.",
    email: "hamdi1213ahmet@gmail.com",
    expertise: ["Yapay Zekâ", "Full-Stack", "Freelance", "Alfatek"],
    linkedinUrl: "https://www.linkedin.com/in/hamdiozkurt",
    githubUrl: "https://github.com/HamdiOzkurt",
    websiteUrl: null,
    cvUrl: null,
  },
];
