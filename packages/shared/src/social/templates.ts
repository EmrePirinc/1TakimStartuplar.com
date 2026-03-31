export interface ContentTemplate {
  id: string;
  name: string;
  description: string;
  category: "startup" | "event" | "success" | "blog" | "general";
  contentTr: string;
  contentEn: string;
}

export const CONTENT_TEMPLATES: ContentTemplate[] = [
  {
    id: "new-startup",
    name: "Yeni Startup Tanıtımı",
    description: "Platforma yeni eklenen startup duyurusu",
    category: "startup",
    contentTr:
      "🚀 Yeni startup platformumuzda!\n\n{{name}} — {{tagline}}\n\nAşama: {{stage}}\nEkip: {{teamSize}} kişi\n\nDetaylar 👉 {{url}}\n\n#1TakımStartuplar #SAÜ #Girişimcilik",
    contentEn:
      "🚀 New startup on our platform!\n\n{{name}} — {{tagline}}\n\nStage: {{stage}}\nTeam: {{teamSize}} members\n\nDetails 👉 {{url}}\n\n#1TakımStartuplar #SAU #Entrepreneurship",
  },
  {
    id: "event-announcement",
    name: "Etkinlik Duyurusu",
    description: "Yaklaşan etkinlik duyurusu",
    category: "event",
    contentTr:
      "📅 Yaklaşan Etkinlik!\n\n{{title}}\n📍 {{location}}\n🕐 {{date}}\n\nKayıt 👉 {{url}}\n\n#1TakımStartuplar #Etkinlik",
    contentEn:
      "📅 Upcoming Event!\n\n{{title}}\n📍 {{location}}\n🕐 {{date}}\n\nRegister 👉 {{url}}\n\n#1TakımStartuplar #Event",
  },
  {
    id: "event-reminder",
    name: "Etkinlik Hatırlatma",
    description: "Etkinlik öncesi hatırlatma",
    category: "event",
    contentTr:
      "⏰ Yarın var, unutmayın!\n\n{{title}}\n📍 {{location}}\n🕐 {{date}}\n\n#1TakımStartuplar",
    contentEn:
      "⏰ Tomorrow! Don't forget!\n\n{{title}}\n📍 {{location}}\n🕐 {{date}}\n\n#1TakımStartuplar",
  },
  {
    id: "success-story",
    name: "Başarı Hikayesi",
    description: "Startup başarı hikayesi paylaşımı",
    category: "success",
    contentTr:
      "🏆 Başarı Hikayesi\n\n{{name}} ekibi {{achievement}}!\n\nHikayeyi oku 👉 {{url}}\n\n#1TakımStartuplar #BaşarıHikayesi",
    contentEn:
      "🏆 Success Story\n\n{{name}} team {{achievement}}!\n\nRead the story 👉 {{url}}\n\n#1TakımStartuplar #SuccessStory",
  },
  {
    id: "blog-post",
    name: "Blog Yazısı Paylaşımı",
    description: "Yeni blog yazısı duyurusu",
    category: "blog",
    contentTr:
      "📝 Yeni Yazı\n\n{{title}}\n\n{{excerpt}}\n\nOku 👉 {{url}}\n\n#1TakımStartuplar #Blog",
    contentEn:
      "📝 New Post\n\n{{title}}\n\n{{excerpt}}\n\nRead 👉 {{url}}\n\n#1TakımStartuplar #Blog",
  },
  {
    id: "demo-day",
    name: "Demo Day Duyurusu",
    description: "Demo Day etkinliği geri sayımı",
    category: "event",
    contentTr:
      "🎤 Demo Day {{date}} tarihinde!\n\n{{count}} startup sahneye çıkıyor.\n\nDetaylar 👉 {{url}}\n\n#DemoDay #1TakımStartuplar",
    contentEn:
      "🎤 Demo Day on {{date}}!\n\n{{count}} startups taking the stage.\n\nDetails 👉 {{url}}\n\n#DemoDay #1TakımStartuplar",
  },
];
