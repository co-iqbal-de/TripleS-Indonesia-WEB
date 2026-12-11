
import { Link, Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

const OFFICIAL_LINKS = [
  { label: 'Official Japan Site', href: 'https://www.triples-official.jp/' },
  { label: 'Official YouTube', href: 'https://www.youtube.com/@triplescosmos' },
  { label: 'Official X', href: 'https://x.com/triplescosmos' },
  { label: 'Official Instagram', href: 'https://www.instagram.com/triplescosmos/' },
]

const SITE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Profile', to: '/profile' },
  { label: 'Music', to: '/music' },
  { label: 'Universe', to: '/universe' },
  { label: 'News', to: '/news' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'WAV Zone', to: '/wav-zone' },
]

function MainLayout() {
  return (
    <div className="min-h-screen bg-[#151313] text-[#eee9e6]">
      <Navbar />

      <main>
        <Outlet />
      </main>

      <footer className="border-t border-white/[0.04] bg-[#090909] px-6 py-14 md:px-10 lg:px-12">
        <div className="grid w-full gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link
              to="/"
              className="inline-block text-3xl font-semibold tracking-tight text-white transition hover:text-[#c18b96] md:text-4xl"
            >
              tripleS
            </Link>

            <p className="mt-2 text-[10px] tracking-[0.25em] text-[#a66c79]">
              INDONESIA · UNOFFICIAL FANPAGE
            </p>

            <p className="mt-6 max-w-sm text-xs leading-7 text-[#8f8585]">
              Ruang informasi dan arsip fanpage tripleS berbahasa Indonesia untuk WAV di Indonesia.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c18b96]">
              Explore
            </h2>

            <ul className="mt-5 space-y-3 text-sm text-[#8f8585]">
              {SITE_LINKS.map(item => (
                <li key={item.to}>
                  <Link to={item.to} className="transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c18b96]">
              Official Channels
            </h2>

            <ul className="mt-5 space-y-3 text-sm text-[#8f8585]">
              {OFFICIAL_LINKS.map(item => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    {item.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#c18b96]">
              About
            </h2>

            <p className="mt-5 text-xs leading-7 text-[#8f8585]">
              Independent fan project. Not affiliated with MODHAUS or tripleS.
            </p>
          </div>
        </div>

        <div className="mt-14 flex w-full flex-col justify-between gap-3 border-t border-white/10 pt-6 text-[10px] tracking-wide text-[#655d5e] sm:flex-row">
          <p>© tripleS Indonesia — Unofficial Fanpage</p>
          <p>Made for WAV in Indonesia</p>
        </div>
      </footer>
    </div>
  )
}

export default MainLayout