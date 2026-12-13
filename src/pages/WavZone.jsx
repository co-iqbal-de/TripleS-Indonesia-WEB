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
    <div className="relative min-h-screen bg-[#cdc3c6] text-[#292326]">
      {/* Wallpaper halus */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center opacity-15"
        style={{ backgroundImage: `url(${ot24Wallpaper})` }}
      />

      {/* Konten halaman di atas wallpaper */}
      <div className="relative z-10 min-h-screen bg-[#cdc3c6]/88 py-14">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h1 className="text-3xl font-normal tracking-wide text-[#292326] md:text-4xl">
              WAV Zone
            </h1>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#292326]/85">
              Pusat navigasi cepat untuk WAV Indonesia—mulai dari panduan mengenal
              ekosistem tripleS, catatan akurasi informasi, hingga akses langsung ke
              kanal resmi.
            </p>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {WAV_GUIDES.map((guide) => (
              <article
                key={guide.title}
                className="flex flex-col justify-between overflow-hidden rounded-xl bg-[#f8f6f5]/95 p-6 shadow-xs transition hover:shadow-md"
              >
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8b2436]">
                    {guide.code}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold text-[#292326]">
                    {guide.title}
                  </h2>
                  <p className="mt-3 text-xs leading-6 text-[#5e575b] sm:text-sm">
                    {guide.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#e8e1e2] pt-4">
                  <Link
                    to={guide.to}
                    style={{ color: '#ffffff' }}
                    className="inline-block rounded-full bg-[#8b2436] px-5 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition hover:bg-[#681a29]"
                  >
                    {guide.actionLabel} →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <section className="mt-14 overflow-hidden rounded-xl bg-[#f8f6f5]/95 p-6 shadow-xs md:p-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8b2436]">
              Kanal Resmi Rujukan
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-[#292326]">
              Tautan Resmi tripleS
            </h2>
            <p className="mt-2 max-w-2xl text-xs leading-6 text-[#5e575b] sm:text-sm">
              Untuk memastikan keaslian pengumuman, perilisan, dan media resmi,
              silakan kunjungi kanal resmi berikut:
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {OFFICIAL_CHANNELS.map((channel) => (
                <a
                  key={channel.href}
                  href={channel.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group rounded-xl border border-[#e8e1e2] bg-[#f8f6f5] p-5 transition hover:border-[#8b2436] hover:bg-white"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-[#292326] group-hover:text-[#8b2436] sm:text-base">
                      {channel.label}
                    </h3>
                    <span
                      style={{ color: '#ffffff' }}
                      className="rounded-full bg-[#292326] px-2.5 py-0.5 text-[11px] font-semibold transition group-hover:bg-[#8b2436]"
                    >
                      ↗
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-6 text-[#5e575b]">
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