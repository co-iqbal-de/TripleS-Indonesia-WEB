import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { members, UNITS } from '../data/members'

const HOME_NEWS = [
  {
    id: 'news-01',
    date: 'ARCHIVE · 01',
    badge: 'INFO',
    title: 'Portal Arsip & Panduan tripleS Indonesia (Non-Official)',
    detail:
      'Ruang informasi berbahasa Indonesia untuk WAV Indonesia—mengenal 24 S, Dimension, diskografi, serta rujukan resmi tripleS.',
  },
  {
    id: 'news-02',
    date: 'ARCHIVE · 02',
    badge: 'UNIT',
    title: 'Eksplorasi 24 S & Filter Dimension di Halaman Profile',
    detail:
      'Pilih unit seperti Visionary Vision, Acid Angel from Asia, atau +(KR)ystal Eyes di halaman Profile untuk melihat komposisi member dan profil tiap S.',
  },
  {
    id: 'news-03',
    date: 'ARCHIVE · 03',
    badge: 'OFFICIAL',
    title: 'Rujukan Pengumuman & Jadwal Resmi tripleS / MODHAUS',
    detail:
      'Setiap pembaruan jadwal comeback dan acara resmi merujuk langsung pada kanal resmi tripleS.',
  },
]

const HOME_MOVIES = [
  {
    id: 'mv-slot-1',
    badge: 'OFFICIAL',
    date: 'MUSIC & MV',
    title: 'Katalog Music Video & Official Teaser',
    note: 'Terhubung dengan arsip rilisan Korea, Dimension, dan Jepang.',
    to: '/music',
  },
  {
    id: 'mv-slot-2',
    badge: 'GALLERY',
    date: 'VISUAL ARCHIVE',
    title: 'Arsip Foto Konsep, Stage & Konten Resmi',
    note: 'Kurasi visual dan media dari rujukan resmi tripleS.',
    to: '/gallery',
  },
]

function getMemberSlug(member) {
  return `${member.number}-${member.name}`.toLowerCase()
}

function Home() {
  const [expandedNewsId, setExpandedNewsId] = useState(null)
  const [selectedMember, setSelectedMember] = useState(null)

  useEffect(() => {
    if (!selectedMember) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setSelectedMember(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedMember])

  function toggleNews(id) {
    setExpandedNewsId((prev) => (prev === id ? null : id))
  }

  const selectedMemberUnits = selectedMember
    ? (selectedMember.units || []).map((unitId) => {
        const matched = UNITS.find((u) => u.id === unitId)
        return matched ? matched.label : unitId
      })
    : []

  return (
    <div className="bg-[#f8f6f5] text-[#292326]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#1e1a1c] text-white">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-10 top-0 select-none text-[180px] font-bold leading-none tracking-tighter text-white/[0.03] md:text-[280px]"
        >
          S
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 right-0 select-none text-[180px] font-bold leading-none tracking-tighter text-white/[0.03] md:text-[280px]"
        >
          24
        </span>

        <div className="relative mx-auto max-w-6xl px-6 py-12 md:py-16">
          <div className="relative flex aspect-[16/9] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#352d31] via-[#292326] to-[#1a1618] px-6 text-center shadow-2xl">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,36,54,0.22),transparent_68%)]" />

            <p className="relative text-[11px] font-semibold uppercase tracking-[0.36em] text-white/60">
              INDONESIA · NON-OFFICIAL FAN ARCHIVE
            </p>

            <h1 className="relative mt-4 text-5xl font-semibold tracking-tight text-white sm:text-7xl md:text-8xl">
              tripleS
            </h1>

            <p className="relative mt-4 text-xs uppercase tracking-[0.28em] text-white/75">
              The Idol of All Possibilities · 24 S
            </p>

            <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#home-profile"
                className="border border-white/40 bg-transparent px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition duration-200 hover:border-[#8b2436] hover:bg-[#8b2436] hover:text-white"
              >
                Explore 24 S
              </a>
              <Link
                to="/universe"
                className="border border-white/20 bg-white/5 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/85 transition duration-200 hover:border-white hover:bg-white/15 hover:text-white"
              >
                Universe
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. NEWS SECTION (ANIMASI BUKA-TUTUP SMOOTH) */}
      <section className="bg-[#e8e1e2]/65 py-16">
        <div className="mx-auto max-w-5xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-[#292326] md:text-4xl">
              News
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {HOME_NEWS.map((item) => {
              const isOpen = expandedNewsId === item.id
              return (
                <div
                  key={item.id}
                  className="overflow-hidden bg-white/95 shadow-xs transition-colors duration-200 hover:bg-white"
                >
                  <button
                    type="button"
                    onClick={() => toggleNews(item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={isOpen}
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-6">
                      <span className="shrink-0 text-xs font-medium tracking-[0.16em] text-[#777176]">
                        {item.date}
                      </span>
                      <span className="text-sm font-medium text-[#292326]">
                        {item.title}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-3">
                      <span className="bg-[#f8f6f5] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8b2436]">
                        {item.badge}
                      </span>
                      <span className="text-base font-light text-[#292326] transition-transform duration-300">
                        {isOpen ? '−' : '+'}
                      </span>
                    </div>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-[#e8e1e2] bg-[#f8f6f5] px-5 py-4 text-sm leading-7 text-[#777176]">
                        {item.detail}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-9 text-center">
            <Link
              to="/news"
              className="inline-block rounded-full border border-[#292326]/40 bg-white/80 px-9 py-2.5 text-xs font-medium tracking-[0.18em] text-[#292326] transition duration-200 hover:border-[#8b2436] hover:bg-[#8b2436] hover:text-white"
            >
              View More
            </Link>
          </div>
        </div>
      </section>

      {/* 3. MOVIE SECTION */}
      <section className="bg-[#f8f6f5] py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-[#292326] md:text-4xl">
              Movie
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {HOME_MOVIES.map((movie) => (
              <Link
                key={movie.id}
                to={movie.to}
                className="group block overflow-hidden bg-white shadow-xs transition"
              >
                <div className="relative flex aspect-[16/9] items-center justify-center bg-[#d8cfd1]">
                  <span className="absolute bottom-3 left-3 bg-[#292326]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                    {movie.badge}
                  </span>

                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-sm text-[#292326] shadow-sm transition duration-300 group-hover:scale-110 group-hover:bg-[#8b2436] group-hover:text-white">
                    ▶
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 bg-[#cfc4c7] px-5 py-4">
                  <div>
                    <p className="text-[11px] font-medium tracking-[0.16em] text-[#292326]/70">
                      {movie.date}
                    </p>
                    <h3 className="mt-0.5 text-sm font-semibold text-[#292326] transition group-hover:text-[#8b2436]">
                      {movie.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#292326]/75">
                      {movie.note}
                    </p>
                  </div>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-white/80 text-xs text-[#292326] transition group-hover:bg-[#8b2436] group-hover:text-white">
                    ▶
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-9 text-center">
            <Link
              to="/gallery"
              className="inline-block rounded-full border border-[#292326]/40 bg-white px-9 py-2.5 text-xs font-medium tracking-[0.18em] text-[#292326] transition duration-200 hover:border-[#8b2436] hover:bg-[#8b2436] hover:text-white"
            >
              View More
            </Link>
          </div>
        </div>
      </section>

      {/* 4. PROFILE SECTION (HOVER SEPERTI FOTO KE-4) */}
      <section id="home-profile" className="bg-[#e8e1e2]/60 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-[#292326] md:text-4xl">
              Profile
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6">
            {members.map((member) => (
              <button
                key={member.id}
                type="button"
                onClick={() => setSelectedMember(member)}
                className="group relative flex aspect-[3/4] flex-col justify-between overflow-hidden bg-[#d5cbcd] text-left focus:outline-none"
              >
                {/* Nomor S pojok kanan atas saat keadaan normal */}
                <div className="relative z-10 flex justify-end p-4 transition-opacity duration-300 group-hover:opacity-0">
                  <span className="text-lg font-medium tracking-wider text-white drop-shadow-sm sm:text-2xl">
                    {member.number}
                  </span>
                </div>

                {/* Overlay lembut saat hover (seperti S3 JiWoo di foto ke-4) */}
                <div className="absolute inset-0 flex items-center justify-center bg-[#b9adb0]/65 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="text-5xl font-light tracking-wider text-white sm:text-6xl">
                    {member.number}
                  </span>
                </div>

                {/* Bar nama bagian bawah */}
                <div className="relative z-10 bg-[#9d8f93]/85 px-3 py-3 text-center text-white backdrop-blur-[1px]">
                  <p className="text-sm font-medium tracking-wide sm:text-base">
                    {member.name}
                  </p>
                  <p className="mt-0.5 text-[10px] tracking-[0.2em] text-white/85">
                    {member.number}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-block border border-[#292326] bg-white px-10 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#292326] transition duration-200 hover:border-[#8b2436] hover:bg-[#8b2436] hover:text-white"
            >
              TOP
            </button>
          </div>
        </div>
      </section>

      {/* MODAL MEMBER (DESAIN CLEAN SPLIT ALA FOTO KE-3) */}
      {selectedMember && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#5a5054]/75 p-4 backdrop-blur-[1px]"
          onClick={() => setSelectedMember(null)}
        >
          <div
            className="relative grid w-full max-w-4xl overflow-hidden bg-white shadow-2xl md:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedMember(null)}
              aria-label="Tutup modal member"
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center text-2xl font-light text-[#8b8286] transition hover:text-[#292326] md:text-white md:hover:text-white/80"
            >
              ×
            </button>

            {/* Kolom Kiri: Area Foto / Visual Member */}
            <div className="flex min-h-[280px] flex-col items-center justify-center bg-[#cfc4c7] p-8 md:min-h-[420px]">
              <span className="text-6xl font-light tracking-wider text-white sm:text-7xl">
                {selectedMember.number}
              </span>
              <span className="mt-3 text-xs uppercase tracking-[0.24em] text-white/85">
                {selectedMember.name}
              </span>
            </div>

            {/* Kolom Kanan: Panel Putih Bersih Ala Foto ke-3 */}
            <div className="flex flex-col items-center justify-center bg-white px-8 py-12 text-center md:px-12">
              <p className="text-3xl font-light tracking-wider text-[#8b8286]">
                {selectedMember.number}
              </p>

              <h3 className="mt-3 text-2xl font-normal tracking-wide text-[#3a3437] sm:text-3xl">
                {selectedMember.name}
              </h3>

              <p className="mt-3 text-xs tracking-[0.12em] text-[#9e9699]">
                {selectedMemberUnits.length > 0
                  ? selectedMemberUnits.join(' · ')
                  : 'tripleS Official Line-up'}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  to={`/profile/${getMemberSlug(selectedMember)}`}
                  onClick={() => setSelectedMember(null)}
                  className="border border-[#292326]/30 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#3a3437] transition hover:border-[#8b2436] hover:bg-[#8b2436] hover:text-white"
                >
                  Profil Lengkap →
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home