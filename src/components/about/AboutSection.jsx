import { motion } from 'framer-motion'
import { CheckCircle2, FileText } from 'lucide-react'
import { aboutContent } from '../../utils'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'
import Button from '../common/Button'

export default function AboutSection() {
  return (
    <section className="relative py-20 lg:py-24">
      <Container>
        <SectionHeading
          subtitle={aboutContent.title}
          title={aboutContent.heading}
        />

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-5 text-gray-600 leading-relaxed">
              {aboutContent.description.split('\n\n').map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {aboutContent.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-2 text-sm font-medium text-gray-700"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-secondary" />
                  {feature}
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-6">
              <Button to="/about" variant="primary">
                Know More About Us
              </Button>
              <Button to="/contact" variant="outline">
                Get in Touch
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/5 shadow-xl ring-1 ring-dark/5">
              <div className="p-8 lg:p-10">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
                  <FileText className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mb-3 font-heading text-xl font-bold text-dark">
                  Download Brochure
                </h3>
                <p className="mb-6 text-sm leading-relaxed text-gray-500">
                  Get detailed information about our incubation programs, facilities,
                  and the application process in our comprehensive brochure.
                </p>
                <Button
                  href={aboutContent.brochureLink}
                  variant="secondary"
                  size="sm"
                >
                  <FileText className="h-4 w-4" />
                  Download PDF
                </Button>
              </div>
              <div className="absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-primary/5" />
              <div className="absolute -top-6 -left-6 h-24 w-24 rounded-full bg-accent/5" />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
