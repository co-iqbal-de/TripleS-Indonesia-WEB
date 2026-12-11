import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ot24Wallpaper from '../assets/ot24.jpeg'

const NEWS_CATEGORIES = [
  { id: 'all', label: 'Semua' },
  { id: 'announcement', label: 'Announcement' },
  { id: 'comeback', label: 'Comeback' },
  { id: 'event', label: 'Event' },
]

const NEWS_ITEMS = [
  {
    id: 'verified-archive-notice',
    category: 'announcement',
    categoryLabel: 'Announcement',
    title: 'Struktur Arsip Berita Terverifikasi tripleS Indonesia',
    summary:
      'Halaman ini disiapkan untuk merangkum pengumuman resmi, informasi comeback, serta agenda event tripleS dalam bahasa Indonesia dengan menyertakan tautan sumber rujukan resmi.',
    sourceLabel: 'Menunggu entri berita terverifikasi',
  },
  {
    id: 'comeback-log-slot',
    category: 'comeback',
    categoryLabel: 'Comeback',
    title: 'Pembaruan Rilisan Grup & Dimension',
    summary:
      'Setiap informasi jadwal perilisan, teaser resmi, dan rangkuman promosi album maupun Dimension akan dicatat pada kategori ini.',
    sourceLabel: 'Terhubung dengan halaman Music',
  },
  {
    id: 'event-activity-slot',
    category: 'event',
    categoryLabel: 'Event',
    title: 'Catatan Acara, Penampilan & Aktivitas Resmi',
    summary:
      'Rangkuman partisipasi acara, konser, fanmeeting, dan kegiatan resmi lainnya akan diperbarui secara berkala.',
    sourceLabel: 'Rujukan kanal resmi tripleS / MODHAUS',
  },
]

function News() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredNews = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase()

    return NEWS_ITEMS.filter((item) => {
      const categoryOk =
        selectedCategory === 'all' || item.category === selectedCategory
      if (!categoryOk) return false
      if (!keyword) return true

      return (
        item.title.toLowerCase().includes(keyword) ||
        item.summary.toLowerCase().includes(keyword) ||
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
              News
            </p>

            <h1 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
              Kabar & Pengumuman tripleS
            </h1>

            <p className="mt-4 text-sm leading-7 text-white/80 md:text-base">
              Ikuti ringkasan berita, jadwal comeback, dan informasi event tripleS
              yang disusun rapi dalam bahasa Indonesia.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-[#e8e1e2] bg-white/95 p-5 md:flex-row md:items-center md:justify-between">
            <div className="w-full md:max-w-sm">
              <label htmlFor="news-search" className="sr-only">
                Cari berita atau pengumuman
              </label>
              <input
                id="news-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari judul atau topik berita..."
                className="w-full rounded-full border border-[#e8e1e2] bg-[#f8f6f5] px-4 py-2.5 text-sm text-[#292326] placeholder:text-[#777176] focus:border-[#8b2436] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {NEWS_CATEGORIES.map((cat) => {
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

          {filteredNews.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-[#e8e1e2] bg-white/95 p-10 text-center">
              <p className="text-base font-semibold text-[#292326]">
                Tidak ada berita yang cocok dengan pencarian atau kategori.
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
              {filteredNews.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#e8e1e2] bg-white/95 p-6"
                >
                  <div>
                    <span className="inline-block rounded-full bg-[#f8f6f5] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8b2436]">
                      {item.categoryLabel}
                    </span>

                    <h2 className="mt-4 text-xl font-semibold leading-snug text-[#292326]">
                      {item.title}
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-[#777176]">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#e8e1e2] pt-4 text-xs text-[#777176]">
                    Keterangan:{' '}
                    <span className="font-medium text-[#292326]">
                      {item.sourceLabel}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Navigasi kiri & kanan di bawah konten */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-8">
            <Link
              to="/music"
              className="rounded-full bg-[#8b2436] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-[#681a29]"
            >
              ← Katalog Music
            </Link>
            <Link
              to="/universe"
              className="rounded-full border border-white/30 bg-white/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:border-[#e8a0ad] hover:bg-white/20"
            >
              Konsep Universe →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default News