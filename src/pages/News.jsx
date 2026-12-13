import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ot24Wallpaper from '../assets/ot24.jpeg'

const NEWS_CATEGORIES = [
  { id: 'all', label: 'ALL' },
  { id: 'announcement', label: 'ANNOUNCEMENT' },
  { id: 'comeback', label: 'COMEBACK' },
  { id: 'event', label: 'EVENT' },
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
              News
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#292326]/85">
              Ringkasan kabar, jadwal comeback, dan informasi event tripleS yang
              disusun rapi dalam bahasa Indonesia.
            </p>

            {/* Filter Kategori */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              {NEWS_CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    style={isActive ? { color: '#ffffff' } : { color: '#292326' }}
                    className={`rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition ${
                      isActive
                        ? 'bg-[#8b2436]'
                        : 'bg-[#f8f6f5] hover:bg-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                )
              })}
            </div>

            {/* Kolom Pencarian */}
            <div className="mx-auto mt-5 max-w-md">
              <label htmlFor="news-search" className="sr-only">
                Cari berita atau pengumuman
              </label>
              <input
                id="news-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari judul atau topik berita..."
                style={{ color: '#292326' }}
                className="w-full rounded-full border border-[#b8adb0] bg-[#f8f6f5] px-4 py-2 text-sm placeholder:text-[#655d5e] focus:border-[#8b2436] focus:outline-none"
              />
            </div>
          </div>

          {filteredNews.length === 0 ? (
            <div className="mt-10 rounded-xl bg-[#f8f6f5]/95 p-10 text-center shadow-xs">
              <p className="text-base font-medium text-[#292326]">
                Tidak ada berita yang cocok dengan pencarian atau kategori.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('all')
                }}
                style={{ color: '#ffffff' }}
                className="mt-4 rounded-full bg-[#8b2436] px-5 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition hover:bg-[#681a29]"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div className="mt-10 grid gap-7 md:grid-cols-3">
              {filteredNews.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col justify-between overflow-hidden rounded-xl bg-[#f8f6f5]/95 shadow-xs transition hover:shadow-md"
                >
                  <div className="p-6">
                    <span className="inline-block rounded-full bg-[#e8e1e2] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8b2436]">
                      {item.categoryLabel}
                    </span>

                    <h2 className="mt-4 text-lg font-semibold leading-snug text-[#292326]">
                      {item.title}
                    </h2>

                    <p className="mt-3 text-xs leading-6 text-[#5e575b] sm:text-sm">
                      {item.summary}
                    </p>
                  </div>

                  <div className="border-t border-[#e8e1e2] bg-[#ece6e7] px-6 py-3.5 text-xs text-[#5e575b]">
                    Keterangan:{' '}
                    <span className="font-semibold text-[#292326]">
                      {item.sourceLabel}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Navigasi kiri & kanan di bawah konten */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[#b8adb0] pt-8">
            <Link
              to="/music"
              style={{ color: '#ffffff' }}
              className="rounded-full bg-[#8b2436] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition hover:bg-[#681a29]"
            >
              ← Katalog Music
            </Link>
            <Link
              to="/universe"
              style={{ color: '#ffffff' }}
              className="rounded-full bg-[#292326] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition hover:bg-[#8b2436]"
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