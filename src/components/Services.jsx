import { motion } from 'framer-motion'
import { RiEyeLine, RiGlassesLine, RiHeartLine, RiTimeLine, RiMoneyDollarCircleLine, RiContactsLine } from 'react-icons/ri'

const services = [
  {
    Icon: RiEyeLine,
    title: 'Examen Visual',
    description: 'Consulta optométrica completa con la Licenciada Moscoso. Evaluamos tu salud visual con precisión y cuidado.',
  },
  {
    Icon: RiGlassesLine,
    title: 'Lentes Recetados',
    description: 'La mayor variedad de armazones para hombre, mujer y niños. Encuentra tu estilo al mejor precio.',
  },
  {
    Icon: RiContactsLine,
    title: 'Lentes de Contacto',
    description: 'Consulta disponibilidad de lentes de contacto adaptados a tu prescripción y estilo de vida.',
  },
  {
    Icon: RiHeartLine,
    title: 'Atención Familiar',
    description: 'Atendemos adultos, parejas e hijos en una sola visita. Toda la familia bien cuidada bajo un mismo techo.',
  },
  {
    Icon: RiTimeLine,
    title: 'Entrega Rápida',
    description: 'Tus lentes listos en el menor tiempo posible. Sin esperas largas, sin complicaciones.',
  },
  {
    Icon: RiMoneyDollarCircleLine,
    title: 'Precios Justos',
    description: 'Hasta la mitad del precio de la competencia, con la misma calidad y mucho más calidez en la atención.',
  },
]

export default function Services() {
  return (
    <section
      id="servicios"
      className="relative py-20 overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1509515837298-2c67a3933321?w=1600&auto=format&fit=crop"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#3D2314]/92" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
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
            <span className="text-[#C88B4A] text-sm font-medium tracking-widest uppercase">Lo que ofrecemos</span>
            <div className="h-px w-10 bg-[#C88B4A]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl text-[#FAF4EC]"
          >
            Nuestros servicios
          </motion.h2>
        </div>

        {/* Service cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-[#FAF4EC]/8 hover:bg-[#FAF4EC]/14 border border-[#C88B4A]/20 hover:border-[#C88B4A]/50 rounded-3xl p-7 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-2xl bg-[#C88B4A]/20 group-hover:bg-[#C88B4A]/30 flex items-center justify-center mb-5 transition-colors duration-300">
                <svc.Icon className="text-[#E4B870] text-2xl" />
              </div>
              <h3 className="font-heading text-xl text-[#FAF4EC] mb-3">{svc.title}</h3>
              <p className="text-[#EDE4D6]/70 text-sm leading-relaxed">{svc.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="https://wa.me/5072171903"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#C88B4A] hover:bg-[#E4B870] text-[#3D2314] font-semibold px-8 py-3.5 rounded-full inline-block transition-all duration-200 hover:shadow-xl"
          >
            Consultar disponibilidad
          </a>
        </motion.div>
      </div>
    </section>
  )
}
