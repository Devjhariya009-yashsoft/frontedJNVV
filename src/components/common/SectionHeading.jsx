import { motion } from 'framer-motion'

export default function SectionHeading({
  subtitle,
  title,
  description,
  light = false,
  center = true,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className={`mb-12 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}
    >
      {subtitle && (
        <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
          {subtitle}
        </span>
      )}
      <h2
        className={`text-3xl font-bold leading-relaxed md:text-4xl lg:text-5xl ${light ? 'text-white' : 'text-dark'}`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-lg leading-relaxed md:text-xl ${light ? 'text-white/80' : 'text-gray-600'}`}
        >
          {description}
        </p>
      )}
    </motion.div>
  )
}
