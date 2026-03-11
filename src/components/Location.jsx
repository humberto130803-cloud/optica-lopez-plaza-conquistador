import { motion } from 'framer-motion'
import { RiMapPinLine, RiPhoneLine, RiTimeLine } from 'react-icons/ri'
import { siteConfig } from '../siteConfig'

export default function Location() {
  const today = new Date().toLocaleDateString('es-PA', { weekday: 'long' })
  const todayCapitalized = today.charAt(0).toUpperCase() + today.slice(1)

  return (
    <section id="ubicacion" className="bg-[#3D2314] py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-10 bg-[#C88B4A]" />
            <span className="text-[#C88B4A] text-sm font-medium tracking-widest uppercase">Cómo llegarnos</span>
            <div className="h-px w-10 bg-[#C88B4A]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl text-[#FAF4EC]"
          >
            Visítanos en Plaza Conquistador
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Address */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#C88B4A]/20 flex items-center justify-center flex-shrink-0">
                <RiMapPinLine className="text-[#C88B4A] text-lg" />
              </div>
              <div>
                <div className="text-[#EDE4D6]/60 text-xs uppercase tracking-widest mb-1">Dirección</div>
                <div className="text-[#FAF4EC] font-medium">{siteConfig.business.address}</div>
                <div className="text-[#EDE4D6]/70 text-sm">{siteConfig.business.city}</div>
                <div className="text-[#EDE4D6]/60 text-xs mt-1">Frente al Don Lee · Av. Domingo Díaz</div>
              </div>
            </div>

            {/* Phone */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#C88B4A]/20 flex items-center justify-center flex-shrink-0">
                <RiPhoneLine className="text-[#C88B4A] text-lg" />
              </div>
              <div>
                <div className="text-[#EDE4D6]/60 text-xs uppercase tracking-widest mb-1">Teléfono</div>
                <a href={`tel:${siteConfig.business.phone}`} className="text-[#FAF4EC] font-medium hover:text-[#C88B4A] transition-colors">
                  {siteConfig.business.phone}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#C88B4A]/20 flex items-center justify-center flex-shrink-0">
                <RiTimeLine className="text-[#C88B4A] text-lg" />
              </div>
              <div className="flex-1">
                <div className="text-[#EDE4D6]/60 text-xs uppercase tracking-widest mb-3">Horario de atención</div>
                <div className="space-y-2">
                  {siteConfig.hours.map((h, i) => (
                    <div key={i} className="flex justify-between items-center py-1.5 border-b border-[#C88B4A]/10 last:border-0">
                      <span className={`text-sm ${h.day === todayCapitalized ? 'text-[#E4B870] font-semibold' : 'text-[#EDE4D6]/80'}`}>
                        {h.day}
                      </span>
                      <span className={`text-sm ${h.day === todayCapitalized ? 'text-[#E4B870] font-semibold' : 'text-[#EDE4D6]/60'}`}>
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-[#EDE4D6]/40 text-xs mt-3">* Horario completo por confirmar con el negocio</p>
              </div>
            </div>

            {/* WhatsApp button */}
            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#C88B4A] hover:bg-[#E4B870] text-[#3D2314] font-semibold px-6 py-3.5 rounded-full transition-all duration-200 hover:shadow-xl w-fit"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.558 4.118 1.533 5.846L.057 23.517a.5.5 0 00.613.614l5.761-1.503A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.942 0-3.764-.5-5.348-1.376L3.5 21.5l.898-3.089A9.955 9.955 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
              </svg>
              Escríbenos por WhatsApp
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden border border-[#C88B4A]/20 h-80 md:h-96"
          >
            <iframe
              title="Óptica López Plaza Conquistador"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.6879893088136!2d-79.47516442500949!3d9.019816891087756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8facc4b01b7%3A0x1234567890abcdef!2sOptica%20Lopez%20Plaza%20Conquistador!5e0!3m2!1ses!2spa!4v1710000000000!5m2!1ses!2spa"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
