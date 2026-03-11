import { siteConfig } from '../siteConfig'

export default function Footer() {
  return (
    <footer className="bg-[#2A1A0D] py-12 border-t border-[#C88B4A]/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.jpg" alt="Óptica López" className="h-10 w-10 rounded-full object-cover border border-[#C88B4A]/40" />
              <div>
                <div className="font-heading text-[#FAF4EC] font-semibold">Óptica López</div>
                <div className="text-[#C88B4A] text-xs tracking-widest uppercase">Plaza Conquistador</div>
              </div>
            </div>
            <p className="text-[#EDE4D6]/50 text-sm leading-relaxed">
              Tu óptica de confianza en Ciudad de Panamá. Atención personalizada, precios justos y la mejor variedad de armazones para toda la familia.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-[#C88B4A] font-semibold text-sm uppercase tracking-widest mb-4">Navegar</h4>
            <ul className="space-y-2.5">
              {[
                { href: '#inicio', label: 'Inicio' },
                { href: '#servicios', label: 'Servicios' },
                { href: '#sobre-nosotros', label: 'Nosotros' },
                { href: '#resenas', label: 'Reseñas' },
                { href: '#ubicacion', label: 'Ubicación' },
              ].map(link => (
                <li key={link.href}>
                  <a href={link.href} className="text-[#EDE4D6]/60 hover:text-[#C88B4A] text-sm transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[#C88B4A] font-semibold text-sm uppercase tracking-widest mb-4">Contacto</h4>
            <ul className="space-y-2.5 text-sm text-[#EDE4D6]/60">
              <li>{siteConfig.business.address}</li>
              <li>{siteConfig.business.city}</li>
              <li>
                <a href={`tel:${siteConfig.business.phone}`} className="hover:text-[#C88B4A] transition-colors">
                  Tel: {siteConfig.business.phone}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.business.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C88B4A] transition-colors"
                >
                  WhatsApp disponible
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#C88B4A]/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[#EDE4D6]/35">
          <span>© {new Date().getFullYear()} Óptica López | Plaza Conquistador. Todos los derechos reservados.</span>
          <span>
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C88B4A]/70 hover:text-[#C88B4A] transition-colors"
            >
              Axiom Software &amp; AI Solutions
            </a>
          </span>
        </div>
      </div>
    </footer>
  )
}
