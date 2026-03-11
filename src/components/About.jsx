import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="sobre-nosotros" className="bg-[#FAF4EC] py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="/logo.jpg"
                alt="Fachada Óptica López Plaza Conquistador"
                className="w-full h-80 md:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3D2314]/40 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-5 md:bottom-6 md:right-6 bg-[#3D2314] text-[#FAF4EC] rounded-2xl px-5 py-4 shadow-xl">
              <div className="font-heading text-2xl text-[#E4B870]">4.7 ★</div>
              <div className="text-xs text-[#EDE4D6]/80 mt-0.5">en Google Maps</div>
            </div>
            {/* Organic shape accent */}
            <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-[#C88B4A]/15 blur-xl" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-10 bg-[#C88B4A]" />
              <span className="text-[#C88B4A] text-sm font-medium tracking-widest uppercase">Quiénes somos</span>
            </div>

            <h2 className="font-heading text-4xl md:text-5xl text-[#3D2314] leading-tight mb-6">
              Tu óptica de confianza en Plaza Conquistador
            </h2>

            <p className="text-[#7A5B42] text-lg leading-relaxed mb-5">
              En <strong className="text-[#3D2314]">Óptica López</strong> creemos que ver bien no debería costar una fortuna. Desde nuestra sucursal en Plaza Conquistador, atendemos a familias panameñas con el mismo cuidado y dedicación de siempre.
            </p>

            <p className="text-[#7A5B42] leading-relaxed mb-8">
              Nuestra <strong className="text-[#3D2314]">optometrista licenciada, la Licenciada Moscoso</strong>, ofrece consultas visuales completas con atención personalizada. Nuestro equipo del counter está siempre listo para ayudarte a encontrar el armazón perfecto.
            </p>

            {/* Key points */}
            <ul className="space-y-3">
              {[
                'Optometrista licenciada con atención personalizada',
                'Precios hasta la mitad de la competencia',
                'Gran variedad de armazones para toda la familia',
                'Entrega rápida de lentes terminados',
              ].map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#C88B4A]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="w-2 h-2 rounded-full bg-[#C88B4A]" />
                  </span>
                  <span className="text-[#3D2314] text-sm">{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
