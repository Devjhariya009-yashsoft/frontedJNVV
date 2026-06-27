import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { galleryImages } from '../../utils'
import 'swiper/css'
import 'swiper/css/pagination'

export default function GallerySlider() {
  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      spaceBetween={16}
      slidesPerView={1}
      pagination={{ clickable: true }}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      breakpoints={{
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }}
      className="rounded-2xl"
    >
      {galleryImages.map((image) => (
        <SwiperSlide key={image.id}>
          <div className="group relative aspect-[4/3] overflow-hidden rounded-xl">
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white opacity-0 transition-all group-hover:opacity-100">
              <p className="text-sm font-medium">{image.alt}</p>
              <p className="text-xs text-white/60">{image.category}</p>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  )
}
