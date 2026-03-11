import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function TrustBar() {
  const stats = [
    { value: '4.7★', label: 'Calificación Google' },
    { value: '×½', label: 'El precio de la competencia' },
    { value: '100%', label: 'Atención personalizada' },
    { value: 'Lic.', label: 'Optometrista licenciada' },
  ]

  return (
    <section className="bg-[#3D2314] py-10 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="font-heading text-3xl md:text-4xl text-[#E4B870] font-semibold mb-1">
                {stat.value}
              </div>
              <div className="text-[#EDE4D6]/70 text-sm leading-tight">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
