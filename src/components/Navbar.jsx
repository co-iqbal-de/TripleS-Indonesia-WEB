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
    <header className="sticky top-0 z-50 border-b border-[#e8e1e2] bg-[#f8f6f5]/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <NavLink to="/" className="text-xl font-bold tracking-wider text-[#8b2436]">
          tripleS
          <span className="ml-2 text-xs font-normal tracking-normal text-[#777]">
            INDONESIA
          </span>
        </NavLink>

        <div className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `text-sm transition-colors ${
                  isActive
                    ? 'font-semibold text-[#8b2436]'
                    : 'text-[#5c5558] hover:text-[#8b2436]'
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