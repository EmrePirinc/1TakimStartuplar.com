export default function VerifyRequestPage() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center py-16">
      <div className="w-full max-w-sm text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg shadow-brand/20">
          <img
            src="/images/logo.jpg"
            alt="1TakimStartuplar"
            className="hidden h-14 w-14 rounded-2xl object-contain dark:block"
            style={{ filter: "invert(1) hue-rotate(180deg)" }}
          />
          <img
            src="/images/logo.jpg"
            alt="1TakimStartuplar"
            className="block h-14 w-14 rounded-2xl object-contain dark:hidden"
          />
        </span>

        <div className="mt-8 rounded-xl border border-green-500/30 bg-green-500/5 p-6">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-500/10">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-green-600 dark:text-green-400"
              aria-hidden="true"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </div>
          <h1 className="text-lg font-bold text-foreground">E-postanızı Kontrol Edin</h1>
          <p className="mt-2 text-[13px] text-muted-foreground">
            Giriş linki e-posta adresinize gönderildi. Linke tıklayarak giriş yapabilirsiniz.
          </p>
          <p className="mt-3 text-[12px] text-muted-foreground">
            E-posta gelmedi mi? Spam klasörünüzü kontrol edin.
          </p>
        </div>

        <a
          href="/giris"
          className="mt-6 inline-block text-[13px] text-muted-foreground underline hover:text-foreground"
        >
          Giriş sayfasına dön
        </a>
      </div>
    </main>
  );
}
