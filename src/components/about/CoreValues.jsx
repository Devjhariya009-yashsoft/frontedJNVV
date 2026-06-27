import { motion } from 'framer-motion'
import {
  Lightbulb,
  ShieldCheck,
  Handshake,
  FlaskConical,
  Leaf,
  Award,
  TrendingUp,
} from 'lucide-react'

const values = [
  { icon: Lightbulb, title: 'Innovation', desc: 'Fostering creative solutions to transform agriculture.', color: '#106B38' },
  { icon: ShieldCheck, title: 'Integrity', desc: 'Maintaining transparency and ethical practices in all we do.', color: '#0E8A52' },
  { icon: Handshake, title: 'Collaboration', desc: 'Building strong partnerships across the ecosystem.', color: '#106B38' },
  { icon: FlaskConical, title: 'Research', desc: 'Advancing knowledge through evidence-based innovation.', color: '#D4AF37' },
  { icon: Leaf, title: 'Sustainability', desc: 'Commitment to environmentally responsible practices.', color: '#16A34A' },
  { icon: Award, title: 'Excellence', desc: 'Striving for the highest standards in incubation.', color: '#EC4899' },
  { icon: TrendingUp, title: 'Entrepreneurship', desc: 'Empowering agripreneurs to build successful ventures.', color: '#06B6D4' },
]

export default function CoreValues() {
  return (
    <section className="py-24 lg:py-32 bg-[#F7F8FA]">
      <div className="max-w-[1440px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#106B38]/10 text-[#106B38] text-xs font-semibold tracking-wider uppercase mb-4">
            Core Values
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-relaxed">
            Principles That{' '}
            <span className="text-[#106B38]">Guide Us</span>
          </h2>
          <p className="mt-4 text-lg text-[#666666] max-w-2xl mx-auto">
            The core beliefs that shape our culture and drive our mission forward.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-5">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group relative w-[150px]"
              >
                <div className="relative flex flex-col items-center p-6 bg-white rounded-2xl border border-[#E6E6E6] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-300"
                    style={{ backgroundColor: value.color }}
                  />
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-xl mb-3 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                    style={{ backgroundColor: value.color + '12', color: value.color }}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-heading font-bold text-sm text-[#1A1A1A] mb-1">
                    {value.title}
                  </h3>
                  <p className="text-[10px] text-[#666666] text-center leading-relaxed">
                    {value.desc}
                  </p>
                  <div
                    className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                    style={{ backgroundColor: value.color }}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
