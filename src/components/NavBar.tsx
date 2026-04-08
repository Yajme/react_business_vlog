import { useState } from "react"
import { PenLine, Menu, X } from "lucide-react"
import { NavLink } from "react-router-dom"

const navLinks = [
  { id: 1, label: "Home", to: "/", end: true },
  { id: 2, label: "Blogs", to: "/blogs", end: false },
  { id: 3, label: "Contact", to: "/contact", end: false },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-4 py-2 rounded-lg transition-all duration-300 font-medium ${
      isActive
        ? "bg-blue-600 text-white md:shadow-lg scale-105"
        : "text-gray-700 hover:bg-blue-100 hover:text-blue-600"
    }`

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <NavLink
            to="/"
            className="text-2xl font-bold text-blue-600 hover:scale-105 transition-transform"
          >
            <div className="flex gap-3 items-center">
              <PenLine />
              BusinessBlog
            </div>
          </NavLink>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.id}
                to={link.to}
                end={link.end}
                className={navLinkClass}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-gray-700 hover:text-blue-600 transition-colors"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300
            ${menuOpen ? "max-h-64 pb-4" : "max-h-0"}`}
        >
          <div className="flex flex-col gap-2 border-t border-gray-100 pt-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.id}
                to={link.to}
                end={link.end}
                className={navLinkClass}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>

      </div>
    </nav>
  )
}

export default Navbar