import { useState } from 'react'
import { members } from '../data/members'
import MemberCard from './MemberCard'
import MemberAlbumModal from './MemberAlbumModal'

function MemberSection() {
  const [selectedMember, setSelectedMember] = useState(null)

  return (
    <section id="members" className="mx-auto max-w-7xl px-6 py-24">

      <div className="mb-12">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#8b2436]">
          Meet the members
        </p>

        <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
          24 S, One Universe.
        </h2>

        <p className="mt-4 max-w-xl text-sm leading-7 text-[#777176]">
          Kenali seluruh member tripleS dan temukan keunikan
          masing-masing dari mereka.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {members.map((member) => (
          <MemberCard
            key={member.id}
            member={member}
            onSelect={(picked) => setSelectedMember(picked)}
          />
        ))}
      </div>

      <MemberAlbumModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
      />

    </section>
  )
}

export default MemberSection
