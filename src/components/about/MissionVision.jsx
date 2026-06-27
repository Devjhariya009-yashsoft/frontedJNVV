import { motion } from 'framer-motion'
import { Target, Eye } from 'lucide-react'
import { missionVision } from '../../utils'
import Container from '../common/Container'

const iconMap = {
  Target: Target,
  Eye: Eye,
}

export default function MissionVision() {
  const items = [missionVision.mission, missionVision.vision]

  return (
    <section className="bg-white py-20 lg:py-24">
      <Container>
        <div className="grid gap-8 md:grid-cols-2">
          {items.map((item, index) => {
            const Icon = iconMap[item.icon] || Target
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br p-8 shadow-sm ring-1 ring-dark/5 transition-all duration-300 hover:shadow-xl lg:p-10"
                style={{
                  backgroundImage:
                    index === 0
                      ? 'linear-gradient(135deg, rgba(10,77,140,0.03), rgba(46,125,50,0.03))'
                      : 'linear-gradient(135deg, rgba(46,125,50,0.03), rgba(255,152,0,0.03))',
                }}
              >
                <div
                  className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${index === 0 ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'
                    } transition-all duration-300 group-hover:scale-110`}
                >
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mb-4 font-heading text-2xl font-bold text-dark">
                  {item.title}
                </h3>
                <p className="leading-relaxed text-gray-600">
                  {item.description}
                </p>
                <div
                  className={`absolute -bottom-6 -right-6 h-24 w-24 rounded-full ${index === 0 ? 'bg-primary/5' : 'bg-secondary/5'
                    }`}
                />
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
