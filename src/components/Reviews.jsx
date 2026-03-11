import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

function Stars({ n = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: n }).map((_, i) => (
        <span key={i} className="text-[#C88B4A] text-base">★</span>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section
      id="resenas"
      className="bg-[#EDE4D6] py-20 overflow-hidden"
    >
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
            <span className="text-[#C88B4A] text-sm font-medium tracking-widest uppercase">Lo que dicen nuestros clientes</span>
            <div className="h-px w-10 bg-[#C88B4A]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl text-[#3D2314]"
          >
            Reseñas reales
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[#7A5B42] mt-3 text-lg"
          >
            ⭐ {siteConfig.business.rating} / 5 en Google Maps
          </motion.p>
        </div>

        {/* Review cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="bg-[#FAF4EC] rounded-3xl p-7 shadow-sm border border-[#C88B4A]/15 flex flex-col"
            >
              {/* Quote mark */}
              <div className="font-heading text-6xl text-[#C88B4A]/25 leading-none mb-2 select-none">"</div>

              <Stars n={review.rating} />

              <p className="text-[#3D2314] text-sm leading-relaxed mt-4 mb-6 flex-1 italic">
                "{review.text}"
              </p>

              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-[#EDE4D6]">
                <div className="w-9 h-9 rounded-full bg-[#C88B4A]/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-[#C88B4A] font-semibold text-sm">{review.name[0]}</span>
                </div>
                <div>
                  <div className="font-semibold text-[#3D2314] text-sm">{review.name}</div>
                  {review.badge && (
                    <div className="text-[#7A5B42] text-xs">{review.badge}</div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
