import { motion } from 'framer-motion'
import { FileText, BookOpen, Presentation, BarChart3, UserPlus, FileCheck, Download } from 'lucide-react'
import { downloads } from '../../utils'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'

const iconMap = {
  FileText: FileText,
  BookOpen: BookOpen,
  Presentation: Presentation,
  BarChart3: BarChart3,
  UserPlus: UserPlus,
  FileCheck: FileCheck,
}

const typeColors = {
  PDF: 'bg-red-100 text-red-600',
  PPT: 'bg-orange-100 text-orange-600',
  DOC: 'bg-blue-100 text-blue-600',
}

export default function DownloadSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <Container>
        <SectionHeading
          subtitle="Downloads"
          title="Resources & Documents"
          description="Access our resource library including application forms, brochures, and reports."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {downloads.map((item, index) => {
            const Icon = iconMap[item.icon] || FileText
            return (
              <motion.a
                key={item.id}
                href={item.link}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group flex items-center gap-6 rounded-xl bg-white p-5 shadow-sm ring-1 ring-dark/5 transition-all duration-300 hover:shadow-lg hover:ring-primary/20"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/5 to-secondary/5 text-primary transition-all duration-300 group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-heading text-sm font-bold text-dark">
                    {item.title}
                  </h3>
                  <p className="truncate text-xs text-gray-500">
                    {item.description}
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <span
                      className={`inline-flex items-center rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${typeColors[item.fileType] || 'bg-gray-100 text-gray-600'
                        }`}
                    >
                      {item.fileType}
                    </span>
                    <span className="text-[10px] text-gray-400">
                      {item.fileSize}
                    </span>
                  </div>
                </div>
                <Download className="h-5 w-5 shrink-0 text-gray-300 transition-all group-hover:text-primary" />
              </motion.a>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
