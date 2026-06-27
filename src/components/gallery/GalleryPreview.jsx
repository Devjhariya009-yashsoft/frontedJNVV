import { motion } from 'framer-motion'
import { galleryImages } from '../../utils'
import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'
import Button from '../common/Button'

export default function GalleryPreview() {
  const images = galleryImages.slice(0, 4)

  return (
    <section className="py-20 lg:py-24">
      <Container>
        <SectionHeading
          subtitle="Gallery"
          title="A Glimpse Into Our Ecosystem"
          description="Explore moments from our events, facilities, and startup journey."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-xl shadow-sm ring-1 ring-dark/5 ${index === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
                }`}
              style={{ aspectRatio: index === 0 ? 'auto' : '4/3' }}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-110 ${index === 0 ? 'min-h-[400px]' : ''
                  }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                <p className="text-sm font-medium">{image.alt}</p>
                <p className="text-xs text-white/60">{image.category}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 text-center"
        >
          <Button to="/gallery" variant="outline">
            View Full Gallery
          </Button>
        </motion.div>
      </Container>
    </section>
  )
}
