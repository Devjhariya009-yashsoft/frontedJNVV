import { ArrowRight } from 'lucide-react'

export default function ContactCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#064E2D] to-[#0A6B3E] py-10 px-6" aria-label="Contact CTA">
      <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-white/[0.03] pointer-events-none" />
      <div className="absolute -left-16 -bottom-16 w-48 h-48 rounded-full bg-white/[0.03] pointer-events-none" />

      <div className="relative z-10 max-w-[1320px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-6">
        <div>
          <h2 className="font-heading font-semibold text-xl md:text-2xl text-white leading-relaxed">
            Have Questions or Need Assistance?
          </h2>
          <p className="font-body text-sm text-white/70 mt-0.5">
            Our team is here to help you on your agri-innovation journey.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-white text-[#1A1A1A] font-heading font-bold text-xs px-6 py-3 rounded-xl tracking-[1px] shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
          >
            Contact Us
          </a>
          <a
            href="#apply"
            className="group inline-flex items-center gap-2 bg-[#D4AF37] text-[#1A1A1A] font-heading font-bold text-xs px-6 py-3 rounded-xl tracking-[1px] shadow-lg shadow-[#D4AF37]/30 hover:shadow-xl hover:shadow-[#D4AF37]/40 hover:-translate-y-0.5 transition-all duration-300"
          >
            Apply Now
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  )
}
