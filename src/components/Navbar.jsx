import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import tripleSLogo from '../assets/TripleSlogo.png'

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Profile', path: '/profile' },
  { name: 'Music', path: '/music' },
  { name: 'Universe', path: '/universe' },
  { name: 'News', path: '/news' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'WAV Zone', path: '/wav-zone' },
]

const COSMO_PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.modhaus.cosmo'

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 24)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 backdrop-blur-xl transition-colors duration-300 ${
        isScrolled
          ? 'border-b border-white/15 bg-[#1e171a]/95 text-[#eee9e6] shadow-md'
          : 'border-b border-white/10 bg-[#151313]/70 text-[#eee9e6]'
      }`}
    >
      <nav className="flex w-full items-center justify-between gap-4 px-5 py-4 md:gap-8 md:px-10 lg:px-12">
        {/* LOGO + TEKS INDONESIA */}
        <NavLink
          to="/"
          className="group flex shrink-0 items-center gap-2.5 transition duration-300"
          aria-label="tripleS Indonesia Home"
        >
          <img
            src={tripleSLogo}
            alt="tripleS"
            className="h-15 w-auto object-contain brightness-200 invert transition duration-300 group-hover:opacity-85 md:h-18"
          />
          <span className="border-l border-white/25 pl-2.5 text-[10px] font-medium uppercase tracking-[0.26em] text-[#c7b8bc] transition group-hover:text-white md:text-[11px]">
            Indonesia
          </span>
        </NavLink>

        {/* NAVIGATION + TOMBOL COSMO GOOGLE PLAY */}
        <div className="flex min-w-0 items-center gap-5 md:gap-6">
          <div className="flex min-w-0 items-center gap-4 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-6">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `relative shrink-0 py-2 text-xs tracking-wide transition-colors duration-200 md:text-sm after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#a66c79] after:transition-all after:duration-300 ${
                    isActive
                      ? 'font-semibold text-white after:w-full'
                      : 'text-[#b5abab] after:w-0 hover:text-white hover:after:w-full'
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </div>

          <a    
            href={COSMO_PLAY_STORE_URL}
            target="_blank"
            rel="noreferrer"
            className="group/cosmo hidden shrink-0 items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-4 py-1.5 text-[11px] font-medium tracking-wide text-white/90 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e8a0ad]/70 hover:bg-[#8b2436] hover:text-white hover:shadow-[0_6px_20px_rgba(139,36,54,0.35)] active:translate-y-0 lg:inline-flex"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 fill-current text-[#e8a0ad] transition-transform duration-300 group-hover/cosmo:translate-x-0.5 group-hover/cosmo:text-white"
            >
              <path d="M3.61 1.814L13.793 12 3.61 22.186a1.96 1.96 0 0 1-.61-1.43V3.244c0-.55.23-1.06.61-1.43zm10.89 10.893l2.927 2.927-11.83 6.737 8.903-9.664zm3.8-2.088l2.634 1.501c.74.422.74 1.338 0 1.76l-2.634 1.501-3.173-3.173 3.173-3.173zM5.597 2.366l11.83 6.737-2.927 2.927-8.903-9.664z" />
            </svg>
            <span>COSMO</span>
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar