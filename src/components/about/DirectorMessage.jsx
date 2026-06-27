import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'
import Container from '../common/Container'

export default function DirectorMessage() {
  return (
    <section className="bg-primary py-20 lg:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <div className="mx-auto aspect-[3/4] max-w-xs overflow-hidden rounded-2xl shadow-2xl ring-4 ring-white/20">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600"
                alt="Director, Jawahar R-ABI"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <Quote className="mb-4 h-12 w-12 text-accent/60" />
            <blockquote className="font-heading text-xl leading-relaxed text-white/90 md:text-2xl lg:text-3xl">
              &ldquo;Our goal is to create a vibrant ecosystem where agri-innovators
              can transform their ideas into impactful enterprises that benefit
              farmers and the nation.&rdquo;
            </blockquote>
            <div className="mt-6 border-t border-white/20 pt-6">
              <p className="font-heading text-lg font-semibold text-white">
                Dr. A.K. Singh
              </p>
              <p className="text-sm text-white/60">Director, Jawahar R-ABI</p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
