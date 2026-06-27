import Container from '../common/Container'
import SectionHeading from '../common/SectionHeading'
import BenefitCard from './BenefitCard'

export default function BenefitsSection() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <Container>
        <SectionHeading
          subtitle="Key Benefits"
          title="Why Join Jawahar R-ABI?"
          description="Comprehensive support system designed to help agri-startups thrive and scale."
        />
        <BenefitCard />
      </Container>
    </section>
  )
}
