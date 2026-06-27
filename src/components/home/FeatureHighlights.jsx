import { Lightbulb, Target, Leaf, Users, Award, Globe, ArrowRight } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import cardBg from '../../assets/images/cardimg.jpg'
import 'swiper/css'
import { motion } from 'framer-motion'

const cardData = [
  {
    icon: Lightbulb,
    title: 'Our Vision',
    desc: 'To build a world-class ecosystem for agricultural innovation, sustainable farming, and rural prosperity.'
  },
  {
    icon: Target,
    title: 'Our Mission',
    desc: 'Empowering agri-startups, farmers, researchers, and rural entrepreneurs through incubation and technology.'
  },
  {
    icon: Leaf,
    title: 'Our Focus',
    desc: 'Driving research, innovation, incubation, training, technology transfer, and sustainable agriculture.'
  },
  {
    icon: Users,
    title: 'Community Growth',
    desc: 'Connecting farmers, startups, universities, investors, and industries for collaborative development.'
  },
  {
    icon: Award,
    title: 'Government Support',
    desc: 'Strengthening innovation through policy support, mentoring, funding opportunities, and strategic partnerships.'
  },
  {
    icon: Globe,
    title: 'Sustainable Impact',
    desc: 'Creating resilient rural economies by promoting modern agricultural practices and long-term sustainability.'
  }
]

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6 }
}

export default function FeatureHighlights() {
  return (
    <section className="bg-[#F7F8FA] py-[110px] px-6" aria-label="About Jawahar R-ABI">
      <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-[70px] items-center lg:items-start">

        <motion.div {...fadeUp} className="w-full lg:w-[38%] text-center lg:text-left">
          <span className="inline-block text-[#1B7F4D] font-semibold text-sm tracking-[2px] uppercase mb-4">
            About Jawahar R-ABI
          </span>

          <h2 className="font-heading text-5xl font-bold leading-[1.15] text-[#111827] mb-6">
            Innovation.<br />
            Collaboration.<br />
            Sustainable Agriculture.
          </h2>

          <p className="font-body text-base text-[#6B7280] leading-relaxed mb-10">
            Jawahar R-ABI is an initiative supported by the Government of Madhya Pradesh
            that promotes innovation, agri-startups, incubation, entrepreneurship,
            research, training, and sustainable agriculture.
          </p>

          <button
            className="group relative overflow-hidden inline-flex items-center gap-2 bg-[#1B7F4D] text-white font-semibold text-sm px-8 py-4 rounded-xl shadow-lg shadow-[#1B7F4D]/20 hover:shadow-xl hover:shadow-[#1B7F4D]/30 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
            aria-label="Know More About Jawahar R-ABI"
          >
            <span className="relative z-10 flex items-center gap-2">
              Know More About Us
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
            <span className="absolute inset-0 bg-white/10 scale-x-0 group-hover:scale-x-100 rounded-xl transition-transform duration-500 origin-left" />
          </button>
        </motion.div>

        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="w-full lg:w-[62%]"
        >
          <Swiper
            modules={[Autoplay]}
            spaceBetween={24}
            slidesPerView={3}
            autoplay={{ delay: 3000, pauseOnMouseEnter: true, disableOnInteraction: false }}
            loop
            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
            wrapperClass="items-stretch"
            className="!h-auto !px-0.5"
            aria-label="Program highlights carousel"
          >
            {cardData.map((card, i) => {
              const Icon = card.icon
              return (
                <SwiperSlide key={i} className="!h-auto">
                  <div
                    className="group relative overflow-hidden bg-white border border-[#E8ECEF] rounded-[18px] p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-[#1B7F4D] transition-all duration-300 h-full flex flex-col"
                    tabIndex={0}
                    aria-label={`${card.title}: ${card.desc}`}
                  >
                    <div 
                      className="absolute inset-0 opacity-50 z-0 pointer-events-none"
                      style={{ backgroundImage: `url("${cardBg}")`, backgroundSize: 'cover', backgroundPosition: 'bottom center', backgroundRepeat: 'no-repeat' }}
                    />
                    
                    <div className="relative z-10 flex flex-col h-full">
                      <div className="w-14 h-14 rounded-full bg-[#EAF8EF] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300 shadow-sm">
                        <Icon className="w-6 h-6 text-[#1B7F4D]" strokeWidth={1.8} aria-hidden="true" />
                      </div>
                      <h3 className="font-heading text-2xl font-bold text-[#051120] mb-3">
                        {card.title}
                      </h3>
                      <p className="font-body text-[15px] font-medium text-[#1A2530] leading-[1.8] flex-1">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
              )
            })}
          </Swiper>
        </motion.div>

      </div>
    </section>
  )
}
