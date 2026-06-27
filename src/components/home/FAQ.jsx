import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import img1 from '../../assets/icons/1.png'
import img2 from '../../assets/icons/2.png'
import img3 from '../../assets/icons/3.png'
import img4 from '../../assets/icons/4.png'

const logos = [img1, img2, img3, img4]
const partners = [...logos, ...logos, ...logos]

export default function FAQ() {
  return (
    <section className="py-20 px-6 bg-[#F7F8FA]" aria-label="Our Partners">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-14">
          <span className="inline-block text-[#0E8A52] font-semibold text-sm tracking-[3px] uppercase bg-[#0E8A52]/10 px-4 py-1.5 rounded-full">
            Our Partners
          </span>
        </div>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={48}
          slidesPerView={4}
          speed={600}
          autoplay={{ delay: 2200, disableOnInteraction: false }}
          loop
          breakpoints={{
            0: { slidesPerView: 1 },
            480: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 }
          }}
          className="!pb-2"
          aria-label="Partner logos carousel"
        >
          {partners.map((src, i) => (
            <SwiperSlide key={i}>
              <div className="flex items-center justify-center h-[150px] px-4">
                <img
                  src={src}
                  alt={`Partner ${(i % 4) + 1}`}
                  className="max-w-full max-h-full object-contain hover:opacity-80 transition-opacity duration-300"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
