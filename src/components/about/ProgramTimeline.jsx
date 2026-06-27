import { motion } from 'framer-motion'
import { Lightbulb, ClipboardCheck, Rocket, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const stages = [
  {
    icon: Lightbulb,
    title: 'Idea Stage',
    subtitle: 'Agripreneurship Orientation Program',
    duration: '2 Months',
    color: '#106B38',
    bg: 'from-[#106B38]/10 to-[#106B38]/5',
    border: '#106B38',
    benefits: [
      'On campus mentoring by industry experts',
      'Classroom sessions on IP Management, contracts, technical sessions',
      'Design Thinking workshops',
      'Product Design & Market Assessment',
      'Business Plan Preparation',
    ],
    description: 'The JAWAHAR-R-ABI shall execute an agripreneurship orientation program as idea stage program. This program aims at providing an opportunity to interested ideation stage entrepreneurs/Startups to work on their innovative ideas by imparting two months training cum hands on internship with similar Startups. Guided by experienced and innovative startups, they will be able to understand business concepts/nuances, strategy and practical insights of specific industries or markets, challenges and strategies to resolve.',
  },
  {
    icon: ClipboardCheck,
    title: 'Pre-Seed Stage',
    subtitle: 'Assessment Stage (PRERNA)',
    duration: 'Grant: Rs. 5 Lakhs',
    color: '#0E8A52',
    bg: 'from-[#0E8A52]/10 to-[#0E8A52]/5',
    border: '#0E8A52',
    benefits: [
      'Incubation space to selected incubates for product development',
      'Mentoring support for Product development',
      'Market liaisoning support and IP protection',
      'Business plan validation',
      'Startup India Registration',
    ],
    description: 'Under this stage, only selected Agripreneurs among batch of 30 from Orientation Program will be allowed to take benefit of Pre-Seed Stage Grant-in-Aid of Rs.5 lakhs. Pre-Seed Stage Grant in Aid has been designed to make risk free attempt to the Agriprenur to convert his idea based on technology, service, business platforms etc. into prototype/product, services/platforms etc. and launching of a business based on that.',
  },
  {
    icon: Rocket,
    title: 'Seed Stage',
    subtitle: 'Expansion Stage (SAAKAR)',
    duration: 'Grant: Rs. 25 Lakhs',
    color: '#106B38',
    bg: 'from-[#106B38]/10 to-[#106B38]/5',
    border: '#106B38',
    benefits: [
      'INR 25 Lakhs Grant in Aid funding through the program',
      '2-3 focused mentor group for every startup',
      'Dedicated scientists, research professionals',
      'Lab & infrastructure support',
      'Market linkages through Internal and External initiatives',
      'Investor interaction sessions & demo day',
    ],
    description: 'This seed-stage funding will be available to incubate who are incubated at the JAWAHAR-R-ABI. Under this, financial assistance of a maximum of Rs. 25 lakhs will be granted to potential startups that have a minimum viable product (MVP) based on innovative solutions/processes/products/services/business models in agriculture and allied sector.',
  },
]

export default function ProgramTimeline() {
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
            Our Program
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-relaxed">
            Three-Stage{' '}
            <span className="text-[#106B38]">Incubation Journey</span>
          </h2>
          <p className="mt-4 text-lg text-[#666666] max-w-2xl mx-auto">
            From idea to impact — a structured pathway designed to nurture and scale agri-innovations.
          </p>
        </motion.div>

        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#106B38] via-[#0E8A52] to-[#106B38] -translate-x-1/2 opacity-30" />

          <div className="space-y-12 lg:space-y-24">
            {stages.map((stage, index) => {
              const Icon = stage.icon
              const isLeft = index % 2 === 0

              return (
                <motion.div
                  key={stage.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className={`relative flex flex-col ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-16 items-start`}
                >
                  <div className={`flex-1 ${isLeft ? 'lg:text-right' : ''}`}>
                    <div className={`bg-white rounded-3xl p-8 lg:p-10 shadow-xl shadow-[#106B38]/5 border border-[#E6E6E6] hover:shadow-2xl transition-all duration-500 ${isLeft ? 'lg:mr-0' : 'lg:ml-0'}`}>
                      <div className={`flex items-center gap-6 mb-4 ${isLeft ? 'lg:flex-row-reverse' : ''}`}>
                        <div
                          className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br shadow-lg shrink-0"
                          style={{ backgroundImage: `linear-gradient(135deg, ${stage.color}15, ${stage.color}08)` }}
                        >
                          <Icon className="w-7 h-7" style={{ color: stage.color }} />
                        </div>
                        <div className={`${isLeft ? 'lg:text-right' : ''}`}>
                          <span
                            className="inline-block px-3 py-1 rounded-full text-xs font-semibold text-white mb-1"
                            style={{ backgroundColor: stage.color }}
                          >
                            {stage.duration}
                          </span>
                          <h3 className="font-heading text-xl font-bold text-[#1A1A1A]">{stage.title}</h3>
                          <p className="text-sm text-[#666666]" style={{ color: stage.color }}>{stage.subtitle}</p>
                        </div>
                      </div>

                      <p className="text-[#4D4D4D] text-sm leading-relaxed mb-6">
                        {stage.description}
                      </p>

                      <div className="grid sm:grid-cols-2 gap-2">
                        {stage.benefits.map((benefit) => (
                          <div key={benefit} className="flex items-center gap-2 text-xs text-[#666666]">
                            <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: stage.color }} />
                            {benefit}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="hidden lg:flex items-center justify-center w-12 shrink-0">
                    <div
                      className="w-5 h-5 rounded-full border-4 border-white shadow-lg ring-2 z-10"
                      style={{ borderColor: stage.color, ringColor: stage.color }}
                    />
                  </div>

                  <div className="flex-1 hidden lg:block" />
                </motion.div>
              )
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-16"
        >
          <Link
            to="/services"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-[#106B38] hover:bg-[#064E2D] text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-[#106B38]/20"
          >
            Learn More About Programs
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
