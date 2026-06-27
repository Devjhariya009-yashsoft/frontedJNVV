import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useScrollTop } from '../hooks'
import Breadcrumb from '../components/common/Breadcrumb'
import Container from '../components/common/Container'
import { Users, MapPin, Lightbulb, Building2, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

const breadcrumbItems = [{ label: 'Startups' }]

const startups = [
  { founder: 'Mr. Yomesh Soni', name: 'Shakambr Biotech Venture LLP', state: 'Madhya Pradesh', idea: 'Develop a 100 percent bio-degradable biopolymer made from starch, cellulose and PLA, which is completely bio-degradable and eco-friendly.' },
  { founder: 'Mr. Raj Narayan Raghuwansi', name: 'Green Echo', state: 'Madhya Pradesh', idea: 'Smart Tree Guard which provides survival security to trees from grazing animals along with fast growth of trees.' },
  { founder: 'Mr. Vaibhav Sharma', name: 'NK PRODUCTS', state: 'Madhya Pradesh', idea: 'Production of mushrooms and mushroom based products along with forward and backward linkages with farmers.' },
  { founder: 'Juhi Mallick Muley', name: 'Naturify', state: 'Maharashtra', idea: 'NutriMor — Moringa based energy bars with a blend of ayurvedic herbs, a healthy alternative to unhealthy snacks.' },
  { founder: 'Mr. Ambika Prasad Patel', name: 'Agadyati Herb & Food Pvt Ltd', state: 'Madhya Pradesh', idea: '100% organic stevia powder made from stevia leaves for diabetic patients to prevent and control diabetes.' },
  { founder: 'Mr. Pradeep Shende', name: 'Nirmala Shende Enterprises Pvt Ltd', state: 'Madhya Pradesh', idea: 'Farm Eco — One stop solution (Mobile App & Toll Free number) for agriculture extension, agro input, finance, logistics and marketing.' },
  { founder: 'Mr. Yatish Khare', name: 'Servm Advance System Pvt Ltd', state: 'Madhya Pradesh', idea: 'Sudoor — a GSM based starter controller enabling farmers to operate irrigation motors remotely via mobile phones.' },
  { founder: 'Mr. Adil Khan', name: 'USNA Kitchens Care LLP', state: 'Madhya Pradesh', idea: 'Onion paste and other organic spices production.' },
  { founder: 'Mr. Prathmesh Kant', name: 'Aggois Business Solution Pvt Ltd', state: 'Karnataka', idea: 'MSP invoice discounting — de-risking agriculture by providing post harvest financing to farmers.' },
  { founder: 'Hiresha Verma', name: 'Han Agrocare LLP', state: 'Uttarakhand', idea: 'Grow and sell organic Medicinal Mushrooms (Shitake, Ganoderma, Enoki) in fresh, dry and powdered form.' },
  { founder: 'Mr. Rakesh K. Singh', name: 'Aaharam India', state: 'Madhya Pradesh', idea: 'Mileto-G — a Multi Millet Meal, a balanced diet highly nutritious for diabetic patients, growing kids, pregnant women, and people recovering from illness.' },
  { founder: 'Mr. Hiren J. Panchal', name: 'Mittidhan Farmtech LLP', state: 'Gujarat', idea: 'Animal or Human driven efficient and durable agricultural equipments for small and marginal farmers.' },
  { founder: 'Mr. Arpit Gupta', name: 'Welkiv Solutions', state: 'Rajasthan', idea: 'Biodegradable and reusable packaging materials that put an end to the problem of stubble burning.' },
  { founder: 'Mrs. Manjiri Chande', name: 'Pararth Livelihood Promotion Pvt Ltd', state: 'Madhya Pradesh', idea: 'Goat Bank (Micro Leasing of Goats) — systematic risk management ensuring proper services, goat quality, and financial products.' },
  { founder: 'Mr. Ankit Raghuwanshi', name: 'Spark Green Ventures & Innovations', state: 'Madhya Pradesh', idea: 'Krishak Kalyan — intelligent farming platform providing end to end solutions from crop input to crop output for farmers.' },
  { founder: 'Miss Isha Deshpandey', name: 'SONORO', state: 'Madhya Pradesh', idea: 'A herbal composition OB Cubes that removes foul odor from clothes & storage units without extra efforts.' },
  { founder: 'Mr. Karan Rathi', name: 'Freshlane Ventures Pvt Ltd', state: 'Chhattisgarh', idea: 'An ecommerce platform connecting small farmers to end-consumers through an innovative technology platform.' },
  { founder: 'Mr. Varun Raheja', name: 'Raheja Solar Food Processing Pvt Ltd', state: 'Madhya Pradesh', idea: 'Cost-effective solar dryer for dehydrating fresh fruits and vegetables while retaining natural color, taste, and nutrients.' },
  { founder: 'Mr. Mohammad Azam', name: 'Patalkot Tribe Solutions LLP', state: 'Madhya Pradesh', idea: 'Mahua Seed Decorticator machine — low-cost, gender-friendly machine to separate Mahua rind from seed.' },
  { founder: 'Mr. Yashwant Dhakad', name: 'Kisaan Helpline (KH24 Agro Venture Pvt Ltd)', state: 'Madhya Pradesh', idea: 'A dedicated platform providing farmers with soil testing, training, quality seeds, crop protection, and village-level services.' },
  { founder: 'Mr. Rounak Jain', name: 'Taaza', state: 'Madhya Pradesh', idea: 'Fruits and Vegetable Cart focusing on hygienic, fresh products with contactless buying at doorsteps via WhatsApp orders.' },
  { founder: 'Mr. Pravesh Paradkar', name: 'Paradkar Agro Farm Pvt Ltd', state: 'Madhya Pradesh', idea: 'Electricity saver Hatching Machines for poultry industry to reduce losses from high mortality during poultry farming.' },
  { founder: 'Miss Pranjuli Garg', name: 'ProPlant Foods Pvt Ltd', state: 'Gujarat', idea: 'Plant-based meat — a vegetarian meat analogue curates to substitute animal meats.' },
  { founder: 'Manoj Banwari', name: 'Nurture Your Ideas Pvt Ltd', state: 'Madhya Pradesh', idea: 'AGRI UTSAV — integrated farm management platform addressing crop problems, farmer-service provider gaps, and business intelligence.' },
  { founder: 'Arpit Sahu', name: 'Veggo Fresh Agritech Pvt Ltd', state: 'Madhya Pradesh', idea: 'SaaS-based fresh produce supply chain startup addressing fresh produce sector challenges with doorstep delivery at 30% lower cost.' },
  { founder: 'Prakhar Mani Tripathi', name: 'Ouranos Robotics', state: 'Madhya Pradesh', idea: 'Agricultural robot automating plantation and irrigation work, enabling farmers to do all farming work from their phones.' },
  { founder: 'Radheshyam Suryavanshi', name: 'Tapti Silage Technology', state: 'Madhya Pradesh', idea: 'Mobile Application based Premium Silage Technology providing real-time information on silage inventory and demand-supply.' },
  { founder: 'Dr. Ravindra D. Waghmare', name: 'NANOSTAR', state: 'Maharashtra', idea: 'Black Diamond (Nano-Biochar) — nanotechnology based cost-effective, eco-friendly organic fertilizer for soil application.' },
  { founder: 'Dr. Shekhar Kumar Sahu & Dr. Alpna Dubey', name: 'AS Acre Machinery', state: 'Madhya Pradesh', idea: 'Tractor-less battery operated spot sowing machine with pre-sowing weeding operations.' },
  { founder: 'Susheel Taank', name: 'Taankbrothers Ventures Pvt Ltd', state: 'Madhya Pradesh', idea: 'Enabling rural families through Kadaknath poultry entrepreneurship with unique products and services.' },
  { founder: 'Mayur Pawar', name: 'Wingrow Agritech Company Ltd', state: 'Maharashtra', idea: "India's first stall booking platform for physical and virtual farmers markets connecting producers directly to consumers via AI/ML." },
  { founder: 'Swapnil S Muley', name: 'Renaissance Superfoods', state: 'Maharashtra', idea: 'ProMor — Moringa based super grain mix with innovative processing for improved nutrient retention.' },
  { founder: 'Yogesh Gajaralwar', name: 'Sanjivani Agro Machinery', state: 'Maharashtra', idea: 'Utilization of agro waste and bamboo waste converted into high value charcoal by anaerobic process.' },
]

export default function Startups() {
  useScrollTop()

  return (
    <>
      <Helmet>
        <title>Startups | Jawahar R-ABI, JNKVV Jabalpur</title>
        <meta
          name="description"
          content="Explore the innovative agri-startups incubated at Jawahar R-ABI. Meet the founders transforming Indian agriculture."
        />
      </Helmet>

      <section className="relative min-h-[30vh] md:min-h-[35vh] pb-8 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=1600&q=80"
            alt="Startups"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#064E2D]/90 to-[#106B38]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#064E2D]/50 to-transparent" />
        </div>
        <div className="relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-relaxed"
          >
            Our Startups
          </motion.h1>
          <Breadcrumb items={breadcrumbItems} />
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-[#F7F8FA]">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#106B38]/10 text-[#106B38] text-xs font-semibold tracking-wider uppercase mb-4">
              Incubated Startups
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-[#1A1A1A] leading-relaxed">
              Innovators We{' '}
              <span className="text-[#106B38]">Support</span>
            </h2>
            <p className="mt-4 text-lg text-[#666666] max-w-2xl mx-auto">
              {startups.length}+ agri-startups nurtured across India — from biotech to farm mechanization.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {startups.map((startup, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.5) }}
                className="group bg-white rounded-xl border border-[#F0F0F0] p-8 hover:shadow-[0_20px_40px_-12px_rgba(16,107,56,0.1)] transition-all duration-300"
              >
                <div className="flex items-start gap-6 mb-4">

                  <div className="min-w-0">
                    <h3 className="font-heading font-bold text-[#1A1A1A] text-lg leading-relaxed">
                      {startup.name}
                    </h3>
                    <div className="flex items-center gap-1 mt-1 text-xs text-[#666666]">
                      <MapPin className="w-3 h-3" />
                      {startup.state}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-3 text-sm font-medium text-[#666666]">
                  <span className="text-[#106B38] font-bold">•</span>
                  {startup.founder}
                </div>

                <div className="flex items-start gap-2">
                  <Lightbulb className="w-4 h-4 text-[#D4AF37] mt-0.5 shrink-0" />
                  <p className="text-xs text-[#666666] leading-relaxed line-clamp-3">
                    {startup.idea}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {startups.length === 0 && (
            <div className="text-center py-20">
              <Building2 className="w-16 h-16 text-[#999999] mx-auto mb-4" />
              <h3 className="font-heading text-xl font-bold text-[#1A1A1A] mb-2">No Startups Yet</h3>
              <p className="text-[#666666]">Be the first to join our incubation program.</p>
              <Link to="/contact" className="mt-4 inline-flex items-center gap-2 px-6 py-3 bg-[#106B38] text-white rounded-xl">
                Apply Now <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-center mt-12"
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-[#106B38] hover:bg-[#064E2D] text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-[#106B38]/20"
            >
              Join Our Incubation Program
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </Container>
      </section>
    </>
  )
}
