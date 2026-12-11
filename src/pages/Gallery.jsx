import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ot24Wallpaper from '../assets/ot24.jpeg'

const GALLERY_CATEGORIES = [
  { id: 'all', label: 'Semua' },
  { id: 'concept', label: 'Concept Photo' },
  { id: 'mv', label: 'MV & Teaser' },
  { id: 'stage', label: 'Stage & Event' },
]

const GALLERY_COLLECTIONS = [
  {
    id: 'concept-archive',
    category: 'concept',
    categoryLabel: 'Concept Photo',
    code: 'CONCEPT · 01',
    title: 'Arsip Foto Konsep & Teaser Resmi',
    description:
      'Slot kurasi untuk merujuk foto konsep resmi grup maupun Dimension yang telah dirilis melalui kanal resmi tripleS / MODHAUS.',
    reference: 'Rujukan: Kanal Resmi tripleS',
  },
  {
    id: 'mv-archive',
    category: 'mv',
    categoryLabel: 'MV & Teaser',
    code: 'VIDEO · 02',
    title: 'Daftar Music Video & Official Teaser',
    description:
      'Struktur katalog untuk menghubungkan rilisan di halaman Music dengan tautan video resmi di kanal YouTube tripleS.',
    reference: 'Rujukan: YouTube @triplescosmos',
  },
  {
    id: 'stage-archive',
    category: 'stage',
    categoryLabel: 'Stage & Event',
    code: 'LIVE · 03',
    title: 'Dokumentasi Penampilan & Acara Resmi',
    description:
      'Ruang catatan untuk merangkum momen panggung, showcase, dan kegiatan resmi yang telah terverifikasi.',
    reference: 'Rujukan: Pengumuman Resmi',
  },
]

function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredCollections = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase()

    return GALLERY_COLLECTIONS.filter((item) => {
      const categoryOk =
        selectedCategory === 'all' || item.category === selectedCategory
      if (!categoryOk) return false
      if (!keyword) return true

      return (
        item.title.toLowerCase().includes(keyword) ||
        item.description.toLowerCase().includes(keyword) ||
        item.categoryLabel.toLowerCase().includes(keyword)
      )
    })
  }, [selectedCategory, searchQuery])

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
              Gallery
            </p>

            <h1 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Galeri & Arsip Visual tripleS
            </h1>

            <p className="mt-4 text-sm leading-7 text-white/80 md:text-base">
              Kumpulan kategori arsip visual dan video tripleS yang disusun dengan
              tetap mengutamakan rujukan kanal resmi serta kejelasan sumber.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-[#e8e1e2] bg-white/95 p-5 md:flex-row md:items-center md:justify-between">
            <div className="w-full md:max-w-sm">
              <label htmlFor="gallery-search" className="sr-only">
                Cari koleksi galeri
              </label>
              <input
                id="gallery-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kategori atau koleksi visual..."
                className="w-full rounded-full border border-[#e8e1e2] bg-[#f8f6f5] px-4 py-2.5 text-sm text-[#292326] placeholder:text-[#777176] focus:border-[#8b2436] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {GALLERY_CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                      isActive
                        ? 'bg-[#8b2436] text-white'
                        : 'border border-[#e8e1e2] bg-[#f8f6f5] text-[#292326] hover:border-[#8b2436] hover:text-[#8b2436]'
                    }`}
                  >
                    {cat.label}
                  </button>
                )
              })}
            </div>
          </div>

          {filteredCollections.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-[#e8e1e2] bg-white/95 p-10 text-center">
              <p className="text-base font-semibold text-[#292326]">
                Tidak ada koleksi galeri yang cocok dengan pencarian atau filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('all')
                }}
                className="mt-4 rounded-full border border-[#e8e1e2] bg-[#f8f6f5] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#8b2436] transition hover:border-[#8b2436] hover:bg-[#8b2436] hover:text-white"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {filteredCollections.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#e8e1e2] bg-white/95 p-6"
                >
                  <div>
                    <div className="flex aspect-4/3 items-center justify-center rounded-xl border border-[#e8e1e2] bg-[#e8e1e2]">
                      <span className="text-sm font-semibold uppercase tracking-[0.22em] text-[#8b2436]">
                        {item.code}
                      </span>
                    </div>

                    <span className="mt-4 inline-block rounded-full bg-[#f8f6f5] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8b2436]">
                      {item.categoryLabel}
                    </span>

                    <h2 className="mt-3 text-xl font-semibold text-[#292326]">
                      {item.title}
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-[#777176]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#e8e1e2] pt-4 text-xs text-[#777176]">
                    {item.reference}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Navigasi kiri & kanan di bawah konten */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-8">
            <a
              href="https://www.youtube.com/@triplescosmos"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-[#8b2436] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#681a29]"
            >
              Buka Official YouTube ↗
            </a>
            <Link
              to="/profile"
              className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:border-[#e8a0ad] hover:bg-white/20"
            >
              Lihat Profil 24 S →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Gallery