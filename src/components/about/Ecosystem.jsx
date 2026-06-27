import { motion } from 'framer-motion'
import {
  GraduationCap,
  Building2,
  Users,
  Landmark,
  Lightbulb,
  Building,
  School,
  Microscope,
  Rocket,
} from 'lucide-react'

const entities = [
  { icon: GraduationCap, label: 'Universities', x: '50%', y: '0%', color: '#106B38' },
  { icon: Building2, label: 'Government', x: '15%', y: '15%', color: '#0E8A52' },
  { icon: Users, label: 'Mentors', x: '85%', y: '15%', color: '#106B38' },
  { icon: Landmark, label: 'Investors', x: '10%', y: '45%', color: '#D4AF37' },
  { icon: Lightbulb, label: 'Incubators', x: '50%', y: '30%', color: '#106B38' },
  { icon: Building, label: 'Industries', x: '90%', y: '45%', color: '#EC4899' },
  { icon: School, label: 'Students', x: '15%', y: '75%', color: '#06B6D4' },
  { icon: Microscope, label: 'Researchers', x: '85%', y: '75%', color: '#16A34A' },
  { icon: Rocket, label: 'Startups', x: '50%', y: '95%', color: '#F97316' },
]

export default function Ecosystem() {
  return (
    <section className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#106B38]/10 text-[#106B38] text-xs font-semibold tracking-wider uppercase mb-4">
            Our Ecosystem
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-relaxed">
            Connected{' '}
            <span className="text-[#106B38]">Innovation Ecosystem</span>
          </h2>
          <p className="mt-4 text-lg text-[#666666] max-w-2xl mx-auto">
            A thriving network of partners, collaborators, and changemakers driving agri-innovation together.
          </p>
        </motion.div>

        <div className="relative max-w-3xl mx-auto aspect-square">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-64 h-64 rounded-full border-2 border-dashed border-[#106B38]/20 animate-spin" style={{ animationDuration: '30s' }} />
            <div className="absolute w-48 h-48 rounded-full border-2 border-dashed border-[#0E8A52]/20 animate-spin" style={{ animationDuration: '20s', animationDirection: 'reverse' }} />
            <div className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-[#106B38]/10 to-[#0E8A52]/10 backdrop-blur-sm flex items-center justify-center border border-[#E6E6E6]">
              <span className="font-heading font-bold text-sm text-[#106B38]">R-ABI</span>
            </div>
          </div>

          {entities.map((entity, index) => {
            const Icon = entity.icon
            return (
              <motion.div
                key={entity.label}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.4, type: 'spring' }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: entity.x, top: entity.y }}
              >
                <div
                  className="group relative flex flex-col items-center"
                >
                  <div
                    className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-lg border-2 transition-all duration-300 hover:scale-110 hover:shadow-xl cursor-default"
                    style={{ borderColor: entity.color + '30', color: entity.color }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="mt-2 text-[10px] font-semibold text-[#4D4D4D] bg-white/90 px-2 py-0.5 rounded-full shadow-sm whitespace-nowrap">
                    {entity.label}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
