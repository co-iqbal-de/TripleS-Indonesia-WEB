import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { members } from '../data/members'
import MemberCard from '../components/MemberCard'

const FILTER_GROUPS = [
  { id: 'all', label: 'Semua (24 S)' },
  { id: 's1-s8', label: 'S1 – S8' },
  { id: 's9-s16', label: 'S9 – S16' },
  { id: 's17-s24', label: 'S17 – S24' },
]

function getMemberSlug(member) {
  return `${member.number}-${member.name}`.toLowerCase()
}

function matchesFilterGroup(member, groupId) {
  if (groupId === 'all') return true
  if (groupId === 's1-s8') return member.id >= 1 && member.id <= 8
  if (groupId === 's9-s16') return member.id >= 9 && member.id <= 16
  if (groupId === 's17-s24') return member.id >= 17 && member.id <= 24
  return true
}

function Profile() {
  const { memberSlug } = useParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredMembers = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase()

    return members.filter((member) => {
      const groupOk = matchesFilterGroup(member, activeFilter)
      if (!groupOk) return false
      if (!keyword) return true

      return (
        member.name.toLowerCase().includes(keyword) ||
        member.number.toLowerCase().includes(keyword)
      )
    })
  }, [searchQuery, activeFilter])

  if (memberSlug) {
    const selectedMember = members.find(
      (member) => getMemberSlug(member) === memberSlug.toLowerCase()
    )

    if (!selectedMember) {
      return (
        <section className="mx-auto max-w-4xl px-6 py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8b2436]">
            Not Found
          </p>
          <h1 className="mt-3 text-3xl font-semibold text-[#292326]">
            Member tidak ditemukan.
          </h1>
          <p className="mt-3 text-sm leading-7 text-[#777176]">
            Slug profil yang dibuka belum sesuai dengan daftar S1 hingga S24.
          </p>
          <Link
            to="/profile"
            className="mt-6 inline-block bg-[#8b2436] px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#681a29]"
          >
            ← Kembali ke Profile
          </Link>
        </section>
      )
    }

    return (
      <section className="mx-auto max-w-6xl px-6 py-16">
        <Link
          to="/profile"
          className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[#8b2436] hover:underline"
        >
          ← Kembali ke Semua Member
        </Link>

        <div className="mt-8 grid gap-10 border border-[#e8e1e2] bg-white p-6 md:grid-cols-12 md:p-10">
          <div className="md:col-span-5">
            <div className="flex aspect-[3/4] items-center justify-center border border-[#e8e1e2] bg-[#e8e1e2]">
              <span className="text-6xl font-light text-[#8b2436]">
                {selectedMember.number}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center md:col-span-7">
            <span className="inline-block w-fit bg-[#f8f6f5] px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-[#8b2436]">
              {selectedMember.number}
            </span>

            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#292326] md:text-5xl">
              {selectedMember.name}
            </h1>

            <p className="mt-4 text-sm leading-7 text-[#777176]">
              Halaman profil untuk {selectedMember.name} ({selectedMember.number})
              disiapkan untuk memuat profil lengkap, fakta menarik, aktivitas dan
              unit (Dimension), lagu yang diikuti, serta media terkait setelah
              data terverifikasi dimasukkan.
            </p>

            <div className="mt-8 grid gap-4 border-t border-[#e8e1e2] pt-6 sm:grid-cols-2">
              <div className="border border-[#e8e1e2] bg-[#f8f6f5] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#777176]">
                  Nomor S
                </p>
                <p className="mt-1 text-base font-semibold text-[#292326]">
                  {selectedMember.number}
                </p>
              </div>

              <div className="border border-[#e8e1e2] bg-[#f8f6f5] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#777176]">
                  Nama Member
                </p>
                <p className="mt-1 text-base font-semibold text-[#292326]">
                  {selectedMember.name}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="border border-[#e8e1e2] bg-white p-6">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8b2436]">
              Fakta Menarik & Profil
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#777176]">
              Akan diisi dengan informasi profil dan fakta yang telah diverifikasi
              dari sumber resmi.
            </p>
          </div>

          <div className="border border-[#e8e1e2] bg-white p-6">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8b2436]">
              Aktivitas & Unit (Dimension)
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#777176]">
              Akan diisi dengan riwayat unit dan aktivitas resmi member.
            </p>
          </div>

          <div className="border border-[#e8e1e2] bg-white p-6">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8b2436]">
              Lagu yang Pernah Diikuti
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#777176]">
              Akan dihubungkan dengan katalog lagu dan rilisan pada halaman Music.
            </p>
          </div>

          <div className="border border-[#e8e1e2] bg-white p-6">
            <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8b2436]">
              Foto & Video Terkait
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#777176]">
              Akan merujuk pada tautan atau embed resmi yang terverifikasi.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-10">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#8b2436]">
          Profile
        </p>

        <h1 className="text-3xl font-semibold tracking-tight text-[#292326] md:text-5xl">
          The 24 S of tripleS
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#777176]">
          Jelajahi seluruh 24 member tripleS (S1–S24). Gunakan pencarian nama atau
          nomor S, serta filter rentang member di bawah ini.
        </p>
      </div>

      <div className="mb-10 flex flex-col gap-4 border-y border-[#e8e1e2] bg-white p-5 md:flex-row md:items-center md:justify-between">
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
            className="w-full border border-[#e8e1e2] bg-[#f8f6f5] px-4 py-2.5 text-sm text-[#292326] placeholder:text-[#777176] focus:border-[#8b2436] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {FILTER_GROUPS.map((group) => {
            const isActive = activeFilter === group.id
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setActiveFilter(group.id)}
                className={`px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                  isActive
                    ? 'bg-[#8b2436] text-white'
                    : 'border border-[#e8e1e2] bg-[#f8f6f5] text-[#292326] hover:border-[#8b2436] hover:text-[#8b2436]'
                }`}
              >
                {group.label}
              </button>
            )
          })}
        </div>
      </div>

      {filteredMembers.length === 0 ? (
        <div className="border border-[#e8e1e2] bg-white p-10 text-center">
          <p className="text-base font-semibold text-[#292326]">
            Tidak ada member yang cocok dengan pencarian atau filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('')
              setActiveFilter('all')
            }}
            className="mt-4 border border-[#e8e1e2] bg-[#f8f6f5] px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#8b2436]"
          >
            Reset Pencarian & Filter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {filteredMembers.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Profile