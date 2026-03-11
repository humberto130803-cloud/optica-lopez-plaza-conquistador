import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function CTA() {
  return (
    <section
      className="relative py-24 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1508296695146-257a814070b4?w=1600&auto=format&fit=crop"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#3D2314]/90 to-[#3D2314]/95" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Decorative element */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-16 bg-[#C88B4A]/50" />
            <span className="text-[#C88B4A] text-2xl">◎</span>
            <div className="h-px w-16 bg-[#C88B4A]/50" />
          </div>

          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-[#FAF4EC] leading-tight mb-6">
            ¿Listo para ver{' '}
            <em className="not-italic text-[#E4B870]">con claridad</em>?
          </h2>

          <p className="text-[#EDE4D6]/80 text-xl leading-relaxed mb-10 max-w-xl mx-auto">
            Agenda tu examen visual hoy. Atención personalizada, precios justos y la mayor variedad de armazones en Plaza Conquistador.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C88B4A] hover:bg-[#E4B870] text-[#3D2314] font-semibold px-9 py-4 rounded-full text-lg transition-all duration-200 hover:shadow-2xl hover:scale-105 inline-block"
            >
              Pedir cita por WhatsApp
            </a>
            <a
              href={`tel:${siteConfig.business.phone}`}
              className="border-2 border-[#EDE4D6]/30 hover:border-[#C88B4A] text-[#EDE4D6] hover:text-[#C88B4A] font-medium px-9 py-4 rounded-full text-lg transition-all duration-200 inline-block"
            >
              Llamar: {siteConfig.business.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
