import { motion } from 'framer-motion'
import { Wallet, Users, Building2, Globe, Shield, TrendingUp } from 'lucide-react'

const benefits = [
  {
    icon: Wallet,
    title: 'Seed Funding',
    description: 'Access to early-stage funding and grants to help you build your minimum viable product and validate your business model.',
    color: '#106B38',
  },
  {
    icon: Users,
    title: 'Expert Mentorship',
    description: 'Guidance from experienced industry professionals, academic experts, and successful entrepreneurs who understand the agri-sector.',
    color: '#0E8A52',
  },
  {
    icon: Building2,
    title: 'Infrastructure',
    description: 'State-of-the-art co-working spaces, laboratories, research facilities, and testing equipment at subsidized rates.',
    color: '#106B38',
  },
  {
    icon: Globe,
    title: 'Network Access',
    description: 'Connect with investors, industry partners, research institutions, and a community of fellow agri-entrepreneurs.',
    color: '#D4AF37',
  },
  {
    icon: Shield,
    title: 'IP Support',
    description: 'Assistance with patent filing, trademark registration, and intellectual property protection for your innovations.',
    color: '#EC4899',
  },
  {
    icon: TrendingUp,
    title: 'Market Connect',
    description: 'Facilitated connections to markets, distribution channels, and potential customers to help you scale your business.',
    color: '#06B6D4',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-24 lg:py-32 bg-[#F7F8FA]">
      <div className="max-w-[1440px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#106B38]/10 text-[#106B38] text-xs font-semibold tracking-wider uppercase mb-4">
            Why Choose Us
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-relaxed">
            Everything You Need to{' '}
            <span className="text-[#106B38]">Succeed</span>
          </h2>
          <p className="mt-4 text-lg text-[#666666] max-w-2xl mx-auto">
            Comprehensive support system designed to accelerate your agri-startup journey.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group relative overflow-hidden rounded-2xl bg-white p-8 border border-[#E6E6E6] hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-500" style={{ backgroundColor: benefit.color }} />
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl mb-5 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                  style={{ backgroundColor: benefit.color + '12', color: benefit.color }}
                >
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="font-heading font-semibold text-lg text-[#1A1A1A] mb-3">
                  {benefit.title}
                </h3>
                <p className="text-[#666666] text-sm leading-relaxed">
                  {benefit.description}
                </p>
                <div
                  className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  style={{ backgroundColor: benefit.color }}
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
