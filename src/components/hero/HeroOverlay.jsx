import { motion } from 'framer-motion'
import { stats } from '../../utils'
import AnimatedCounter from '../common/AnimatedCounter'

export default function HeroOverlay() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative z-10 -mt-20 mb-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-6 rounded-2xl bg-white shadow-[0_8px_40px_rgba(0,0,0,0.08)] ring-1 ring-dark/5 md:grid-cols-4 lg:gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center p-6 text-center lg:p-8"
            >
              <AnimatedCounter end={stat.value} suffix={stat.suffix} />
              <p className="mt-1 text-sm font-medium text-gray-500 lg:text-base">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
