import { motion } from "framer-motion"
import { CheckCircle2, ArrowRight, MapPin } from "lucide-react"
import { Link } from "react-router-dom"

const features = [
  "Government Supported",
  "Incubation Facilities",
  "Expert Mentorship",
  "Funding Support",
  "R&D Access",
  "Industry Network",
]

export default function AboutContent() {
  return (
    <section className="py-20 lg:py-24 bg-[#F7F8FA]">
      <div className="max-w-[1440px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-[28px] shadow-2xl border border-[#E6E6E6]">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=700&q=80"
                alt="Jawahar R-ABI"
                className="w-full h-[520px] object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl border border-[#E6E6E6] px-5 py-4">
              <div className="flex items-center gap-2 text-sm text-[#666666]">
                <MapPin className="w-4 h-4 text-[#106B38]" />
                JNKVV, Jabalpur
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#106B38]/10 text-[#106B38] text-xs font-semibold tracking-wider uppercase mb-4">
              Who We Are
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#1A1A1A] leading-relaxed mb-5">
              About{" "}
              <span className="text-[#106B38]">
                Jawahar R-ABI
              </span>
            </h2>
            <p className="text-[#4D4D4D] leading-relaxed mb-6">
              Jawahar R-ABI is a premier agri-business incubator at JNKVV, Jabalpur — supported by the Government of India. We nurture agri-startups from ideation to commercialization with world-class infrastructure, mentorship, and funding.
            </p>

            <div className="grid sm:grid-cols-2 gap-2.5 mb-8">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-2.5 text-sm font-medium text-[#334155]">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#0E8A52]" />
                  {feature}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to="/services"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-[#106B38] hover:bg-[#064E2D] text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-[#106B38]/20"
              >
                Explore Programs
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#106B38] text-[#106B38] hover:bg-[#106B38] hover:text-white font-semibold rounded-xl transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
