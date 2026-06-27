import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { contactInfo } from '../../utils'

export default function ContactCard() {
  const details = [
    { icon: MapPin, label: 'Address', value: contactInfo.address },
    { icon: Phone, label: 'Phone', value: contactInfo.phone, href: `tel:${contactInfo.phone}` },
    { icon: Mail, label: 'Email', value: contactInfo.email, href: `mailto:${contactInfo.email}` },
    { icon: Clock, label: 'Working Hours', value: contactInfo.workingHours },
  ]

  return (
    <div className="space-y-4">
      {details.map((detail) => {
        const Icon = detail.icon
        const content = (
          <div className="flex items-start gap-6 rounded-xl bg-white p-6 shadow-sm ring-1 ring-dark/5 transition-all hover:shadow-md">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                {detail.label}
              </p>
              <p className="mt-0.5 text-sm font-medium text-dark">
                {detail.value}
              </p>
            </div>
          </div>
        )

        if (detail.href) {
          return (
            <a key={detail.label} href={detail.href}>
              {content}
            </a>
          )
        }
        return <div key={detail.label}>{content}</div>
      })}
    </div>
  )
}
