import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useScrollTop } from '../hooks'
import Breadcrumb from '../components/common/Breadcrumb'
import Container from '../components/common/Container'

const iconVariants = {
  hidden: { scale: 0, rotate: -180 },
  visible: {
    scale: 1,
    rotate: 0,
    transition: { type: 'spring', stiffness: 200, damping: 15 },
  },
}

const comingSoonData = {
  About: {
    icon: '🏛️',
    title: 'About Jawahar R-ABI',
    subtitle: 'Learn about our mission, team, and impact in the agri-incubation space.',
  },
  Services: {
    icon: '⚙️',
    title: 'Our Services',
    subtitle: 'Explore incubation, mentorship, funding, and infrastructure services we offer.',
  },
  Programs: {
    icon: '📋',
    title: 'Our Programs',
    subtitle: 'Discover ARISE, LEAP, ASPIRE, and RISE — our flagship incubation programs.',
  },
  Startups: {
    icon: '🚀',
    title: 'Our Startups',
    subtitle: 'Meet the innovative agri-startups incubated at Jawahar R-ABI.',
  },
  Gallery: {
    icon: '🖼️',
    title: 'Gallery',
    subtitle: 'Browse photos and videos from our events, facilities, and activities.',
  },
  Downloads: {
    icon: '📥',
    title: 'Downloads',
    subtitle: 'Access application forms, brochures, reports, and other resources.',
  },
  Events: {
    icon: '📅',
    title: 'Events',
    subtitle: 'Stay updated with our upcoming workshops, summits, and hackathons.',
  },
  Contact: {
    icon: '📞',
    title: 'Contact Us',
    subtitle: 'Get in touch with the Jawahar R-ABI team for inquiries and support.',
  },
  FAQ: {
    icon: '❓',
    title: 'Frequently Asked Questions',
    subtitle: 'Find answers to common questions about our incubation programs.',
  },
  Team: {
    icon: '👥',
    title: 'Team Jawahar R-ABI',
    subtitle: 'Meet the dedicated team driving agri-innovation and entrepreneurship at Jawahar R-ABI.',
  },
  Videos: {
    icon: '🎥',
    title: 'Videos',
    subtitle: 'Watch our events, workshops, success stories, and agri-innovation highlights.',
  },
  Newsletter: {
    icon: '📰',
    title: 'Newsletter',
    subtitle: 'Stay informed with the latest updates, events, and success stories from Jawahar R-ABI.',
  },
  CoffeeTableBook: {
    icon: '📖',
    title: 'Coffee Table Book',
    subtitle: 'Explore the journey, achievements, and impact of Jawahar R-ABI through our coffee table book.',
  },
  AnnualReport: {
    icon: '📊',
    title: 'Annual Report',
    subtitle: 'Access detailed reports on our incubation activities, financials, and program outcomes.',
  },
  Brochures: {
    icon: '📄',
    title: 'Jawahar R-ABI Brochures',
    subtitle: 'Download brochures to learn about our programs, services, and incubation ecosystem.',
  },
  NotFound: {
    icon: '🔍',
    title: 'Page Not Found',
    subtitle: 'The page you are looking for does not exist or has been moved.',
  },
}

export default function PageTemplate({ pageKey, breadcrumbItems }) {
  useScrollTop()

  const data = comingSoonData[pageKey] || comingSoonData.NotFound

  return (
    <>
      <Helmet>
        <title>{data.title} | Jawahar R-ABI</title>
        <meta name="description" content={data.subtitle} />
      </Helmet>

      <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-dark pt-20">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        <div className="absolute right-0 top-0 h-64 w-64 translate-x-1/3 -translate-y-1/3 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-48 w-48 -translate-x-1/4 translate-y-1/4 rounded-full bg-secondary/10 blur-3xl" />

        <div className="relative z-10 px-4 pb-24 pt-32 sm:px-6 lg:px-8">
          <Container className="text-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={iconVariants}
              className="mb-6 text-6xl"
            >
              {data.icon}
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="font-heading text-4xl font-bold text-white md:text-5xl lg:text-6xl"
            >
              {data.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mx-auto mt-4 max-w-2xl text-lg text-white/70"
            >
              {data.subtitle}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-8"
            >
              <span className="inline-block rounded-full bg-white/10 px-6 py-2 text-sm font-medium text-white/80 backdrop-blur-sm">
                Coming Soon
              </span>
            </motion.div>
          </Container>
        </div>
      </section>

      <Breadcrumb items={breadcrumbItems} />

      <section className="py-20 lg:py-24">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="rounded-2xl bg-white p-12 shadow-sm ring-1 ring-dark/5">
              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary/10 to-secondary/10">
                <span className="text-3xl">{data.icon}</span>
              </div>
              <h2 className="mb-4 font-heading text-2xl font-bold text-dark">
                We&apos;re Working on This Page
              </h2>
              <p className="mb-6 leading-relaxed text-gray-500">
                {data.subtitle} This page is currently under development and will
                be available soon with complete information and interactive features.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href="/"
                  className="rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-primary-dark"
                >
                  Back to Home
                </a>
                <a
                  href="/contact"
                  className="rounded-lg border-2 border-primary px-6 py-2.5 text-sm font-medium text-primary transition-all hover:bg-primary hover:text-white"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </>
  )
}
