function MemberCard({ member, onSelect }) {
  const handleClick = (e) => {
    if (onSelect) {
      e.preventDefault()
      onSelect(member)
    }
  }

  return (
    <a
      href={`#${member.number.toLowerCase()}-${member.name.toLowerCase()}`}
      onClick={handleClick}
      className="group block w-full text-left"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-[#e8e1e2]">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-5xl font-light text-[#b9aeb1]">
            {member.number}
          </span>
        </div>

        <span className="absolute left-3 top-3 bg-white/90 px-2 py-1 text-xs font-semibold text-[#8b2436]">
          {member.number}
        </span>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <h3 className="font-semibold text-[#292326] group-hover:text-[#8b2436]">
          {member.name}
        </h3>

        <span className="text-xs text-[#999]">
          Explore →
        </span>
      </div>
    </a>
  )
}

export default MemberCard