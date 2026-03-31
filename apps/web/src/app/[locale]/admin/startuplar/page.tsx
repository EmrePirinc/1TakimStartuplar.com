import { ComingSoon } from "@/components/coming-soon";

export default function AdminPage() {
  return (
    <main className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ComingSoon title="Çok Yakında" subtitle="Bu yönetim sayfası üzerinde çalışıyoruz." />
      </div>
    </main>
  );
}
