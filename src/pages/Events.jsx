import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useScrollTop } from '../hooks'
import Breadcrumb from '../components/common/Breadcrumb'
import Container from '../components/common/Container'
import { Calendar, MapPin, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { events } from '../utils'

const breadcrumbItems = [{ label: 'Events' }]

const categoryColors = {
  Summit: 'bg-[#106B38]/10 text-[#106B38]',
  Workshop: 'bg-[#0E8A52]/10 text-[#0E8A52]',
  Hackathon: 'bg-[#D4AF37]/10 text-[#D4AF37]',
}

export default function Events() {
  useScrollTop()

  return (
    <>
      <Helmet>
        <title>Events | Jawahar R-ABI, JNKVV Jabalpur</title>
        <meta
          name="description"
          content="Stay updated with upcoming events, workshops, summits, and hackathons at Jawahar R-ABI."
        />
      </Helmet>

      <section className="relative min-h-[30vh] md:min-h-[35vh] pb-8 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600&q=80"
            alt="Events"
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
            Events
          </motion.h1>
          <Breadcrumb items={breadcrumbItems} />
        </div>
      </section>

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
              What's Happening
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-relaxed">
              Upcoming{' '}
              <span className="text-[#106B38]">Events</span>
            </h2>
            <p className="mt-4 text-lg text-[#666666] max-w-2xl mx-auto">
              Participate in our events designed to inspire, educate, and connect agri-innovators.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg border border-[#E6E6E6] hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className={`absolute top-6 left-4 px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[event.category] || 'bg-gray-100 text-gray-700'}`}>
                    {event.category}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-[#666666] mb-3">
                    <Calendar className="w-4 h-4 text-[#106B38]" />
                    {event.date}
                  </div>
                  <h3 className="font-heading font-bold text-lg text-[#1A1A1A] mb-3 leading-relaxed group-hover:text-[#106B38] transition-colors duration-200">
                    {event.title}
                  </h3>
                  <p className="text-sm text-[#666666] leading-relaxed mb-5 line-clamp-2">
                    {event.description}
                  </p>
                  <Link
                    to={event.link}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#106B38] hover:text-[#0E8A52] transition-colors duration-200"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

          {events.length === 0 && (
            <div className="text-center py-20">
              <Calendar className="w-16 h-16 text-[#999999] mx-auto mb-4" />
              <h3 className="font-heading text-xl font-bold text-[#1A1A1A] mb-2">No Events Yet</h3>
              <p className="text-[#666666]">Check back soon for upcoming events and programs.</p>
            </div>
          )}
        </Container>
      </section>
    </>
  )
}
