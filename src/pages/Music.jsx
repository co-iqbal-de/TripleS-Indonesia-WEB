import { useEffect, useMemo, useState } from 'react'
import ot24Wallpaper from '../assets/ot24.jpeg'

const MUSIC_CATEGORIES = [
  { id: 'all', label: 'ALL' },
  { id: 'korean', label: 'KR' },
  { id: 'unit', label: 'DIMENSION' },
  { id: 'japanese', label: 'JP' },
]

// Isi data rilisan terverifikasi di sini saat sudah siap (tanpa mengarang tanggal/link)
const MUSIC_ITEMS = [
  {
    id: 'kr-archive-slot',
    category: 'korean',
    tag: 'OFFICIAL',
    title: 'tripleS — Korean Release Slot',
    subtitle: 'Katalog Album & MV Korea (Terverifikasi)',
    badgeText: 'KR CATALOG',
    youtubeEmbedUrl: '',
    officialUrl: 'https://www.youtube.com/@triplescosmos',
  },
  {
    id: 'jp-archive-slot',
    category: 'japanese',
    tag: 'OFFICIAL',
    title: 'tripleS — Japanese Release Slot',
    subtitle: 'Katalog Rilisan & MV Jepang (Terverifikasi)',
    badgeText: 'JP CATALOG',
    youtubeEmbedUrl: '',
    officialUrl: 'https://www.youtube.com/@triplescosmos',
  },
  {
    id: 'unit-archive-slot-1',
    category: 'unit',
    tag: 'OFFICIAL',
    title: 'tripleS Dimension — Release Slot 01',
    subtitle: 'Katalog Rilisan Dimension / Unit',
    badgeText: 'DIMENSION',
    youtubeEmbedUrl: '',
    officialUrl: 'https://www.youtube.com/@triplescosmos',
  },
  {
    id: 'unit-archive-slot-2',
    category: 'unit',
    tag: 'OFFICIAL',
    title: 'tripleS Dimension — Release Slot 02',
    subtitle: 'Katalog Rilisan Dimension / Unit',
    badgeText: 'DIMENSION',
    youtubeEmbedUrl: '',
    officialUrl: 'https://www.youtube.com/@triplescosmos',
  },
]

function Music() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [activeTrack, setActiveTrack] = useState(null)

  useEffect(() => {
    if (!activeTrack) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setActiveTrack(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeTrack])

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') return MUSIC_ITEMS
    return MUSIC_ITEMS.filter((item) => item.category === selectedCategory)
  }, [selectedCategory])

  return (
    <div className="relative min-h-screen bg-[#171415] text-white">
      {/* Wallpaper halus */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: `url(${ot24Wallpaper})` }}
      />
    <div className="min-h-screen bg-[#cdc3c6] py-14 text-[#292326]">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <h1 className="text-3xl font-normal tracking-wide text-white drop-shadow-xs md:text-4xl">
            Music
          </h1>

          {/* Filter Minimalis */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {MUSIC_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition ${
                    isActive
                      ? 'bg-[#8b2436] text-white'
                      : 'bg-white/75 text-[#292326] hover:bg-white'
                  }`}
                >
                  {cat.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="relative z-10">

        {/* Grid Minimalis Ala Official JP */}
        <div className="mt-10 grid gap-7 md:grid-cols-2">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTrack(item)}
              className="group block overflow-hidden bg-[#b8adb0] text-left shadow-xs transition hover:shadow-md focus:outline-none"
            >
              <div className="relative flex aspect-[16/9] items-center justify-center bg-[#9d9195]">
                <span className="text-sm font-semibold uppercase tracking-[0.28em] text-white/75">
                  {item.badgeText}
                </span>

                <span className="absolute bottom-3 left-3 bg-black/55 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                  {item.tag}
                </span>
              </div>

              <div className="flex items-center justify-between gap-4 px-5 py-4">
                <div>
                  <p className="text-sm font-medium text-white transition group-hover:text-[#8b2436]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs text-white/75">{item.subtitle}</p>
                </div>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-white/85 text-xs text-[#292326] transition group-hover:bg-[#8b2436] group-hover:text-white">
                  ▶
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* PLAYER MODAL SAAT ITEM DIKLIK */}
      {activeTrack && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setActiveTrack(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden bg-[#1e1a1c] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveTrack(null)}
              aria-label="Tutup player"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center bg-black/50 text-xl font-light text-white transition hover:bg-[#8b2436]"
            >
              ×
            </button>

            {activeTrack.youtubeEmbedUrl ? (
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={activeTrack.youtubeEmbedUrl}
                  title={activeTrack.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="flex aspect-video w-full flex-col items-center justify-center bg-[#2c2528] px-6 text-center">
                <span className="bg-[#8b2436] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white">
                  {activeTrack.badgeText}
                </span>
                <h2 className="mt-4 text-xl font-medium text-white md:text-2xl">
                  {activeTrack.title}
                </h2>
                <p className="mt-2 max-w-md text-xs leading-6 text-white/75">
                  {activeTrack.subtitle}. Tambahkan URL video/rilisan resmi pada
                  data katalog untuk memutar langsung di player ini, atau buka
                  kanal resmi YouTube tripleS.
                </p>
                <a
                  href={activeTrack.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 border border-white/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:border-[#8b2436] hover:bg-[#8b2436]"
                >
                  Buka di YouTube Resmi ↗
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
  </div>
  </div>
  )
}

export default Music