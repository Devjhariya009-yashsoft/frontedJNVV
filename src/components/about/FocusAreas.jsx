import { motion } from 'framer-motion'
import {
  Cpu,
  ShoppingCart,
  Leaf,
  Recycle,
  Warehouse,
  Factory,
  Dna,
  Tractor,
} from 'lucide-react'

const areas = [
  { icon: Cpu, title: 'IoT & AI in Agriculture', color: '#106B38' },
  { icon: ShoppingCart, title: 'Farm Retailing', color: '#0E8A52' },
  { icon: Leaf, title: 'Organic Farming', color: '#16A34A' },
  { icon: Recycle, title: 'Agri Waste to Wealth', color: '#D4AF37' },
  { icon: Warehouse, title: 'Post Harvest Management', color: '#106B38' },
  { icon: Factory, title: 'Processing & Value Addition', color: '#EC4899' },
  { icon: Dna, title: 'Agriculture Biotechnology', color: '#06B6D4' },
  { icon: Tractor, title: 'Agri Engg. & Farm Mechanisation', color: '#F97316' },
]

export default function FocusAreas() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-[1440px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#106B38]/10 text-[#106B38] text-xs font-semibold tracking-wider uppercase mb-4">
            Focus Areas
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-relaxed">
            Areas of{' '}
            <span className="text-[#106B38]">Innovation</span>
          </h2>
          <p className="mt-4 text-lg text-[#666666] max-w-2xl mx-auto">
            Our startups drive impact across these transformative domains in agriculture.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {areas.map((area, index) => {
            const Icon = area.icon
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group relative overflow-hidden rounded-2xl bg-white border border-[#E6E6E6] p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                style={{ borderColor: area.color + '20' }}
              >
                <div className="absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-0 group-hover:opacity-10 transition-opacity duration-300" style={{ backgroundColor: area.color }} />
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-xl mb-4 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                  style={{ backgroundColor: area.color + '15', color: area.color }}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-heading font-semibold text-[#1A1A1A] text-sm leading-relaxed">
                  {area.title}
                </h3>
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  style={{ backgroundColor: area.color }}
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
