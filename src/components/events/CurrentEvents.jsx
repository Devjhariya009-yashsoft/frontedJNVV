import { motion } from 'framer-motion'
import { Calendar, ArrowRight } from 'lucide-react'
import { events } from '../../utils'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'
import Button from '../common/Button'

export default function CurrentEvents() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <Container>
        <SectionHeading
          subtitle="Events"
          title="Upcoming Events"
          description="Stay connected with our calendar of workshops, summits, and networking opportunities."
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => (
            <motion.article
              key={event.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-dark/5 transition-all duration-300 hover:shadow-xl"
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white shadow-lg">
                    {event.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
                  <Calendar className="h-4 w-4 text-primary" />
                  {event.date}
                </div>
                <h3 className="mb-2 font-heading text-lg font-bold text-dark transition-colors group-hover:text-primary">
                  {event.title}
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-gray-500">
                  {event.description}
                </p>
                <a
                  href={event.link}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-all hover:gap-2.5"
                >
                  View Details <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <Button to="/events" variant="outline">
            View All Events
          </Button>
        </motion.div>
      </Container>
    </section>
  )
}
