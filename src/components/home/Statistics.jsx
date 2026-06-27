import { useState, useEffect, useRef } from 'react'
import { useInView } from 'framer-motion'
import { Lightbulb, IndianRupee, Briefcase, MapPin } from 'lucide-react'

const stats = [
  {
    value: 120, suffix: '+',
    label: 'Start-ups Incubated', icon: Lightbulb
  },
  {
    value: 25, prefix: '₹', suffix: ' Cr+',
    label: 'Grants Facilitated', icon: IndianRupee
  },
  {
    value: 250, suffix: '+',
    label: 'Direct Jobs Created', icon: Briefcase
  },
  {
    value: 15, suffix: '+',
    label: 'States Covered', icon: MapPin
  }
]

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3)
}

function useCountUp(end, shouldStart) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!shouldStart) return
    setCount(0)
    let raf
    const duration = 2500
    const startTime = performance.now()
    const step = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      setCount(Math.floor(easeOutCubic(progress) * end))
      if (progress < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [end, shouldStart])

  return count
}

function StatItem({ stat, isInView }) {
  const Icon = stat.icon
  const count = useCountUp(stat.value, isInView)

  return (
    <div className="flex items-center gap-6 sm:gap-5">
      <div className="w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-full border border-white/15 bg-white/5 flex items-center justify-center flex-shrink-0">
        <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-[#D4AF37]" strokeWidth={1.8} />
      </div>
      <div>
        <div className="font-heading font-bold text-[28px] sm:text-[32px] text-white leading-none mb-1 tabular-nums">
          {stat.prefix && <span>{stat.prefix}</span>}
          {count}
          {stat.suffix && <span>{stat.suffix}</span>}
        </div>
        <div className="font-body text-[13px] text-white/70 leading-relaxed">
          {stat.label}
        </div>
      </div>
    </div>
  )
}

export default function Statistics() {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, margin: '-80px' })

  return (
    <section ref={sectionRef} className="px-6 pb-16 bg-[#F7F8FA]" aria-label="Statistics">
      <div className="max-w-[1320px] mx-auto">
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#082E4D] via-[#0A3D66] to-[#082E4D] shadow-[0_12px_48px_-8px_rgba(8,46,77,0.3)]">
          <div className="absolute -right-10 -bottom-10 opacity-[0.04] pointer-events-none">
            <svg width="180" height="180" viewBox="0 0 24 24" fill="white">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
          </div>

          <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-10 sm:py-12 lg:py-14">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 lg:gap-x-12 w-full">
              {stats.map((s, i) => (
                <StatItem key={i} stat={s} isInView={isInView} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
