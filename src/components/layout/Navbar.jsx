import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import ThemeToggle from '../ui/ThemeToggle'
import { cn } from '../../utils/cn'

const navItems = [
  { to: '/guide', label: 'The Guide' },
  { to: '/anatomy', label: 'The Anatomy' },
  { to: '/chronicles', label: 'Chronicles' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <nav className="sticky top-0 z-50 bg-light/90 dark:bg-dark/90 backdrop-blur-sm border-b border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 items-center h-16">
            {/* Left: Nav Links */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.slice(0, 2).map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'text-sm font-medium uppercase tracking-wide transition-colors duration-200',
                      isActive
                        ? 'text-macha-red'
                        : 'text-zinc-700 dark:text-zinc-300 hover:text-macha-red dark:hover:text-cempasuchil'
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>

            {/* Center: Logo */}
            <div className="flex justify-center">
              <NavLink
                to="/"
                className="font-street text-3xl tracking-tighter uppercase text-center hover:text-macha-red dark:hover:text-cempasuchil transition-colors"
              >
                La Calle
              </NavLink>
            </div>

            {/* Right: Theme Toggle + Chronicles */}
            <div className="hidden md:flex items-center justify-end space-x-6">
              <NavLink
                to="/chronicles"
                className={({ isActive }) =>
                  cn(
                    'text-sm font-medium uppercase tracking-wide transition-colors duration-200',
                    isActive
                      ? 'text-macha-red'
                      : 'text-zinc-700 dark:text-zinc-300 hover:text-macha-red dark:hover:text-cempasuchil'
                  )
                }
              >
                Chronicles
              </NavLink>
              <ThemeToggle />
            </div>

            {/* Mobile: Hamburger */}
            <div className="flex md:hidden justify-end">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 text-zinc-700 dark:text-zinc-300 hover:text-macha-red"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-light dark:bg-dark md:hidden">
          <div className="flex flex-col items-center justify-center h-full space-y-8">
            <NavLink
              to="/"
              onClick={() => setIsOpen(false)}
              className="font-street text-4xl tracking-tighter uppercase hover:text-macha-red"
            >
              La Calle
            </NavLink>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setIsOpen(false)}
                className="font-street text-2xl uppercase tracking-wide hover:text-macha-red transition-colors"
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar
