import { Link, Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

const OFFICIAL_LINKS = [
  { label: 'Official Japan Site', href: 'https://www.triples-official.jp/' },
  { label: 'Official YouTube', href: 'https://www.youtube.com/@triplescosmos' },
  { label: 'Official X', href: 'https://x.com/triplescosmos' },
  { label: 'Official Instagram', href: 'https://www.instagram.com/triplescosmos/' },
]

function MainLayout() {
  return (
    <div className="min-h-screen bg-[#f8f6f5] text-[#292326]">
      <Navbar />

      <main>
        <Outlet />
      </main>

      <footer className="border-t border-[#e8e1e2] bg-white px-6 py-12">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="text-sm font-semibold tracking-tight text-[#292326]">
              tripleS <span className="text-xs font-normal uppercase tracking-widest text-[#8b2436]">Indonesia</span>
            </p>
            <p className="mt-3 max-w-md text-xs leading-6 text-[#777176]">
              Disclaimer: Website ini adalah proyek fanpage independen berbahasa
              Indonesia dan bukan situs resmi MODHAUS maupun tripleS.
            </p>
            <p className="mt-2 text-xs leading-6 text-[#777176]">
              Sumber informasi: situs resmi tripleS Jepang, kanal YouTube resmi,
              serta pengumuman dan media sosial resmi yang diverifikasi.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b2436]">
              Navigasi
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#292326]">
              <li><Link to="/" className="hover:text-[#8b2436]">Home</Link></li>
              <li><Link to="/profile" className="hover:text-[#8b2436]">Profile</Link></li>
              <li><Link to="/music" className="hover:text-[#8b2436]">Music</Link></li>
              <li><Link to="/universe" className="hover:text-[#8b2436]">Universe</Link></li>
              <li><Link to="/news" className="hover:text-[#8b2436]">News</Link></li>
              <li><Link to="/gallery" className="hover:text-[#8b2436]">Gallery</Link></li>
              <li><Link to="/wav-zone" className="hover:text-[#8b2436]">WAV Zone</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b2436]">
              Kanal Resmi
            </p>
            <ul className="mt-3 space-y-2 text-xs text-[#292326]">
              {OFFICIAL_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#8b2436]"
                  >
                    {item.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-7xl flex-col justify-between gap-2 border-t border-[#e8e1e2] pt-6 text-xs text-[#777176] sm:flex-row">
          <p>tripleS Indonesia — Unofficial Fanpage</p>
          <p>Untuk WAV & penggemar tripleS di Indonesia</p>
        </div>
      </footer>
    </div>
  )
}

export default MainLayout