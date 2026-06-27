import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollTop } from '../hooks'
import Breadcrumb from '../components/common/Breadcrumb'
import Container from '../components/common/Container'
import { ChevronDown, HelpCircle, Download, FileText, Languages } from 'lucide-react'
import { Link } from 'react-router-dom'

const breadcrumbItems = [{ label: 'FAQ' }]

const faqs = [
  {
    q: 'What is Jawahar R-ABI?',
    a: 'Jawahar R-ABI (Rural Agri Business Incubator) is a premier incubation center at JNKVV, Jabalpur, supported by the Government of India. We nurture agri-startups from ideation to commercialization with world-class infrastructure, mentorship, and funding.',
  },
  {
    q: 'Who can apply for the incubation program?',
    a: 'Any individual or team with an innovative idea in agriculture and allied sectors can apply — including students, researchers, farmers, and aspiring agripreneurs from across India.',
  },
  {
    q: 'What is the selection process?',
    a: 'Applicants apply through our website. The R-ABI incubation committee (RIC) evaluates applications. Selected candidates undergo a two-month agripreneurship orientation program, then pitch to the RKVY-RAFTAAR committee for funding.',
  },
  {
    q: 'What kind of funding is available?',
    a: 'We offer Pre-Seed Stage Grant-in-Aid of Rs. 5 lakhs for prototype development and Seed Stage funding of up to Rs. 25 lakhs for startups with a minimum viable product.',
  },
  {
    q: 'What facilities are provided to incubatees?',
    a: 'Incubatees get co-working spaces, research labs, modern agricultural technologies, expert mentorship, IP support, market linkages, and investor connections.',
  },
  {
    q: 'How long is the incubation program?',
    a: 'The initial orientation program runs for two months. Selected startups continue through Pre-Seed and Seed stages with ongoing support throughout their journey.',
  },
  {
    q: 'Is there any equity taken by the incubator?',
    a: 'Terms are defined in the legal agreement signed with selected incubatees. The agreement links progress milestones and monitoring norms.',
  },
  {
    q: 'Can I apply if I already have a registered startup?',
    a: 'Yes, registered startups can apply. However, startups receiving grant support from any other source will not be eligible under this program.',
  },
]

export default function FAQ() {
  useScrollTop()
  const [openIndex, setOpenIndex] = useState(null)

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <>
      <Helmet>
        <title>FAQ | Jawahar R-ABI, JNKVV Jabalpur</title>
        <meta
          name="description"
          content="Frequently asked questions about Jawahar R-ABI incubation programs, funding, eligibility, and application process."
        />
      </Helmet>

      <section className="relative min-h-[30vh] md:min-h-[35vh] pb-8 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1600&q=80"
            alt="FAQ"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#064E2D]/90 to-[#106B38]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#064E2D]/50 to-transparent" />
        </div>
        <div className="relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-relaxed"
          >
            FAQ's
          </motion.h1>
          <Breadcrumb items={breadcrumbItems} />
        </div>
      </section>
      {/* Download Cards */}
      <section className="py-14 bg-white border-b border-[#E6E6E6]">
        <Container>
          <div className="flex flex-wrap justify-center gap-6">
            <motion.a
              href="#"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="group flex items-center gap-6 px-8 py-5 bg-[#F7F8FA] rounded-2xl border border-[#E6E6E6] hover:shadow-lg hover:border-[#106B38]/20 transition-all duration-200"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#106B38]/10 text-[#106B38] group-hover:bg-[#106B38] group-hover:text-white transition-all duration-200">
                <Languages className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-[#1A1A1A] text-sm">FAQ's in Hindi</h3>
                <p className="text-xs text-[#666666] mt-0.5">Download Hindi version</p>
              </div>
              <Download className="w-5 h-5 text-[#999999] group-hover:text-[#106B38] transition-colors duration-200 ml-4" />
            </motion.a>

            <motion.a
              href="#"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="group flex items-center gap-6 px-8 py-5 bg-[#F7F8FA] rounded-2xl border border-[#E6E6E6] hover:shadow-lg hover:border-[#106B38]/20 transition-all duration-200"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0E8A52]/10 text-[#0E8A52] group-hover:bg-[#0E8A52] group-hover:text-white transition-all duration-200">
                <FileText className="w-7 h-7" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-[#1A1A1A] text-sm">FAQ's in English</h3>
                <p className="text-xs text-[#666666] mt-0.5">Download English version</p>
              </div>
              <Download className="w-5 h-5 text-[#999999] group-hover:text-[#0E8A52] transition-colors duration-200 ml-4" />
            </motion.a>
          </div>
        </Container>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 lg:py-24 bg-[#F7F8FA]">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#106B38]/10 text-[#106B38] text-xs font-semibold tracking-wider uppercase mb-4">
              Quick Answers
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-relaxed">
              Frequently Asked{' '}
              <span className="text-[#106B38]">Questions</span>
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.3, delay: index * 0.04 }}
                className="group"
              >
                <button
                  onClick={() => toggle(index)}
                  className={`w-full text-left flex items-center justify-between gap-6 p-5 rounded-2xl border transition-all duration-300 ${openIndex === index
                      ? 'bg-[#106B38]/5 border-[#106B38]/20 shadow-md'
                      : 'bg-white border-[#E6E6E6] hover:border-[#106B38]/20 hover:shadow-sm'
                    }`}
                  aria-expanded={openIndex === index}
                  aria-controls={`faq-answer-${index}`}
                >
                  <span className="flex items-center gap-3 font-heading font-semibold text-sm text-[#1A1A1A]">
                    <HelpCircle className={`w-5 h-5 shrink-0 transition-colors duration-300 ${openIndex === index ? 'text-[#106B38]' : 'text-[#999999]'}`} />
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 text-[#999999] transition-all duration-300 ${openIndex === index ? 'rotate-180 text-[#106B38]' : ''
                      }`}
                  />
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      key={`answer-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                      role="region"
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

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="text-center mt-12 p-8 bg-white rounded-2xl border border-[#E6E6E6] max-w-2xl mx-auto"
          >
            <HelpCircle className="w-10 h-10 text-[#106B38] mx-auto mb-3" />
            <h3 className="font-heading font-bold text-[#1A1A1A] text-lg mb-2">Still have questions?</h3>
            <p className="text-sm text-[#666666] mb-5">Can't find what you're looking for? Reach out to our team.</p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#106B38] hover:bg-[#064E2D] text-white font-semibold rounded-xl transition-all duration-300"
            >
              Contact Us
            </Link>
          </motion.div>
        </Container>
      </section>
    </>
  )
}
