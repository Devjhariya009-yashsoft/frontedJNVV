import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CTASection() {
  return (
    <section className="relative py-24 lg:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#064E2D] to-[#106B38]">
        <div className="absolute top-10 left-10 w-72 h-72 bg-[#106B38]/20 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#0E8A52]/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#106B38]/5 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')]" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm text-[#BBF7D0] text-sm font-medium mb-6 border border-white/10"
          >
            <Sparkles className="w-4 h-4" />
            Join the Innovation Movement
          </motion.span>

          <h2 className="font-heading text-4xl md:text-6xl font-bold text-white leading-relaxed mb-6">
            Ready to{' '}
            <span className="text-[#106B38]">
              Innovate?
            </span>
          </h2>

          <p className="text-lg md:text-xl text-[#999999] max-w-2xl mx-auto mb-10">
            Join Jawahar R-ABI and turn your agri-innovation into a successful enterprise. Let&apos;s build the future of agriculture together.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-[#106B38] hover:bg-[#064E2D] text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-[#106B38]/25 hover:shadow-[#106B38]/40 hover:-translate-y-0.5"
            >
              Apply Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white/20 text-white hover:bg-white/10 font-semibold rounded-xl transition-all duration-300 backdrop-blur-sm"
            >
              Contact Us
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/5 border border-white/10 text-white hover:bg-white/10 font-semibold rounded-xl transition-all duration-300 backdrop-blur-sm"
            >
              Explore Programs
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="absolute -bottom-8 left-10 w-32 h-32 bg-[#0E8A52]/10 rounded-full blur-2xl animate-float" />
      <div className="absolute -top-8 right-10 w-24 h-24 bg-[#106B38]/20 rounded-full blur-2xl animate-float-delayed" />
    </section>
  )
}
