import { motion } from 'framer-motion'

export default function ImageCard({
  src,
  alt,
  overlay,
  badge,
  children,
  className = '',
  aspectRatio = 'aspect-[4/3]',
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className={`group relative overflow-hidden rounded-xl shadow-sm ring-1 ring-dark/5 ${aspectRatio} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      {overlay && (
        <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/20 to-transparent" />
      )}
      {badge && (
        <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white shadow-lg">
          {badge}
        </span>
      )}
      {children && (
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          {children}
        </div>
      )}
    </motion.div>
  )
}
