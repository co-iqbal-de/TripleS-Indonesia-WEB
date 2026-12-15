import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { members, UNITS } from '../data/members'
import ot24Wallpaper from '../assets/ot24.jpeg'

const HERO_WALLPAPER_URL = ot24Wallpaper

const SOCIAL_BAR = [
  {
    id: 'x-global',
    name: 'X',
    label: '',
    href: 'https://x.com/triplescosmos',
    type: 'x',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    label: '',
    href: 'https://www.instagram.com/triplescosmos/',
    type: 'instagram',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    label: '',
    href: 'https://www.tiktok.com/@triplescosmos',
    type: 'tiktok',
  },
  {
    id: 'discord',
    name: 'Discord',
    label: '',
    href: 'https://discord.com/invite/triplescosmos',
    type: 'discord',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    label: '',
    href: 'https://www.youtube.com/@triplescosmos',
    type: 'youtube',
  },
]

function SocialIcon({ type }) {
  switch (type) {
    case 'x':
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      )
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9 fill-current" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      )
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9 fill-current" aria-hidden="true">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
        </svg>
      )
    case 'discord':
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9 fill-current" aria-hidden="true">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
        </svg>
      )
    case 'youtube':
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-9 w-9 fill-current" aria-hidden="true">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      )
  }
}

const HOME_NEWS = [
  {
    id: 'news-01',
    date: 'TripleS Aura',
    badge: 'INFO',
    title: 'Official MV TripleS Aura "Dream Drip" sudah rilis',
    detail:
      'Sub-unit TripleS Aura resmi merilis MV "Dream Drip" pada 16 Juni 2024. Saksikan di kanal resmi YouTube tripleS.',
  },
  {
    id: 'news-02',
    date: 'TripleS - AAA 2026',
    badge: 'INFO',
    title: 'Performance TripleS di Asian Artist Award 2026',
    detail:
      'Menampilkan La-La-La Medley dan Cover A dari Rainbow yang membuat seisi venue Gempar',
  },
  {
    id: 'news-03',
    date: 'Gallery - Foto',
    badge: 'OFFICIAL - Photoshoot',
    title: 'Photoshoot Behind event TripleS',
    detail:
      'Photoshoot behind scene dari tiap tiap kegiatan terbaru yang diikuti TripleS',
  },
]

const HOME_MOVIES = [
  {
    id: 'mv-left',
    badge: 'OFFICIAL',
    title: 'tripleS — Dream Drip',
    date: '2026.12.11',
    thumbnailUrl: 'https://img.youtube.com/vi/eznv4iznl_w/maxresdefault.jpg',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/eznv4iznl_w',
    officialUrl: 'https://youtu.be/eznv4iznl_w',
    variant: 'mauve',
  },
  {
    id: 'mv-right',
    badge: 'OFFICIAL',
    title: 'tripleS — I Want You Know',
    date: '2026.11.13',
    thumbnailUrl: 'https://img.youtube.com/vi/ouFe0tHgnss/maxresdefault.jpg',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/ouFe0tHgnss',
    officialUrl: 'https://youtu.be/ouFe0tHgnss',
    variant: 'light',
  },
]

function getMemberSlug(member) {
  return `${member.number}-${member.name}`.toLowerCase()
}

function Home() {
  const [expandedNewsId, setExpandedNewsId] = useState(null)
  const [selectedMember, setSelectedMember] = useState(null)
  const [activeMovie, setActiveMovie] = useState(null)

  useEffect(() => {
    if (!selectedMember && !activeMovie) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setSelectedMember(null)
        setActiveMovie(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedMember, activeMovie])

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
    <div className="relative bg-[#171415] text-[#292326]">
      {/* WALLPAPER FULL SAAT DI-SCROLL */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center opacity-50"
        style={{ backgroundImage: `url(${HERO_WALLPAPER_URL})` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-[#151313]/35"
      />

      {/* 1. HERO SECTION */}
      <section className="sticky top-[68px] z-10 bg-[#171415] text-white md:top-[76px]">
        <div className="mx-auto max-w-6xl px-6 py-10 md:py-14">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-white/60">
                INDONESIA · NON-OFFICIAL FAN ARCHIVE
              </p>
              <h1 className="mt-1 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                tripleS
              </h1>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href="#home-profile"
                className="rounded-full border border-white/35 bg-transparent px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-200 hover:border-[#8b2436] hover:bg-[#8b2436]"
              >
                Explore 24 S
              </a>
              <Link
                to="/universe"
                className="rounded-full border border-white/15 bg-white/5 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85 transition-colors duration-200 hover:border-white hover:bg-white/15 hover:text-white"
              >
                Universe
              </Link>
            </div>
          </div>

          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#262023] shadow-xl">
            <img
              src={HERO_WALLPAPER_URL}
              alt="tripleS OT24 official group visual"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </div>

          <div className="mt-7 flex flex-wrap items-start justify-center gap-6 sm:gap-8">
            {SOCIAL_BAR.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.name}
                className="group flex flex-col items-center text-white/90 transition-colors duration-200 hover:text-[#e8a0ad]"
              >
                <span className="flex h-6 items-center justify-center">
                  <SocialIcon type={item.type} />
                </span>
                {item.label && (
                  <span className="mt-1 text-[10px] font-normal tracking-[0.06em] text-white/80 group-hover:text-[#e8a0ad]">
                    {item.label}
                  </span>
                )}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 2. NEWS SECTION */}
      <section className="relative z-20 bg-[#e8e1e2]/85 py-16 shadow-[0_-10px_24px_rgba(0,0,0,0.1)]">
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
                  className="overflow-hidden bg-white shadow-xs"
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
                      <span className="text-base font-light text-[#292326]">
                        {isOpen ? '−' : '+'}
                      </span>
                    </div>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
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
              className="inline-block rounded-full border border-[#292326]/40 bg-white px-9 py-2.5 text-xs font-medium tracking-[0.18em] text-[#292326] transition-colors duration-200 hover:border-[#8b2436] hover:bg-[#8b2436] hover:text-white"
            >
              View More
            </Link>
          </div>
        </div>
      </section>

      {/* 3. MOVIE SECTION */}
      <section className="relative z-20 bg-[#cfc5c7]/90 py-16 shadow-[0_-10px_24px_rgba(0,0,0,0.1)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <h2 className="text-3xl font-normal tracking-wide text-white drop-shadow-xs md:text-4xl">
              Movie
            </h2>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {HOME_MOVIES.map((movie) => {
              const isMauve = movie.variant === 'mauve'

              return (
                <button
                  key={movie.id}
                  type="button"
                  onClick={() => setActiveMovie(movie)}
                  className="group block overflow-hidden text-left shadow-xs transition-shadow duration-200 hover:shadow-md focus:outline-none"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#292326]">
                    <img
                      src={movie.thumbnailUrl || HERO_WALLPAPER_URL}
                      alt={movie.title}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        if (e.currentTarget.src.includes('maxresdefault.jpg')) {
                          e.currentTarget.src = e.currentTarget.src.replace(
                            'maxresdefault.jpg',
                            'hqdefault.jpg'
                          )
                        }
                      }}
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
                    />

                    <div className="pointer-events-none absolute bottom-3 left-3 flex flex-col items-start">
                      <span className="bg-[#151313]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white">
                        {movie.badge}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`flex items-center justify-between gap-4 px-5 py-4 transition-colors duration-200 ${
                      isMauve
                        ? 'bg-[#b7aeaf] text-white'
                        : 'bg-[#f4f1f1] text-[#292326]'
                    }`}
                  >
                    <div className="min-w-0">
                      <h3
                        className={`truncate text-sm font-medium transition-colors ${
                          isMauve
                            ? 'text-white group-hover:text-[#ffd6de]'
                            : 'text-[#292326] group-hover:text-[#8b2436]'
                        }`}
                      >
                        {movie.title}
                      </h3>
                      <p
                        className={`mt-1 text-xs tracking-wider ${
                          isMauve ? 'text-white/80' : 'text-[#777176]'
                        }`}
                      >
                        {movie.date}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center text-xs transition-colors duration-200 group-hover:bg-[#8b2436] group-hover:text-white ${
                        isMauve
                          ? 'bg-white text-[#b7aeaf]'
                          : 'bg-[#b7aeaf] text-white'
                      }`}
                    >
                      ▶
                    </span>
                  </div>
                </button>
              )
            })}
          </div>

          <div className="mt-9 text-center">
            <Link
              to="/music"
              className="inline-block rounded-full border border-white/80 bg-transparent px-9 py-2.5 text-xs font-medium tracking-[0.14em] text-white transition-colors duration-200 hover:border-[#8b2436] hover:bg-[#8b2436] hover:text-white"
            >
              View More
            </Link>
          </div>
        </div>
      </section>

      {/* 4. PROFILE SECTION */}
      <section
        id="home-profile"
        className="relative z-20 bg-[#e8e1e2]/95 py-16 shadow-[0_-10px_24px_rgba(0,0,0,0.1)]"
      >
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
                {member.photo && (
                  <img
                    src={member.photo}
                    alt={member.name}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/35" />

                <div className="relative z-10 flex justify-end p-4 transition-opacity duration-200 group-hover:opacity-0">
                  <span className="text-lg font-medium tracking-wider text-white drop-shadow-sm sm:text-2xl">
                    {member.number}
                  </span>
                </div>

                <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#b9adb0]/65 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <span className="text-5xl font-light tracking-wider text-white sm:text-6xl">
                    {member.number}
                  </span>
                </div>

                <div className="relative z-10 bg-[#9d8f93]/90 px-3 py-3 text-center text-white">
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
              className="inline-block rounded-full border border-[#292326] bg-white px-10 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#292326] transition-colors duration-200 hover:border-[#8b2436] hover:bg-[#8b2436] hover:text-white"
            >
              TOP
            </button>
          </div>
        </div>
      </section>

      {/* POP-UP PLAYER MOVIE */}
      {activeMovie && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setActiveMovie(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#1b1719] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e8a0ad]">
                  {activeMovie.badge} · {activeMovie.date}
                </p>
                <h3 className="mt-0.5 truncate text-sm font-semibold text-white sm:text-base">
                  {activeMovie.title}
                </h3>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {activeMovie.officialUrl && (
                  <a
                    href={activeMovie.officialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-[11px] font-medium text-white/90 transition-colors hover:border-[#e8a0ad] hover:text-[#e8a0ad]"
                  >
                    YouTube ↗
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActiveMovie(null)}
                  aria-label="Tutup player video"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xl font-light text-white transition-colors hover:bg-[#8b2436]"
                >
                  ×
                </button>
              </div>
            </div>

            {activeMovie.youtubeEmbedUrl ? (
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={activeMovie.youtubeEmbedUrl}
                  title={activeMovie.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="flex aspect-video w-full flex-col items-center justify-center bg-[#262023] px-6 text-center">
                <span className="rounded-full bg-[#8b2436] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-white">
                  {activeMovie.date}
                </span>
                <h4 className="mt-4 text-lg font-medium text-white sm:text-xl">
                  {activeMovie.title}
                </h4>
                <a
                  href={activeMovie.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 rounded-full border border-white/35 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-[#8b2436] hover:bg-[#8b2436]"
                >
                  Buka di YouTube Resmi ↗
                </a>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODAL MEMBER */}
      {selectedMember && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#5a5054]/75 p-4"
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
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center text-2xl font-light text-[#8b8286] transition-colors hover:text-[#292326] md:text-white md:hover:text-white/80"
            >
              ×
            </button>

            <div className="relative flex min-h-[280px] flex-col items-center justify-center overflow-hidden bg-[#cfc4c7] p-8 md:min-h-[420px]">
              {selectedMember.photo && (
                <img
                  src={selectedMember.photo}
                  alt={selectedMember.name}
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              )}
              <div className="relative z-10 flex flex-col items-center bg-black/35 px-4 py-2">
                <span className="text-5xl font-light tracking-wider text-white sm:text-6xl">
                  {selectedMember.number}
                </span>
                <span className="mt-1 text-xs uppercase tracking-[0.24em] text-white/90">
                  {selectedMember.name}
                </span>
              </div>
            </div>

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
                  className="rounded-full border border-[#292326]/30 px-6 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#3a3437] transition-colors hover:border-[#8b2436] hover:bg-[#8b2436] hover:text-white"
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