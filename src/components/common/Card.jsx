import { motion } from 'framer-motion'

export default function Card({
  children,
  className = '',
  hover = true,
  padding = true,
  onClick,
}) {
  return (
    <motion.div
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={`rounded-xl bg-white shadow-sm ring-1 ring-dark/5 transition-all duration-300 ${hover ? 'hover:shadow-xl hover:ring-primary/10' : ''} ${padding ? 'p-6' : ''} ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </motion.div>
  )
}
