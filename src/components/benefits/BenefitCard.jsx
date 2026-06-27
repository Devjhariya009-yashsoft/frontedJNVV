import { motion } from 'framer-motion'
import { Wallet, Users, Building2, Globe, Shield, TrendingUp } from 'lucide-react'
import { benefits } from '../../utils'
import Card from '../common/Card'

const iconMap = {
  Wallet: Wallet,
  Users: Users,
  Building2: Building2,
  Globe: Globe,
  Shield: Shield,
  TrendingUp: TrendingUp,
}

export default function BenefitCard() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {benefits.map((benefit, index) => {
        const Icon = iconMap[benefit.icon]
        return (
          <motion.div
            key={benefit.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <Card className="group h-full">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 text-primary transition-all duration-300 group-hover:scale-110">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-heading text-lg font-bold text-dark">
                {benefit.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-500">
                {benefit.description}
              </p>
            </Card>
          </motion.div>
        )
      })}
    </div>
  )
}
