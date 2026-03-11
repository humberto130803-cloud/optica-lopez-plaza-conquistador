import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=1600&auto=format&fit=crop"
          alt="Armazones de lentes"
          className="w-full h-full object-cover"
        />
        {/* Warm overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#3D2314]/85 via-[#6B3F1F]/70 to-[#3D2314]/80" />
        {/* Subtle texture overlay */}
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'4\' height=\'4\'%3E%3Crect width=\'4\' height=\'4\' fill=\'%23FAF4EC\' opacity=\'0.3\'/%3E%3Crect width=\'1\' height=\'1\' fill=\'%23C88B4A\' opacity=\'0.4\'/%3E%3C/svg%3E")' }}
        />
      </div>

      {/* Decorative organic shape */}
      <div className="absolute top-0 right-0 w-1/2 h-full z-0 pointer-events-none opacity-10">
        <svg viewBox="0 0 600 800" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path d="M500 0C400 100 600 200 500 350C400 500 650 600 500 800H600V0H500Z" fill="#E4B870"/>
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="h-px w-12 bg-[#C88B4A]" />
            <span className="text-[#C88B4A] text-sm font-medium tracking-widest uppercase">Plaza Conquistador · Panamá</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading text-5xl md:text-6xl lg:text-7xl text-[#FAF4EC] leading-tight mb-6"
          >
            Ver bien es{' '}
            <em className="not-italic text-[#E4B870]">vivir mejor</em>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-[#EDE4D6]/90 text-lg md:text-xl leading-relaxed mb-10 max-w-lg"
          >
            Exámenes visuales con optometrista licenciada, gran variedad de armazones para toda la familia y precios hasta la mitad de la competencia.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C88B4A] hover:bg-[#E4B870] text-[#3D2314] font-semibold px-7 py-3.5 rounded-full text-base transition-all duration-200 hover:shadow-xl hover:scale-105 inline-flex items-center gap-2"
            >
              <span>Pedir cita por WhatsApp</span>
            </a>
            <a
              href="#servicios"
              className="border border-[#EDE4D6]/50 hover:border-[#C88B4A] text-[#EDE4D6] hover:text-[#C88B4A] font-medium px-7 py-3.5 rounded-full text-base transition-all duration-200"
            >
              Ver servicios
            </a>
          </motion.div>

          {/* Rating badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-10 inline-flex items-center gap-3 bg-[#FAF4EC]/10 backdrop-blur-sm border border-[#C88B4A]/30 rounded-2xl px-5 py-3"
          >
            <div className="flex text-[#E4B870] text-lg">{'★★★★★'}</div>
            <div>
              <span className="text-[#FAF4EC] font-semibold text-sm">4.7 / 5 en Google</span>
              <span className="text-[#EDE4D6]/60 text-xs ml-2">· {siteConfig.business.reviewCount} reseñas</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-6 h-10 border-2 border-[#C88B4A]/50 rounded-full flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 bg-[#C88B4A] rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
