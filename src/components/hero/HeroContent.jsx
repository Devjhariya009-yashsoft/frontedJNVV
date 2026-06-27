import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Button from '../common/Button'

export default function HeroContent({ slide, isActive }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={
        isActive
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: -20 }
      }
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="relative z-10 mx-auto max-w-3xl px-4 text-center text-white"
    >
      <motion.span
        initial={{ opacity: 0, y: 20 }}
        animate={isActive ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="mb-4 inline-block rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest backdrop-blur-sm"
      >
        {slide.subtitle}
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={isActive ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="font-heading text-4xl font-bold leading-relaxed md:text-5xl lg:text-6xl xl:text-7xl"
      >
        {slide.title}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={isActive ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg lg:text-xl"
      >
        {slide.description}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isActive ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="mt-8 flex flex-col items-center justify-center gap-6 sm:flex-row"
      >
        <Button
          to={slide.primaryCta.link}
          variant="accent"
          size="lg"
          className="group shadow-lg shadow-accent/25"
        >
          {slide.primaryCta.text}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
        <Button
          to={slide.secondaryCta.link}
          variant="outline"
          size="lg"
          className="border-white/40 text-white hover:bg-white hover:text-primary"
        >
          {slide.secondaryCta.text}
        </Button>
      </motion.div>
    </motion.div>
  )
}
