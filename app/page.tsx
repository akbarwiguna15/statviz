import Link from "next/link";

export default function LandingPage() {
  return (
    <main>
      <nav className="flex items-center justify-between px-14 py-6 border-b border-line">
        <div className="font-display font-semibold text-xl">
          STAT<em className="not-italic text-brick">VIZ</em>
        </div>
        <div className="flex items-center gap-8 font-mono text-xs uppercase tracking-wide text-ink-soft">
          <span>Home</span>
          <span>Features</span>
          <span>Documentation</span>
          <span>Pricing</span>
          <Link href="/login">Login</Link>
          <Link
            href="/login?mode=register"
            className="font-mono text-[11.5px] uppercase tracking-wide bg-forest text-white px-4 py-2 rounded-sm"
          >
            Register
          </Link>
        </div>
      </nav>

      <section className="px-14 pt-20 pb-16 grid grid-cols-2 gap-10 items-center">
        <div>
          <div className="font-mono text-[11.5px] uppercase tracking-wide text-forest mb-5 flex items-center gap-2">
            <span className="text-[8px]">◆</span>
            Analisis statistik dengan interpretasi otomatis
          </div>
          <h1 className="font-display font-semibold text-5xl leading-tight mb-6 -tracking-wide">
            Dataset Anda,
            <br />
            <span className="italic text-forest font-medium">dibaca</span> dan
            dijelaskan
            <br />
            oleh AI.
          </h1>
          <p className="text-base text-ink-soft max-w-md mb-8 leading-relaxed">
            Unggah data mentah, biarkan sistem memeriksa asumsi dan
            merekomendasikan metode yang tepat — lalu baca hasilnya dalam
            bahasa yang bisa dipahami, bukan hanya angka p.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/login?mode=register"
              className="font-mono text-xs uppercase tracking-wide bg-brick text-white px-7 py-4 rounded-sm"
            >
              Mulai Analisis
            </Link>
            <Link
              href="/docs"
              className="font-mono text-xs uppercase tracking-wide border-b-2 border-ink pb-0.5"
            >
              Lihat Dokumentasi
            </Link>
          </div>
        </div>

        <div className="bg-panel border border-line rounded p-6">
          <div className="font-mono text-[10.5px] uppercase tracking-wide text-ink-soft mb-4 flex justify-between">
            <span>Fig. 1 — Waktu ke insight</span>
            <span>n = 240 proyek</span>
          </div>
          <div className="h-48 flex items-end justify-center gap-16 text-mono text-xs text-ink-soft">
            <div className="text-center">
              <div className="h-24 w-16 border border-ink rounded-sm mb-2" />
              MANUAL
            </div>
            <div className="text-center">
              <div className="h-14 w-16 border border-forest bg-forest/10 rounded-sm mb-2" />
              STATVIZ
            </div>
          </div>
        </div>
      </section>

      <section className="px-14 py-10">
        <div className="sig-divider mb-11">
          <span className="mark">⎡ Alur Kerja ⎤</span>
          <div className="line" />
        </div>
        <div className="grid grid-cols-4 gap-0">
          {[
            {
              k: "01 — Persiapan",
              title: "Bersihkan tanpa kode",
              body: "Dataset Scanner menemukan missing value, duplikat, dan outlier sebelum Anda mulai menganalisis.",
            },
            {
              k: "02 — Rekomendasi",
              title: "AI memilih metodenya",
              body: "Sistem menyarankan uji yang sesuai beserta alasannya.",
            },
            {
              k: "03 — Verifikasi",
              title: "Asumsi diperiksa otomatis",
              body: "Normalitas, homogenitas, linearitas, dan lainnya dicek sebelum hasil ditampilkan.",
            },
            {
              k: "04 — Pelaporan",
              title: "Interpretasi, bukan hanya angka",
              body: "Setiap output disertai penjelasan bahasa natural dan bisa diekspor.",
            },
          ].map((step, i) => (
            <div
              key={step.k}
              className={`px-6 ${i > 0 ? "border-l border-line" : "pl-0"}`}
            >
              <div className="font-mono text-[11px] text-brick mb-2.5">
                {step.k}
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-ink-soft leading-relaxed">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="px-14 py-5 border-t border-line font-mono text-[10.5px] uppercase text-ink-soft flex justify-between">
        <span>© Statviz — untuk peneliti Edukasi, Bisnis, Kesehatan &amp; Sosial</span>
        <span>Dibangun untuk ketelitian</span>
      </footer>
    </main>
  );
}
