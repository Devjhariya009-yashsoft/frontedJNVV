import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useScrollTop } from '../hooks'
import Breadcrumb from '../components/common/Breadcrumb'
import Container from '../components/common/Container'
import { Link } from 'react-router-dom'
import {
  Building2, FlaskConical, Microscope, Sprout, Users,
  GraduationCap, TreePine, Wheat, Droplets, Tractor,
  ArrowRight, Cpu, ShieldCheck, Leaf, Award, TrendingUp,
  CheckCircle2,
} from 'lucide-react'

const breadcrumbItems = [{ label: 'Services' }]

const facilities = [
  { icon: Building2, label: 'Incubation Cubicles' },
  { icon: Building2, label: 'Office Rooms' },
  { icon: Building2, label: 'Conference Room' },
  { icon: Users, label: 'Interaction Centers' },
  { icon: Building2, label: 'Meeting Rooms' },
  { icon: FlaskConical, label: 'Lab & Infrastructure Support' },
  { icon: Cpu, label: 'Video Conferencing' },
  { icon: FlaskConical, label: 'Biotechnology & Tissue Culture Lab' },
  { icon: FlaskConical, label: 'Food Technology Lab' },
  { icon: Sprout, label: 'Fruit & Vegetable Processing Unit' },
  { icon: Microscope, label: 'Pesticide Residue Analysis Lab' },
  { icon: Microscope, label: 'Sanitary & Phyto-sanitary Lab' },
  { icon: Microscope, label: 'Seed Technology Lab' },
  { icon: Droplets, label: 'Soil & Water Testing Lab' },
  { icon: Sprout, label: 'Seed Processing Unit' },
  { icon: TreePine, label: 'Well Structured Farm for On-Farm Testing' },
  { icon: Leaf, label: 'Bio-pesticides Production Unit' },
  { icon: Microscope, label: 'Microbes Research & Production Unit' },
  { icon: Wheat, label: 'Crop Quality Analysis Lab' },
  { icon: Tractor, label: 'Farm Machinery Testing Unit' },
  { icon: Sprout, label: 'Herbal & Aromatic Plant Product Processing' },
]

const expertiseAreas = [
  'Production Management',
  'Protection Management',
  'Agri-Business Management',
  'Harvest & Post-Harvest Management',
  'Natural Resources Management',
  'Seed Business Management',
  'Biofertilizer & Biopesticide Business Management',
  'Integrated Farming Systems',
  'Agro-forestry',
  'Farm Machinery & Power',
  'Soil & Irrigation Water Management',
  'Precision Farming',
  'Conservation Agriculture',
  'Hi-tech Horticulture',
  'Organic Farming',
  'IP Management',
]

const keyBenefits = [
  { icon: GraduationCap, title: '60 Days Orientation Program', desc: 'Structured training to validate and develop your agri-innovation idea.' },
  { icon: FlaskConical, title: 'Excellent Research Lab Facilities', desc: 'Access to advanced labs for testing, research, and product development.' },
  { icon: Users, title: 'Mentorship from Experts', desc: 'Guidance from industry professionals and academic experts.' },
  { icon: Award, title: 'Pre-Seed Stage Support', desc: 'Grant-in-Aid of Rs. 5.00 lakh for prototype development.' },
  { icon: TrendingUp, title: 'Seed Stage Support', desc: 'Funding up to Rs. 25.00 lakh for startups with MVP.' },
]

export default function Services() {
  useScrollTop()

  return (
    <>
      <Helmet>
        <title>Services | Jawahar R-ABI, JNKVV Jabalpur</title>
        <meta
          name="description"
          content="Jawahar R-ABI offers state-of-the-art facilities, lab services, mentorship, and funding support for agri-startups at JNKVV, Jabalpur."
        />
      </Helmet>

      <section className="relative min-h-[30vh] md:min-h-[35vh] pb-8 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80"
            alt="Services"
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
            Our Services
          </motion.h1>
          <Breadcrumb items={breadcrumbItems} />
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 lg:py-20 bg-white">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto text-center"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#106B38]/10 text-[#106B38] text-xs font-semibold tracking-wider uppercase mb-4">
              What We Offer
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#1A1A1A] leading-relaxed mb-6">
              World-Class Facilities for{' '}
              <span className="text-[#106B38]">
                Agri-Innovation
              </span>
            </h2>
            <p className="text-[#4D4D4D] text-lg leading-relaxed">
              JAWAHAR R-ABI will provide state of art facilities to help young minds innovate, test and validate their ideas. The unit has well planned office space for entrepreneurs with high end amenities and utilities including high speed internet, reception facility and power back-up.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Facilities Grid */}
      <section className="py-20 lg:py-24 bg-[#F7F8FA]">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#1A1A1A]">
              Office & Lab{' '}
              <span className="text-[#106B38]">Services</span>
            </h2>
            <p className="mt-3 text-[#666666] max-w-xl mx-auto">
              Comprehensive infrastructure for every stage of your startup journey.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.4) }}
                  className="group flex items-center gap-3 p-6 bg-white rounded-xl border border-[#F0F0F0] hover:shadow-[0_20px_40px_-12px_rgba(16,107,56,0.1)] transition-all duration-200"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#106B38]/10 text-[#106B38] transition-all duration-200 group-hover:bg-[#106B38] group-hover:text-white">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium text-[#334155] group-hover:text-[#106B38] transition-colors duration-200">
                    {item.label}
                  </span>
                </motion.div>
              )
            })}
          </div>
        </Container>
      </section>

      {/* Mentorship */}
      <section className="py-20 lg:py-24 bg-white">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#106B38]/10 text-[#106B38] text-xs font-semibold tracking-wider uppercase mb-4">
                Expert Guidance
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#1A1A1A] leading-relaxed mb-5">
                Hands-on Training &{' '}
                <span className="text-[#106B38]">
                  Mentorship Services
                </span>
              </h2>
              <p className="text-[#4D4D4D] mb-6">
                Professional experts guide you across every domain of agri-business — from production to post-harvest, technology to management.
              </p>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-[#106B38] hover:bg-[#064E2D] text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-[#106B38]/20"
              >
                Get Mentorship
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
              className="grid sm:grid-cols-2 gap-3"
            >
              {expertiseAreas.map((area, index) => (
                <motion.div
                  key={area}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.4) }}
                  className="flex items-center gap-2.5 p-3 bg-[#F7F8FA] rounded-xl border border-[#E6E6E6] hover:border-[#106B38]/30 hover:shadow-sm transition-all duration-200"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-[#0E8A52]" />
                  <span className="text-sm text-[#334155]">{area}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </Container>
      </section>

      
    </>
  )
}
