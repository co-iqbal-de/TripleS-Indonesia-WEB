import { useEffect } from 'react'

const SHORT_BIO_BY_NUMBER = {
  S1: 'SeoYeon (S1) adalah member pertama yang diperkenalkan dalam proyek tripleS, menandai awal perjalanan 24 S menuju satu Dimension utama.',
}

function MemberAlbumModal({ member, onClose }) {
  useEffect(() => {
    if (!member) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [member, onClose])

  if (!member) return null

  const bioText =
    SHORT_BIO_BY_NUMBER[member.number] ||
    `Biografi singkat untuk ${member.name} (${member.number}) akan dilengkapi pada tahap pengisian data terverifikasi.`

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-[#292326]/55 px-4 py-8 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="member-album-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl cursor-default border border-[#e8e1e2] bg-[#f8f6f5] p-6 shadow-2xl md:p-8"
      >
        <div className="flex items-center justify-between border-b border-[#e8e1e2] pb-4">
          <div className="flex items-center gap-3">
            <span className="bg-[#8b2436] px-2.5 py-1 text-xs font-semibold text-white">
              {member.number}
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#777176]">
              Album Edition
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="border border-[#e8e1e2] bg-white px-3 py-1 text-xs font-medium text-[#292326] hover:border-[#8b2436] hover:text-[#8b2436]"
          >
            Tutup ✕
          </button>
        </div>

        <div className="mt-6 grid items-center gap-6 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <div className="border border-[#e8e1e2] bg-white p-2.5">
              <div className="flex aspect-[3/4] items-center justify-center bg-[#e8e1e2]">
                <span className="text-5xl font-light text-[#8b2436]">
                  {member.number}
                </span>
              </div>
              <p className="mt-2 text-center text-xs font-medium text-[#292326]">
                {member.number} · {member.name}
              </p>
            </div>
          </div>

          <div className="sm:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8b2436]">
              Biografi Singkat
            </p>
            <h2
              id="member-album-title"
              className="mt-2 text-3xl font-semibold text-[#292326]"
            >
              {member.name}
            </h2>
            <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#777176]">
              Member {member.number} — tripleS
            </p>
            <p className="mt-4 border-t border-[#e8e1e2] pt-4 text-sm leading-7 text-[#292326]">
              {bioText}
            </p>
            <p className="mt-5 text-xs text-[#777176]">
              Klik di luar kotak album untuk menutup dan kembali ke Home.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MemberAlbumModal