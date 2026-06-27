import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Rocket, Users, Award, Banknote, TrendingUp, Lightbulb } from 'lucide-react'
import AnimatedCounter from '../common/AnimatedCounter'

const stats = [
  { label: 'Startups Incubated', value: 75, suffix: '+', icon: Rocket, color: '#106B38' },
  { label: 'Jobs Created', value: 500, suffix: '+', icon: Users, color: '#0E8A52' },
  { label: 'Mentors', value: 50, suffix: '+', icon: Award, color: '#106B38' },
  { label: 'Funding Raised', value: 25, suffix: 'Cr+', icon: Banknote, color: '#D4AF37' },
  { label: 'Programs', value: 4, suffix: '+', icon: TrendingUp, color: '#EC4899' },
  { label: 'Innovation Projects', value: 100, suffix: '+', icon: Lightbulb, color: '#06B6D4' },
]

export default function ImpactStats() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-24 lg:py-32 relative overflow-hidden bg-gradient-to-br from-[#064E2D] to-[#106B38]">
      <div className="absolute inset-0">
        <div className="absolute top-10 right-10 w-64 h-64 bg-[#106B38]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#0E8A52]/10 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')]" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-[#BBF7D0] text-xs font-semibold tracking-wider uppercase mb-4 backdrop-blur-sm border border-white/10">
            Our Impact
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white leading-relaxed">
            Making a{' '}
            <span className="text-[#106B38]">Measurable Difference</span>
          </h2>
          <p className="mt-4 text-lg text-[#999999] max-w-2xl mx-auto">
            Numbers that reflect our commitment to nurturing agri-innovation and entrepreneurship.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="relative group overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 p-8 hover:bg-white/10 transition-all duration-300"
              >
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl mb-5"
                  style={{ backgroundColor: stat.color + '20', color: stat.color }}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-white mb-2 font-heading">
                  {isInView && <AnimatedCounter end={stat.value} suffix={stat.suffix} />}
                </div>
                <p className="text-[#999999] text-sm font-medium">{stat.label}</p>
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  style={{ backgroundColor: stat.color }}
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
