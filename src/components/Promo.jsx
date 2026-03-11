import { motion } from 'framer-motion'

export default function Promo() {
  return (
    <section
      className="relative py-24 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1493476523860-a6de6ce1b0c3?w=1400&auto=format&fit=crop"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#3D2314]/95 via-[#3D2314]/80 to-[#3D2314]/50" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="max-w-lg">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-[#C88B4A] text-[#3D2314] font-semibold text-xs tracking-widest uppercase px-4 py-1.5 rounded-full mb-6">
              ¿Por qué elegirnos?
            </span>

            <h2 className="font-heading text-4xl md:text-5xl text-[#FAF4EC] leading-tight mb-6">
              La misma calidad,{' '}
              <span className="text-[#E4B870]">la mitad del precio</span>
            </h2>

            <p className="text-[#EDE4D6]/80 text-lg leading-relaxed mb-8">
              Nuestros clientes nos dicen que en otras ópticas cobran el doble. En Óptica López no creemos que ver bien deba ser un lujo. Precios justos, atención profesional, resultados reales.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-10">
              {[
                { number: '2×', desc: 'Más económico que la competencia' },
                { number: '★ 4.7', desc: 'Satisfacción promedio Google' },
                { number: '⚡', desc: 'Entrega rápida de lentes' },
                { number: '👨‍👩‍👧', desc: 'Atención para toda la familia' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-[#FAF4EC]/8 border border-[#C88B4A]/25 rounded-2xl p-4"
                >
                  <div className="text-[#E4B870] text-xl font-bold mb-1">{item.number}</div>
                  <div className="text-[#EDE4D6]/70 text-xs">{item.desc}</div>
                </motion.div>
              ))}
            </div>

            <a
              href="https://wa.me/5072171903"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#C88B4A] hover:bg-[#E4B870] text-[#3D2314] font-semibold px-8 py-3.5 rounded-full inline-block transition-all duration-200 hover:shadow-xl"
            >
              Escríbenos hoy
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
