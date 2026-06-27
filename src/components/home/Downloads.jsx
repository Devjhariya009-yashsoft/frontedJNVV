import { GraduationCap, FlaskConical, Users, Coins, Rocket, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import cardBg from '../../assets/images/card bg.png'

const benefits = [
  {
    icon: GraduationCap,
    title: 'Orientation & Capacity Building',
    desc: 'Comprehensive 30-day orientation designed to prepare innovators with entrepreneurial and technical knowledge.'
  },
  {
    icon: FlaskConical,
    title: 'Advanced Research Infrastructure',
    desc: 'Access to state-of-the-art laboratories, testing facilities, and research resources.'
  },
  {
    icon: Users,
    title: 'Expert Mentorship',
    desc: 'Guidance from industry leaders, researchers, startup mentors, and successful entrepreneurs.'
  },
  {
    icon: Coins,
    title: 'Pre-Seed Financial Assistance',
    desc: 'Funding support up to ₹5 Lakhs to validate innovative ideas and prototype development.'
  },
  {
    icon: Rocket,
    title: 'Seed Funding Opportunity',
    desc: 'Financial assistance up to ₹25 Lakhs for commercialization and business growth.'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: 'easeOut' }
  }
}

export default function Downloads() {
  return (
    <section className="relative py-[120px] px-6 overflow-hidden" aria-label="Key Benefits of Jawahar R-ABI Program">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#F5FBF7] to-white pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-[#0E8A52]/[0.04] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-[#0F4C81]/[0.03] rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-[1320px] mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-[700px] mx-auto mb-16"
        >
          <span className="inline-block text-[#0E8A52] font-semibold text-sm tracking-[3px] uppercase mb-4 bg-[#0E8A52]/10 px-4 py-1.5 rounded-full">
            Program Benefits
          </span>

          <h2 className="font-heading text-4xl sm:text-[42px] font-bold leading-[1.12] text-[#132238] mb-6">
            Key Benefits of the Program
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-[30px]"
        >
          {benefits.map((card, i) => {
            const Icon = card.icon
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                className="group relative rounded-3xl p-8 bg-white/60 backdrop-blur-[14px] border border-[#E5E7EB] shadow-[0_8px_30px_-4px_rgba(0,0,0,0.06)] hover:shadow-[0_20px_60px_-8px_rgba(14,138,82,0.15)] hover:border-[#0E8A52] hover:-translate-y-2 transition-all duration-400 flex flex-col overflow-hidden"
                tabIndex={0}
                aria-label={`${card.title}: ${card.desc}`}
              >
                <div
                  className="absolute inset-0 opacity-100 z-0 pointer-events-none"
                  style={{ backgroundImage: `url("${cardBg}")`, backgroundSize: '130% auto', backgroundPosition: 'bottom center', backgroundRepeat: 'no-repeat' }}
                />

                <div className="absolute top-0 left-8 right-8 h-[3px] bg-[#0E8A52] scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left rounded-full z-10" />

                <div className="relative z-10 flex flex-col items-start flex-1">
                  <motion.div
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-[#0E8A52] to-[#28B463] shadow-[0_8px_24px_-4px_rgba(14,138,82,0.25)] flex items-center justify-center flex-shrink-0 mb-6 group-hover:scale-110 group-hover:shadow-[0_12px_32px_-4px_rgba(14,138,82,0.35)] transition-all duration-400"
                  >
                    <div className="w-[72px] h-[72px] rounded-full bg-white flex items-center justify-center">
                      <Icon className="w-8 h-8 text-[#0E8A52] transition-transform duration-400 group-hover:rotate-[-8deg]" strokeWidth={1.6} />
                    </div>
                  </motion.div>

                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="font-heading text-2xl font-bold text-[#051120]">
                      {card.title}
                    </h3>
                    <ArrowRight className="w-5 h-5 text-[#0E8A52] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 flex-shrink-0" />
                  </div>

                  <p className="font-body text-[15px] font-semibold text-[#1A2530] leading-[1.8] flex-1">
                    {card.desc}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

      </div>
    </section>
  )
}
