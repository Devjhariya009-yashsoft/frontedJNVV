import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle } from 'lucide-react'

const faqs = [
  {
    q: 'What is Jawahar R-ABI?',
    a: 'Jawahar R-ABI (Rural Agri Business Incubator) is a premier incubation center established at Jawaharlal Nehru Krishi Vishwavidyalaya (JNKVV), Jabalpur. Supported by the Government of India, we are dedicated to fostering innovation and entrepreneurship in the agricultural sector.',
  },
  {
    q: 'Who can apply for the incubation program?',
    a: 'Any individual or team with an innovative idea based on technology, service, or business platforms in agriculture and allied sectors can apply. This includes students, researchers, farmers, and aspiring agripreneurs from across India.',
  },
  {
    q: 'What is the selection process?',
    a: 'Applicants apply through our website in prescribed format. The R-ABI incubation committee (RIC) evaluates all applications. Selected candidates undergo a two-month agripreneurship orientation program, after which they pitch to the RKVY-RAFTAAR Selection & Monitoring Committee for funding.',
  },
  {
    q: 'What kind of funding is available?',
    a: 'We offer Pre-Seed Stage Grant-in-Aid of Rs. 5 lakhs for prototype development and Seed Stage funding of up to Rs. 25 lakhs for startups with a minimum viable product. Funding is disbursed in stages based on milestone achievement.',
  },
  {
    q: 'What facilities are provided to incubatees?',
    a: 'Incubatees get access to state-of-the-art co-working spaces, research labs, modern agricultural technologies, expert mentorship, IP support, market linkages, and opportunities to connect with investors and industry partners.',
  },
  {
    q: 'How long is the incubation program?',
    a: 'The initial agripreneurship orientation program runs for two months. Selected startups can continue through the Pre-Seed and Seed stages, with ongoing support throughout their journey from ideation to commercialization.',
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-[1440px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#106B38]/10 text-[#106B38] text-xs font-semibold tracking-wider uppercase mb-4">
            FAQ
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-relaxed">
            Frequently Asked{' '}
            <span className="text-[#106B38]">Questions</span>
          </h2>
          <p className="mt-4 text-lg text-[#666666] max-w-2xl mx-auto">
            Everything you need to know about our incubation programs and process.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="group"
            >
              <button
                onClick={() => toggle(index)}
                className={`w-full text-left flex items-center justify-between gap-6 p-5 rounded-2xl border transition-all duration-300 ${
                  openIndex === index
                    ? 'bg-[#106B38]/5 border-[#106B38]/20 shadow-md'
                    : 'bg-white border-[#E6E6E6] hover:border-[#106B38]/20 hover:shadow-sm'
                }`}
              >
                <span className="flex items-center gap-3 font-heading font-semibold text-sm text-[#1A1A1A]">
                  <HelpCircle className={`w-5 h-5 shrink-0 transition-colors duration-300 ${openIndex === index ? 'text-[#106B38]' : 'text-[#999999]'}`} />
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-[#999999] transition-all duration-300 ${
                    openIndex === index ? 'rotate-180 text-[#106B38]' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-3 text-sm text-[#666666] leading-relaxed border-x border-b border-[#E6E6E6] rounded-b-2xl -mt-1 bg-white/50">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
