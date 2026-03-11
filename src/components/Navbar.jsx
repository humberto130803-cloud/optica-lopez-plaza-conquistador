import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RiMenuLine, RiCloseLine } from 'react-icons/ri'
import { siteConfig } from '../siteConfig'

const navLinks = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#sobre-nosotros', label: 'Nosotros' },
  { href: '#resenas', label: 'Reseñas' },
  { href: '#ubicacion', label: 'Ubicación' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#3D2314]/95 backdrop-blur-sm shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex items-center gap-3">
          <img src="/logo.jpg" alt="Óptica López" className="h-10 w-10 rounded-full object-cover object-center border-2 border-[#C88B4A]/60" />
          <div className="leading-tight">
            <span className="block font-heading font-semibold text-[#FAF4EC] text-base">Óptica López</span>
            <span className="block text-[#C88B4A] text-xs tracking-widest uppercase">Plaza Conquistador</span>
          </div>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7">
          {navLinks.map(link => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[#EDE4D6]/80 hover:text-[#C88B4A] text-sm font-medium transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C88B4A] hover:bg-[#E4B870] text-[#3D2314] font-semibold text-sm px-5 py-2 rounded-full transition-all duration-200 hover:shadow-lg"
            >
              WhatsApp
            </a>
          </li>
        </ul>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-[#FAF4EC] text-2xl p-1"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          {open ? <RiCloseLine /> : <RiMenuLine />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#3D2314] border-t border-[#C88B4A]/20"
          >
            <ul className="flex flex-col py-4 px-5 gap-4">
              {navLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-[#EDE4D6] text-base font-medium block py-1"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.business.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#C88B4A] text-[#3D2314] font-semibold text-sm px-5 py-2.5 rounded-full inline-block mt-1"
                >
                  Escríbenos por WhatsApp
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
