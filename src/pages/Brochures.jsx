import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useScrollTop } from '../hooks'
import Breadcrumb from '../components/common/Breadcrumb'
import Container from '../components/common/Container'
import { Bookmark, ExternalLink } from 'lucide-react'

const breadcrumbItems = [
  { label: 'Download', path: '/downloads' },
  { label: 'Brochures' },
]

const brochures = [
  { id: 1, title: 'Jawahar R-ABI Program Brochure', pdf: '/pdfs/jawahar-rabi-brochure.pdf' },
  { id: 2, title: 'PRERNA Incubation Program Brochure', pdf: '/pdfs/prerna-brochure.pdf' },
  { id: 3, title: 'SAAKAR Acceleration Program Brochure', pdf: '/pdfs/saakar-brochure.pdf' },
  { id: 4, title: 'Student Innovation Challenge Brochure', pdf: '/pdfs/student-innovation-brochure.pdf' },
  { id: 5, title: 'Facilities & Infrastructure Brochure', pdf: '/pdfs/facilities-brochure.pdf' },
  { id: 6, title: 'Mentorship Program Brochure', pdf: '/pdfs/mentorship-brochure.pdf' },
]

export default function Brochures() {
  useScrollTop()

  return (
    <>
      <Helmet>
        <title>Brochures | Jawahar R-ABI, JNKVV Jabalpur</title>
        <meta name="description" content="Download brochures to learn about Jawahar R-ABI programs, services, facilities, and incubation ecosystem." />
      </Helmet>

      <section className="relative min-h-[30vh] md:min-h-[35vh] pb-8 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?w=1600&q=80" alt="Brochures" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#064E2D]/90 to-[#106B38]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#064E2D]/50 to-transparent" />
        </div>
        <div className="relative z-10 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-relaxed">
            Brochures
          </motion.h1>
          <Breadcrumb items={breadcrumbItems} />
        </div>
      </section>



      <section className="py-20 lg:py-24 bg-[#F7F8FA]">
        <Container>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#106B38]/10 text-[#106B38] text-xs font-semibold tracking-wider uppercase mb-4">Resources</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-relaxed">
              Our <span className="text-[#106B38]">Brochures</span>
            </h2>
            <p className="mt-4 text-lg text-[#666666] max-w-2xl mx-auto">Click on any brochure to open and read it directly in your browser.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {brochures.map((item, index) => (
              <motion.a key={item.id} href={item.pdf} target="_blank" rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="group bg-white rounded-2xl border border-[#E6E6E6] p-6 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                <div className="flex items-start gap-6">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#106B38]/10 to-[#0E8A52]/10 text-[#106B38] group-hover:from-[#106B38] group-hover:to-[#0E8A52] group-hover:text-white transition-all duration-300">
                    <Bookmark className="w-7 h-7" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-heading font-bold text-[#1A1A1A] text-sm leading-relaxed group-hover:text-[#106B38] transition-colors duration-200">{item.title}</h3>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[#999999] group-hover:text-[#106B38] transition-colors duration-200 shrink-0 mt-1" />
                </div>
              </motion.a>
            ))}
          </div>

          {brochures.length === 0 && (
            <div className="text-center py-20">
              <Bookmark className="w-16 h-16 text-[#999999] mx-auto mb-4" />
              <h3 className="font-heading text-xl font-bold text-[#1A1A1A] mb-2">No Brochures Yet</h3>
              <p className="text-[#666666]">Check back soon.</p>
            </div>
          )}
        </Container>
      </section>
    </>
  )
}
