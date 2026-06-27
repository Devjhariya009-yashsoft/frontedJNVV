import { motion } from 'framer-motion'
import { Target, Eye, Lightbulb, Building2, FlaskConical, Globe, Leaf } from 'lucide-react'

const objectives = [
  {
    icon: Lightbulb,
    title: 'Incubation and Mentorship',
    description: 'We offer a comprehensive incubation program designed to support agripreneurs at every stage of their journey. From ideation to market entry, our experienced mentors provide guidance, expertise, and networks to help entrepreneurs navigate the complexities of the agribusiness landscape.',
    color: '#106B38',
    bg: 'from-[#106B38]/10 to-[#106B38]/5',
  },
  {
    icon: Building2,
    title: 'Infrastructure Support',
    description: 'A well-equipped agribusiness needs the right infrastructure. We provide state-of-the-art facilities, including research labs, co-working spaces, and access to modern agricultural technologies, enabling our incubatees to develop and test their solutions in a real-world environment.',
    color: '#0E8A52',
    bg: 'from-[#0E8A52]/10 to-[#0E8A52]/5',
  },
  {
    icon: FlaskConical,
    title: 'Research and Development',
    description: 'Jawahar R-ABI is committed to promoting research and development in agriculture. We collaborate with leading research institutions, experts, and industry leaders to stay at the forefront of technological advancements and ensure that our incubatees have access to the latest innovations in agriculture.',
    color: '#106B38',
    bg: 'from-[#106B38]/10 to-[#106B38]/5',
  },
  {
    icon: Globe,
    title: 'Market Access',
    description: 'We understand the importance of market linkages for agribusiness success. Through our extensive network of industry connections, we facilitate market access for our incubatees, helping them establish a presence in the market and connect with potential customers, distributors, and investors.',
    color: '#D4AF37',
    bg: 'from-[#D4AF37]/10 to-[#D4AF37]/5',
  },
  {
    icon: Leaf,
    title: 'Sustainability Focus',
    description: 'Jawahar R-ABI is committed to promoting sustainable and environmentally friendly practices in agriculture. We encourage and support agribusiness ideas that prioritize sustainability, resource efficiency, and the overall well-being of the agricultural ecosystem.',
    color: '#16A34A',
    bg: 'from-[#16A34A]/10 to-[#16A34A]/5',
  },
]

export default function MissionVisionObjectives() {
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
            Our Foundation
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-relaxed">
            Mission, Vision &{' '}
            <span className="text-[#106B38]">Key Objectives</span>
          </h2>
          <p className="mt-4 text-lg text-[#666666] max-w-2xl mx-auto">
            Driven by purpose, guided by vision — our objectives shape the future of agri-innovation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {[
            {
              icon: Eye,
              title: 'Our Vision',
              description: 'Jawahar RKVY RAFTAAR Agribusiness Incubator envisions a thriving agricultural ecosystem where cutting-edge technologies, sustainable practices, and entrepreneurial spirit converge to address the evolving challenges in the agri-industry. We aspire to be a catalyst for positive change, fostering the growth of agribusinesses that contribute to the overall development of the agricultural sector.',
              gradient: 'from-[#106B38] to-[#106B38]',
            },
            {
              icon: Target,
              title: 'Our Mission',
              description: 'Our mission is to provide a conducive environment for agripreneurs, offering them the necessary resources, mentorship, and infrastructure to turn their agribusiness dreams into reality. Through strategic partnerships, research-driven initiatives, and a commitment to sustainable practices, we aim to create a community that is resilient, innovative, and at the forefront of agricultural advancements.',
              gradient: 'from-[#0E8A52] to-[#0D9488]',
            },
          ].map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="group relative overflow-hidden rounded-3xl bg-white shadow-xl shadow-[#106B38]/5 border border-[#E6E6E6] hover:shadow-2xl hover:shadow-[#106B38]/10 transition-all duration-500"
              >
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ backgroundImage: `linear-gradient(to right, ${item.gradient})` }} />
                <div className="p-8 lg:p-10">
                  <div className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${index === 0 ? 'from-[#106B38]/10 to-[#106B38]/10' : 'from-[#0E8A52]/10 to-[#0D9488]/10'} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-8 h-8 ${index === 0 ? 'text-[#106B38]' : 'text-[#0E8A52]'}`} />
                  </div>
                  <h3 className="mb-4 font-heading text-2xl font-bold text-[#1A1A1A]">
                    {item.title}
                  </h3>
                  <p className="text-[#4D4D4D] leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-gradient-to-br from-[#106B38]/5 to-transparent" />
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h3 className="font-heading text-3xl font-bold text-[#1A1A1A] mb-4">
            Our Key Objectives
          </h3>
          <p className="text-[#666666] max-w-xl mx-auto">
            Strategic pillars that drive our incubation ecosystem forward.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
          {objectives.map((obj, index) => {
            const Icon = obj.icon
            return (
              <motion.div
                key={obj.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br border hover:shadow-lg transition-all duration-300"
                style={{ backgroundImage: `linear-gradient(135deg, ${obj.color}10, ${obj.color}05)`, borderColor: '#E6E6E6' }}
              >
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-white shadow-sm mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ color: obj.color }}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="font-heading font-semibold text-sm text-[#1A1A1A] mb-2">
                  {obj.title}
                </h4>
                <p className="text-xs text-[#666666] leading-relaxed">
                  {obj.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
