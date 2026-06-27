import { Helmet } from 'react-helmet-async'
import { useScrollTop } from '../hooks'
// import Breadcrumb from '../components/common/Breadcrumb'
import AboutHero from '../components/about/AboutHero'
import AboutContent from '../components/about/AboutContent'
import MissionVisionObjectives from '../components/about/MissionVisionObjectives'
import ProgramTimeline from '../components/about/ProgramTimeline'
import FocusAreas from '../components/about/FocusAreas'
import WhyChooseUs from '../components/about/WhyChooseUs'
import Ecosystem from '../components/about/Ecosystem'
import ImpactStats from '../components/about/ImpactStats'
import CoreValues from '../components/about/CoreValues'
import FAQSection from '../components/about/FAQSection'
import CTASection from '../components/about/CTASection'

const breadcrumbItems = [{ label: 'About Jawahar R-ABI' }]

export default function About() {
  useScrollTop()

  return (
    <>
      <Helmet>
        <title>About Jawahar R-ABI | JNKVV, Jabalpur</title>
        <meta
          name="description"
          content="Jawahar R-ABI is a premier agri-business incubator at JNKVV, Jabalpur. Learn about our mission, vision, programs, and impact in agri-innovation."
        />
      </Helmet>

      <AboutHero />
    
      <AboutContent />
      <MissionVisionObjectives />
      <ProgramTimeline />
      <FocusAreas />
      {/* <WhyChooseUs />
      <ImpactStats />
      <Ecosystem />
      <CoreValues />
      <FAQSection />
      <CTASection /> */}
    </>
  )
}
