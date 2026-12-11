import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { members, UNITS } from '../data/members'
import MemberCard from '../components/MemberCard'
import ot24Wallpaper from '../assets/ot24.jpeg'

const UNIT_DESCRIPTIONS = {
  'acid-angel-from-asia': {
    tagline: 'Dimension pertama tripleS',
    description:
      'Dimension perdana tripleS yang dibentuk melalui voting penggemar (Gravity) dengan karakter musik dan konsep khas unit pertama.',
  },
  'krystal-eyes': {
    tagline: 'Dimension kedua dari Gravity perdana',
    description:
      'Dimension tripleS yang lahir bersamaan dengan Acid Angel from Asia dari hasil Gravity pertama, menghadirkan warna pop yang cerah.',
  },
  'acid-eyes': {
    tagline: 'Kolaborasi Acid Angel from Asia & +(KR)ystal Eyes',
    description:
      'Unit gabungan yang mempertemukan formasi Acid Angel from Asia dan +(KR)ystal Eyes dalam satu proyek spesial.',
  },
  lovelution: {
    tagline: 'Dimension tur & rilisan hasil Gravity',
    description:
      'Dimension beranggotakan 8 S yang dibentuk lewat pilihan WAV dan aktif dalam promosi rilisan maupun rangkaian tur.',
  },
  evolution: {
    tagline: 'Dimension beranggotakan 8 S',
    description:
      'Dimension pasangan LOVElution dari rangkaian Gravity yang menghadirkan konsep dan warna musikal tersendiri.',
  },
  nxt: {
    tagline: 'Unit perkenalan S17–S20',
    description:
      'Dimension yang menandai masuknya gelombang baru member tripleS (S17 hingga S20) ke dalam ekosistem grup.',
  },
  glow: {
    tagline: 'Unit perkenalan S21–S24',
    description:
      'Dimension yang memperkenalkan empat member terakhir (S21 hingga S24) hingga melengkapi formasi penuh 24 S.',
  },
  aria: {
    tagline: 'Dimension vokal balada tripleS',
    description:
      'Dimension yang berfokus pada kekuatan vokal dan lagu bernuansa balada/emosional yang dipilih oleh WAV.',
  },
  'visionary-vision': {
    tagline: 'Dimension berbasis performa & tari (Dance Dimension)',
    description:
      'Dimension tripleS yang berfokus pada kekuatan performa panggung dan koreografi, beranggotakan 12 S pilihan melalui Gravity.',
  },
  hatchi: {
    tagline: 'Dimension aktivitas Jepang tripleS',
    description:
      'Dimension yang dibentuk khusus untuk menjalankan aktivitas dan rilisan resmi tripleS di Jepang.',
  },
  alphie: {
    tagline: 'Dimension tripleS',
    description:
      'Salah satu formasi Dimension tripleS yang menggabungkan kombinasi S pilihan untuk proyek khusus.',
  },
  aura: {
    tagline: 'Dimension tripleS',
    description:
      'Formasi Dimension tripleS yang menghadirkan nuansa konsep dan komposisi member tersendiri.',
  },
  sun: {
    tagline: 'Dimension proyek msnz',
    description:
      'Salah satu dari empat Dimension dalam proyek msnz tripleS dengan karakter visual dan musikal yang berbeda.',
  },
  moon: {
    tagline: 'Dimension proyek msnz',
    description:
      'Salah satu dari empat Dimension dalam proyek msnz tripleS dengan identitas konsep tersendiri.',
  },
  neptune: {
    tagline: 'Dimension proyek msnz',
    description:
      'Salah satu dari empat Dimension dalam proyek msnz tripleS dengan formasi S pilihan.',
  },
  zenith: {
    tagline: 'Dimension proyek msnz',
    description:
      'Salah satu dari empat Dimension dalam proyek msnz tripleS yang melengkapi empat kutub konsep msnz.',
  },
}

function getMemberSlug(member) {
  return `${member.number}-${member.name}`.toLowerCase()
}

function Profile() {
  const { memberSlug } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const initialUnit = searchParams.get('unit') || 'all'

  const [searchQuery, setSearchQuery] = useState('')
  const [activeUnit, setActiveUnit] = useState(initialUnit)

  function handleSelectUnit(unitId) {
    setActiveUnit(unitId)
    if (unitId === 'all') {
      setSearchParams({})
    } else {
      setSearchParams({ unit: unitId })
    }
  }

  const filteredMembers = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase()

    return members.filter((member) => {
      const memberUnits = Array.isArray(member.units) ? member.units : []
      const unitOk = activeUnit === 'all' || memberUnits.includes(activeUnit)
      if (!unitOk) return false
      if (!keyword) return true

      return (
        member.name.toLowerCase().includes(keyword) ||
        member.number.toLowerCase().includes(keyword)
      )
    })
  }, [searchQuery, activeUnit])

  // MODE 1: HALAMAN DETAIL MEMBER (/profile/:memberSlug)
  if (memberSlug) {
    const selectedMember = members.find(
      (member) => getMemberSlug(member) === memberSlug.toLowerCase()
    )

    if (!selectedMember) {
      return (
        <div className="relative min-h-screen bg-[#171415] text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center opacity-10"
            style={{ backgroundImage: `url(${ot24Wallpaper})` }}
          />
          <section className="relative z-10 mx-auto max-w-4xl px-6 py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#e8a0ad]">
              Not Found
            </p>
            <h1 className="mt-3 text-3xl font-semibold text-white">
              Member tidak ditemukan.
            </h1>
            <Link
              to="/profile"
              className="mt-6 inline-block rounded-full bg-[#8b2436] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#681a29]"
            >
              ← Kembali ke Profile
            </Link>
          </section>
        </div>
      )
    }

    const memberUnitObjects = (selectedMember.units || []).map((unitId) => {
      const found = UNITS.find((u) => u.id === unitId)
      return {
        id: unitId,
        label: found ? found.label : unitId,
        info: UNIT_DESCRIPTIONS[unitId] || null,
      }
    })

    return (
      <div className="relative min-h-screen bg-[#171415] text-white">
        {/* Wallpaper halus */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: `url(${ot24Wallpaper})` }}
        />

        {/* Konten detail member di atas wallpaper */}
        <div className="relative z-10">
          <section className="mx-auto max-w-6xl px-6 py-16">
            <Link
              to="/profile"
              className="inline-block rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#e8a0ad] transition hover:border-[#e8a0ad] hover:bg-white/20"
            >
              ← Kembali ke Semua Member
            </Link>

            <div className="mt-8 grid gap-10 rounded-2xl border border-[#e8e1e2] bg-white/95 p-6 md:grid-cols-12 md:p-10">
              <div className="md:col-span-5">
                <div className="flex aspect-3/4 items-center justify-center rounded-xl border border-[#e8e1e2] bg-[#d9d0d2]">
                  <span className="text-6xl font-light text-[#8b2436]">
                    {selectedMember.number}
                  </span>
                </div>
              </div>

              <div className="flex flex-col justify-center md:col-span-7">
                <span className="inline-block w-fit rounded-full bg-[#f8f6f5] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#8b2436]">
                  {selectedMember.number}
                </span>

                <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#292326] md:text-5xl">
                  {selectedMember.name}
                </h1>

                <p className="mt-4 text-sm leading-7 text-[#777176]">
                  {selectedMember.name} adalah member ke-{selectedMember.id} (
                  {selectedMember.number}) dari grup 24 anggota tripleS. Klik salah
                  satu unit di bawah untuk melihat penjelasan unit dan melihat
                  formasi membernya di halaman Profile.
                </p>

                <div className="mt-8 grid gap-4 border-t border-[#e8e1e2] pt-6 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#e8e1e2] bg-[#f8f6f5]/95 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#777176]">
                      Nomor S
                    </p>
                    <p className="mt-1 text-base font-semibold text-[#292326]">
                      {selectedMember.number}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#e8e1e2] bg-[#f8f6f5]/95 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#777176]">
                      Total Unit Tercatat
                    </p>
                    <p className="mt-1 text-base font-semibold text-[#292326]">
                      {memberUnitObjects.length} Dimension
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Daftar Unit (Dimension) yang Diikuti Member Ini */}
            <div className="mt-8 rounded-2xl border border-[#e8e1e2] bg-white/95 p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8b2436]">
                DIMENSION & UNIT
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-[#292326]">
                Unit yang Diikuti {selectedMember.name}
              </h2>

              {memberUnitObjects.length === 0 ? (
                <p className="mt-3 text-sm leading-6 text-[#777176]">
                  Belum ada data unit yang tercatat untuk {selectedMember.name}.
                </p>
              ) : (
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {memberUnitObjects.map((unit) => (
                    <Link
                      key={unit.id}
                      to={`/profile?unit=${unit.id}`}
                      className="group rounded-xl border border-[#e8e1e2] bg-[#f8f6f5]/95 p-5 transition hover:border-[#8b2436]"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-[#292326] group-hover:text-[#8b2436]">
                          {unit.label}
                        </h3>
                        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#8b2436] transition group-hover:bg-[#8b2436] group-hover:text-white">
                          Lihat Line-up →
                        </span>
                      </div>
                      {unit.info && (
                        <p className="mt-2 text-xs leading-6 text-[#777176]">
                          {unit.info.description}
                        </p>
                      )}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    )
  }

  // MODE 2: DAFTAR 24 MEMBER + FILTER & PENJELASAN UNIT
  const activeUnitObj =
    activeUnit !== 'all' ? UNITS.find((u) => u.id === activeUnit) : null
  const activeUnitInfo =
    activeUnit !== 'all' ? UNIT_DESCRIPTIONS[activeUnit] : null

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
        <section className="mx-auto max-w-7xl px-6 py-16">
          <div className="mb-10">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#e8a0ad]">
              Profile
            </p>

            <h1 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
              The 24 S of tripleS
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80">
              Pilih unit (Dimension) untuk membaca pengenalan unit dan melihat
              formasi membernya, atau klik kartu member untuk membuka profil
              detail.
            </p>
          </div>

          {/* Filter Unit & Search */}
          <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-[#e8e1e2] bg-white/95 p-5">
            <div className="w-full md:max-w-sm">
              <label htmlFor="member-search" className="sr-only">
                Cari member berdasarkan nama atau nomor S
              </label>
              <input
                id="member-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari nama atau nomor S (mis. S1, SeoYeon)..."
                className="w-full rounded-full border border-[#e8e1e2] bg-[#f8f6f5] px-4 py-2.5 text-sm text-[#292326] placeholder:text-[#777176] focus:border-[#8b2436] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {UNITS.map((unit) => {
                const isActive = activeUnit === unit.id
                return (
                  <button
                    key={unit.id}
                    type="button"
                    onClick={() => handleSelectUnit(unit.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                      isActive
                        ? 'bg-[#8b2436] text-white'
                        : 'border border-[#e8e1e2] bg-[#f8f6f5] text-[#292326] hover:border-[#8b2436] hover:text-[#8b2436]'
                    }`}
                  >
                    {unit.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* PANEL PENGENALAN UNIT SAAT UNIT TERTENTU DIPILIH (TANPA KOTAK LIST GANDA) */}
          {activeUnitObj && (
            <div className="mb-10 rounded-2xl border-l-4 border-[#8b2436] bg-white/95 p-6 shadow-xs md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8b2436]">
                    {activeUnitInfo?.tagline || 'Dimension tripleS'}
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold text-[#292326] md:text-3xl">
                    {activeUnitObj.label}
                  </h2>
                </div>

                <span className="rounded-full bg-[#f8f6f5] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#292326]">
                  {filteredMembers.length} Member
                </span>
              </div>

              <p className="mt-3 max-w-3xl text-sm leading-7 text-[#777176]">
                {activeUnitInfo?.description ||
                  `Menampilkan daftar member tripleS yang tergabung dalam unit ${activeUnitObj.label}.`}
              </p>
            </div>
          )}

          {/* Grid Kartu Member */}
          {filteredMembers.length === 0 ? (
            <div className="rounded-2xl border border-[#e8e1e2] bg-white/95 p-10 text-center">
              <p className="text-base font-semibold text-[#292326]">
                Tidak ada member yang cocok dengan pencarian atau filter unit.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  handleSelectUnit('all')
                }}
                className="mt-4 rounded-full border border-[#e8e1e2] bg-[#f8f6f5] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#8b2436] transition hover:border-[#8b2436] hover:bg-[#8b2436] hover:text-white"
              >
                Reset Pencarian & Filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {filteredMembers.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default Profile