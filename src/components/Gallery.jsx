import { motion } from 'framer-motion'

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&auto=format&fit=crop',
    alt: 'Variedad de armazones',
  },
  {
    src: 'https://images.unsplash.com/photo-1516714435131-44d6b64dc6a2?w=600&auto=format&fit=crop',
    alt: 'Lentes modernos',
  },
  {
    src: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=600&auto=format&fit=crop',
    alt: 'Armazones para mujer',
  },
  {
    src: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&auto=format&fit=crop',
    alt: 'Atención profesional',
  },
]

export default function Gallery() {
  return (
    <section className="bg-[#FAF4EC] py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="h-px w-10 bg-[#C88B4A]" />
            <span className="text-[#C88B4A] text-sm font-medium tracking-widest uppercase">Nuestra óptica</span>
            <div className="h-px w-10 bg-[#C88B4A]" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading text-4xl md:text-5xl text-[#3D2314]"
          >
            Gran variedad para todos
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {photos.map((photo, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`overflow-hidden rounded-2xl ${i === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className={`w-full object-cover transition-transform duration-500 hover:scale-105 ${i === 0 ? 'h-64 md:h-full' : 'h-40 md:h-48'}`}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
