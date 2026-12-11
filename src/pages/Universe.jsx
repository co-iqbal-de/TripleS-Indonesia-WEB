import { Link } from 'react-router-dom'
import ot24Wallpaper from '../assets/ot24.jpeg'

const UNIVERSE_CONCEPTS = [
  {
    code: '01 · IDENTITY',
    title: 'What is tripleS?',
    summary:
      'tripleS adalah proyek girl group yang dibangun dengan konsep keterbukaan dan partisipasi penggemar (WAV), menggabungkan perilisan musik reguler, formasi unit, serta ekosistem digital.',
    points: [
      'Menghadirkan konsep "The Idol of All Possibilities" dengan dinamika formasi yang terus berkembang.',
      'Menghubungkan aktivitas member dan interaksi WAV melalui sistem yang terintegrasi.',
    ],
  },
  {
    code: '02 · LINE-UP',
    title: 'The 24 S',
    summary:
      'Setiap member tripleS diberi kode identitas "S" (dari S1 hingga S24) seiring diperkenalkannya mereka ke dalam proyek.',
    points: [
      'Kode S1–S24 memudahkan penggemar mengenali urutan pengenalan dan perjalanan masing-masing member.',
      'Seluruh 24 S dapat bergerak di berbagai formasi maupun proyek grup utama.',
    ],
  },
  {
    code: '03 · UNITS',
    title: 'Dimension',
    summary:
      'Dimension adalah istilah untuk formasi atau unit dalam tripleS yang dibentuk untuk konsep, musik, atau proyek tertentu.',
    points: [
      'Anggota dalam sebuah Dimension dapat berganti atau kombinasi anggotanya bisa berbeda sesuai konsep yang diusung.',
      'Memberi warna musik dan karakter visual yang beragam di sepanjang perjalanan tripleS.',
    ],
  },
  {
    code: '04 · PARTICIPATION',
    title: 'Gravity',
    summary:
      'Gravity adalah mekanisme voting/partisipasi komunitas WAV untuk menentukan pilihan tertentu terkait proyek tripleS.',
    points: [
      'Menjadi salah satu pembeda utama tripleS karena WAV ikut berperan dalam proses pengambilan keputusan tertentu.',
      'Hasil Gravity memberikan arah menarik pada konsep atau formasi yang dijalankan.',
    ],
  },
  {
    code: '05 · COLLECTIBLES & APP',
    title: 'Objekt & COSMO',
    summary:
      'COSMO adalah aplikasi utama ekosistem tripleS, sementara Objekt adalah kartu koleksi digital/fisik yang terhubung dengan pengalaman penggemar.',
    points: [
      'Objekt hadir dalam berbagai seri/edisi dan lekat dengan identitas visual masing-masing S.',
      'COSMO menjadi ruang interaksi, pembaruan, serta akses fitur terkait ekosistem tripleS.',
    ],
  },
]

const TIMELINE_MILESTONES = [
  {
    phase: 'Fase Pengenalan S',
    title: 'Pengenalan Bertahap S1 hingga S24',
    detail:
      'Member diperkenalkan satu per satu dengan nomor S masing-masing hingga genap menjadi 24 S.',
  },
  {
    phase: 'Fase Pembentukan Unit',
    title: 'Aktivasi Berbagai Dimension',
    detail:
      'Berbagai Dimension dibentuk dan merilis karya dengan konsep serta komposisi member yang berbeda.',
  },
  {
    phase: 'Fase Partisipasi WAV',
    title: 'Gravity & Rilisan Berkelanjutan',
    detail:
      'Interaksi WAV melalui Gravity, koleksi Objekt, dan perilisan musik terus berjalan berdampingan.',
  },
]

function Universe() {
  return (
    <div className="relative min-h-screen bg-[#171415] text-white">
      {/* Wallpaper halus */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: `url(${ot24Wallpaper})` }}
      />

      {/* Konten halaman di atas wallpaper */}
      <div className="relative z-10">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="max-w-3xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#e8a0ad]">
              Universe
            </p>

            <h1 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Memahami Dunia & Konsep tripleS
            </h1>

            <p className="mt-4 text-sm leading-7 text-white/80 md:text-base">
              Panduan ringkas berbahasa Indonesia untuk memahami istilah kunci
              tripleS—mulai dari 24 S dan Dimension hingga Gravity, Objekt, dan
              COSMO.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {UNIVERSE_CONCEPTS.map((item) => (
              <article
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-[#e8e1e2] bg-white/95 p-6"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8b2436]">
                    {item.code}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-[#292326]">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-[#777176]">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-[#e8e1e2] pt-4 text-xs leading-6 text-[#292326]">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="font-semibold text-[#8b2436]">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <section className="mt-16 rounded-2xl border border-[#e8e1e2] bg-white/95 p-6 md:p-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8b2436]">
                Timeline Konsep
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-[#292326] md:text-3xl">
                Alur Besar Perjalanan tripleS
              </h2>
              <p className="mt-2 text-sm leading-7 text-[#777176]">
                Gambaran umum tahapan konsep untuk membantu pembaca baru mengikuti
                bagaimana elemen-elemen tripleS saling terhubung.
              </p>
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {TIMELINE_MILESTONES.map((step) => (
                <div
                  key={step.title}
                  className="rounded-xl border border-[#e8e1e2] bg-[#f8f6f5]/95 p-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b2436]">
                    {step.phase}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-[#292326]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#777176]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Navigasi kiri & kanan di bawah konten */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#e8e1e2] pt-6">
              <Link
                to="/profile"
                className="rounded-full bg-[#8b2436] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#681a29]"
              >
                ← Lihat Profil 24 S
              </Link>
              <Link
                to="/music"
                className="rounded-full bg-[#292326] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#8b2436]"
              >
                Jelajahi Music →
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default Universe