import { NavLink } from 'react-router-dom'
import { HeartIcon, BookmarkIcon } from './Icons'

const links = [
  { to: '/', label: 'Katalog' },
  { to: '/about', label: 'Biz haqimizda' },
  { to: '/contact', label: 'Aloqa' },
]

const Header = ({ likedCount, savedCount }) => (
  <header className="border-b border-gray-200">
    <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
      <NavLink to="/" className="text-2xl font-bold text-[#7000ff]">uzum</NavLink>
      <nav className="flex items-center gap-6 text-sm">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className={({ isActive }) => (isActive ? 'text-[#7000ff] font-semibold' : 'text-gray-600 hover:text-[#7000ff]')}
          >
            {l.label}
          </NavLink>
        ))}

        <NavLink to="/liked" className={({ isActive }) => `relative ${isActive ? 'text-[#7000ff]' : 'text-gray-600'}`}>
          <HeartIcon />
          {likedCount > 0 && <span className="absolute -top-2 -right-2 bg-[#ff3040] text-white text-[10px] rounded-full px-1.5">{likedCount}</span>}
        </NavLink>

        <NavLink to="/saved" className={({ isActive }) => `relative ${isActive ? 'text-[#7000ff]' : 'text-gray-600'}`}>
          <BookmarkIcon />
          {savedCount > 0 && <span className="absolute -top-2 -right-2 bg-[#ff3040] text-white text-[10px] rounded-full px-1.5">{savedCount}</span>}
        </NavLink>
      </nav>
    </div>
  </header>
)

export default Header
