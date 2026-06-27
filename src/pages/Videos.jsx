import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollTop } from '../hooks'
import Breadcrumb from '../components/common/Breadcrumb'
import Container from '../components/common/Container'
import { Play, X, Video as VideoIcon } from 'lucide-react'

const breadcrumbItems = [
  { label: 'Gallery', path: '/gallery' },
  { label: 'Videos' },
]

const videos = [
  { id: 1, title: 'Jawahar R-ABI Overview', embed: 'https://www.youtube.com/embed/dQw4w9WgXcQ', thumbnail: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80' },
  { id: 2, title: 'PRERNA Incubation Program', embed: 'https://www.youtube.com/embed/dQw4w9WgXcQ', thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80' },
  { id: 3, title: 'SAAKAR Acceleration Program', embed: 'https://www.youtube.com/embed/dQw4w9WgXcQ', thumbnail: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&q=80' },
  { id: 4, title: 'Startup Success Stories', embed: 'https://www.youtube.com/embed/dQw4w9WgXcQ', thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80' },
  { id: 5, title: 'Facilities Tour', embed: 'https://www.youtube.com/embed/dQw4w9WgXcQ', thumbnail: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80' },
  { id: 6, title: 'Mentorship & Training', embed: 'https://www.youtube.com/embed/dQw4w9WgXcQ', thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80' },
]

export default function Videos() {
  useScrollTop()
  const [selected, setSelected] = useState(null)

  return (
    <>
      <Helmet>
        <title>Videos | Jawahar R-ABI, JNKVV Jabalpur</title>
        <meta name="description" content="Watch videos of events, workshops, success stories, and facility tours at Jawahar R-ABI." />
      </Helmet>

      <section className="relative min-h-[30vh] md:min-h-[35vh] pb-8 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1536240478700-b869070f9279?w=1600&q=80" alt="Videos" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#064E2D]/90 to-[#106B38]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#064E2D]/50 to-transparent" />
        </div>
        <div className="relative z-10 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-relaxed">
            Videos
          </motion.h1>
          <Breadcrumb items={breadcrumbItems} />
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-[#F7F8FA]">
        <Container>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#106B38]/10 text-[#106B38] text-xs font-semibold tracking-wider uppercase mb-4">Watch</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-relaxed">
              Video <span className="text-[#106B38]">Gallery</span>
            </h2>
            <p className="mt-4 text-lg text-[#666666] max-w-2xl mx-auto">Click on any video to watch it.</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                onClick={() => setSelected(video)}
                className="group relative overflow-hidden rounded-2xl shadow-lg border border-[#E6E6E6] cursor-pointer hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="relative aspect-video">
                  <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-[#1A1A1A]/30 flex items-center justify-center group-hover:bg-[#1A1A1A]/40 transition-colors duration-300">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-xl group-hover:scale-110 transition-transform duration-300">
                      <Play className="w-7 h-7 text-[#106B38] ml-0.5" />
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-white">
                  <h3 className="font-heading font-bold text-sm text-[#1A1A1A] group-hover:text-[#106B38] transition-colors duration-200">{video.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>

          {videos.length === 0 && (
            <div className="text-center py-20">
              <VideoIcon className="w-16 h-16 text-[#999999] mx-auto mb-4" />
              <h3 className="font-heading text-xl font-bold text-[#1A1A1A] mb-2">No Videos Yet</h3>
              <p className="text-[#666666]">Check back soon.</p>
            </div>
          )}
        </Container>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-[#1A1A1A]/95 flex items-center justify-center p-6 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <button onClick={() => setSelected(null)} className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-10" aria-label="Close">
              <X className="w-8 h-8" />
            </button>
            <motion.div
              key={selected.id}
              initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.8, opacity: 0 }}
              className="w-full max-w-4xl aspect-video rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe src={selected.embed} title={selected.title} className="w-full h-full" allowFullScreen />
            </motion.div>
            <p className="absolute bottom-8 text-white/80 text-sm font-medium">{selected.title}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
