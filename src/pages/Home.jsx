import { Helmet } from 'react-helmet-async'
import AnnouncementBar from '../components/home/AnnouncementBar'
import Hero from '../components/home/Hero'
import FeatureHighlights from '../components/home/FeatureHighlights'
import Programs from '../components/home/Programs'
import LatestUpdates from '../components/home/LatestUpdates'
import Downloads from '../components/home/Downloads'
import FAQ from '../components/home/FAQ'
import ContactCTA from '../components/home/ContactCTA'

export default function Home() {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", backgroundColor: '#F7F8FA', minHeight: '100vh' }}>
      <Helmet>
        <title>Jawahar R-ABI | JNKVV - Rural Agri Business Incubator</title>
        <meta name="description" content="Jawahar R-ABI is a premier incubation center at JNKVV, empowering agri-innovators & start-ups for a sustainable and self-reliant India." />
      </Helmet>
      <AnnouncementBar />
      <main id="main-content">
        <Hero />
        <FeatureHighlights />
        <Programs />
        <LatestUpdates />
        <Downloads />
        <FAQ />
      </main>
      {/* <ContactCTA /> */}
    </div>
  )
}
