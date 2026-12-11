
import { NavLink } from 'react-router-dom'

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Profile', path: '/profile' },
  { name: 'Music', path: '/music' },
  { name: 'Universe', path: '/universe' },
  { name: 'News', path: '/news' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'WAV Zone', path: '/wav-zone' },
]

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#151313]/95 text-[#eee9e6] backdrop-blur-xl">
      <nav className="flex w-full items-center justify-between gap-8 px-6 py-5 md:px-10 lg:px-12">

        {/* LOGO */}
        <NavLink
          to="/"
          className="shrink-0 text-3xl font-semibold tracking-tight text-white transition duration-300 hover:text-[#c18b96] md:text-4xl"
        >
          tripleS
          <span className="ml-2 text-[10px] font-normal tracking-[0.2em] text-[#a69b9b] md:text-xs">
            INDONESIA
          </span>
        </NavLink>

        {/* NAVIGATION */}
        <div className="flex min-w-0 items-center gap-5 overflow-x-auto whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-7">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `relative shrink-0 py-2 text-xs tracking-wide transition-colors duration-200 md:text-sm after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#a66c79] after:transition-all after:duration-300 ${
                  isActive
                    ? 'font-semibold text-white after:w-full'
                    : 'text-[#aaa0a0] after:w-0 hover:text-white hover:after:w-full'
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

      </nav>
    </header>
  )
}

export default Navbar