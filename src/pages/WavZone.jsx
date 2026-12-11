import { Link } from 'react-router-dom'
import ot24Wallpaper from '../assets/ot24.jpeg'

const WAV_GUIDES = [
  {
    code: '01 · PANDUAN PEMULA',
    title: 'Mulai Kenal tripleS dari Mana?',
    description:
      'Kalau baru bergabung jadi WAV, mulai dari konsep 24 S dan Dimension di halaman Universe, lalu kenalan dengan member di halaman Profile.',
    actionLabel: 'Buka Universe',
    to: '/universe',
  },
  {
    code: '02 · SUMBER RESMI',
    title: 'Cek Kabar & Rilisan dari Rujukan Jelas',
    description:
      'Gunakan halaman News dan Music untuk melihat ringkasan informasi, dan selalu rujuk kanal resmi tripleS / MODHAUS untuk pengumuman final.',
    actionLabel: 'Buka News',
    to: '/news',
  },
  {
    code: '03 · ETIKA FANPAGE',
    title: 'Ruang Hangat & Terverifikasi untuk WAV',
    description:
      'Fanpage ini dibuat sebagai ruang informasi non-resmi berbahasa Indonesia yang mengedepankan akurasi data tanpa mengarang fakta atau tanggal.',
    actionLabel: 'Buka Profile',
    to: '/profile',
  },
]

const OFFICIAL_CHANNELS = [
  {
    label: 'Official Japan Site',
    description: 'Informasi dan pembaruan resmi tripleS Jepang.',
    href: 'https://www.triples-official.jp/',
  },
  {
    label: 'Official YouTube (@triplescosmos)',
    description: 'Video musik, teaser, dan konten resmi tripleS.',
    href: 'https://www.youtube.com/@triplescosmos',
  },
  {
    label: 'Official X (@triplescosmos)',
    description: 'Pengumuman singkat dan pembaruan kanal resmi.',
    href: 'https://x.com/triplescosmos',
  },
  {
    label: 'Official Instagram (@triplescosmos)',
    description: 'Pembaruan visual dan pengumuman resmi.',
    href: 'https://www.instagram.com/triplescosmos/',
  },
]

function WavZone() {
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
              WAV Zone
            </p>

            <h1 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Ruang Panduan & Komunitas WAV Indonesia
            </h1>

            <p className="mt-4 text-sm leading-7 text-white/80 md:text-base">
              Pusat navigasi cepat untuk WAV Indonesia—mulai dari panduan mengenal
              ekosistem tripleS, catatan akurasi informasi, hingga akses langsung ke
              kanal resmi.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {WAV_GUIDES.map((guide) => (
              <article
                key={guide.title}
                className="flex flex-col justify-between rounded-2xl border border-[#e8e1e2] bg-white/95 p-6"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8b2436]">
                    {guide.code}
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold text-[#292326]">
                    {guide.title}
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-[#777176]">
                    {guide.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#e8e1e2] pt-4">
                <Link
                  to={guide.to}
                  className="inline-block rounded-full bg-[#8b2436] px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#681a29]"
                >
                  {guide.actionLabel} →
                </Link>
                </div>
              </article>
            ))}
          </div>

          <section className="mt-16 rounded-2xl border border-[#e8e1e2] bg-white/95 p-6 md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8b2436]">
              Kanal Resmi Rujukan
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#292326] md:text-3xl">
              Tautan Resmi tripleS
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-[#777176]">
              Untuk memastikan keaslian pengumuman, perilisan, dan media resmi,
              silakan kunjungi kanal resmi berikut:
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {OFFICIAL_CHANNELS.map((channel) => (
                <a
                  key={channel.href}
                  href={channel.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-xl border border-[#e8e1e2] bg-[#f8f6f5]/95 p-5 transition hover:border-[#8b2436]"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-semibold text-[#292326] group-hover:text-[#8b2436]">
                      {channel.label}
                    </h3>
                    <span className="text-xs font-semibold text-[#8b2436]">↗</span>
                  </div>
                  <p className="mt-2 text-xs leading-6 text-[#777176]">
                    {channel.description}
                  </p>
                </a>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default WavZone