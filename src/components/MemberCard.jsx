import { Link } from 'react-router-dom'

function MemberCard({ member }) {
  const slug = `${member.number}-${member.name}`.toLowerCase()

  return (
    <Link
      to={`/profile/${slug}`}
      className="group block border border-[#e8e1e2] bg-white transition hover:border-[#8b2436]"
    >
      <div className="relative aspect-3/4 overflow-hidden bg-[#d9d0d2]">
        <span className="absolute right-3 top-3 z-10 text-sm font-semibold tracking-wider text-white drop-shadow-sm">
          {member.number}
        </span>

        <div className="flex h-full items-center justify-center transition duration-500 group-hover:scale-105">
          <span className="text-4xl font-light tracking-[0.16em] text-white/65 transition group-hover:text-[#8b2436]/80">
            {member.number}
          </span>
        </div>

        <div className="absolute inset-x-0 bottom-0 bg-[#292326]/70 px-3 py-2.5 text-center text-white backdrop-blur-[2px] transition group-hover:bg-[#8b2436]/90">
          <p className="text-sm font-semibold tracking-wide">{member.name}</p>
          <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-white/80">
            {member.number}
          </p>
        </div>
      </div>
    </Link>
  )
}

export default MemberCard