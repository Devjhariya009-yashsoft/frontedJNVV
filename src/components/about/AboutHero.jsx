import { motion } from 'framer-motion'
import Breadcrumb from '../common/Breadcrumb'


const breadcrumbItems = [{ label: 'About Jawahar R-ABI' }]

export default function AboutHero() {
  return (
    <section className="relative min-h-[40vh] md:min-h-[50vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1600&q=80"
          alt="Agricultural innovation"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#064E2D]/90 to-[#106B38]/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#064E2D]/50 to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 py-20 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-relaxed"
          >
            About Us
          </motion.h1>
          <Breadcrumb items={breadcrumbItems} />
        </motion.div>
      </div>
    </section>
  )
}
