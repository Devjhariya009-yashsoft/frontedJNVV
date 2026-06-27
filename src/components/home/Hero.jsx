import React from 'react'
import heroBg from '../../assets/images/hero.png'

const bgSlides = [
  { url: heroBg, position: 'center' },
  { url: heroBg, position: 'center' },
]

export default function Hero() {
  const [slideIndex, setSlideIndex] = React.useState(0)

  React.useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex(prev => (prev + 1) % bgSlides.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section style={{ position: 'relative', width: '100%', overflow: 'hidden', minHeight: '580px', backgroundColor: '#F7F8FA' }}>

      {/* Background Auto Slider */}
      {bgSlides.map((slide, i) => (
        <div key={i} style={{
          position: 'absolute', inset: 0, zIndex: 0,
          backgroundImage: `url("${slide.url}")`,
          backgroundSize: 'cover',
          backgroundPosition: slide.position,
          opacity: i === slideIndex ? 1 : 0,
          transition: 'opacity 1.2s ease-in-out',
        }} />
      ))}

      <div style={{
        maxWidth: '1440px', margin: '0 auto', padding: '64px 24px 80px',
        position: 'relative', zIndex: 1,
        display: 'flex', alignItems: 'center', gap: '48px'
      }}>

        {/* Left Text */}
        <div style={{ flex: '0 0 48%' }}>
          <p style={{
            fontFamily: "'Poppins', sans-serif", fontWeight: 500, fontSize: '14px',
            color: '#4D4D4D', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '8px', margin: '0 0 8px 0'
          }}>
            Empowering The
          </p>
          <h1 style={{
            fontFamily: "'Poppins', sans-serif", fontWeight: 800,
            fontSize: '68px', lineHeight: 1.05, color: '#064E2D',
            margin: '0 0 32px 0', letterSpacing: 'normal'
          }}>
            FUTURE OF<br />AGRICULTURE
          </h1>
          <p style={{
            fontFamily: "'Inter', sans-serif", fontSize: '18px',
            color: '#1A1A1A', lineHeight: 1.7, maxWidth: '540px',
            margin: '0 0 48px 0'
          }}>
            Nurturing agri-innovators &amp; start-ups for a sustainable and self-reliant India.
          </p>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button style={{
              backgroundColor: '#106B38', color: '#fff',
              fontFamily: "'Poppins', sans-serif", fontWeight: 500, fontSize: '14px',
              height: '48px', padding: '0 24px', border: 'none', borderRadius: '8px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '8px',
              transition: 'all 0.3s ease', letterSpacing: '0.5px'
            }}>
              APPLY NOW <span>→</span>
            </button>
            <button style={{
              backgroundColor: '#fff', color: '#064E2D',
              fontFamily: "'Poppins', sans-serif", fontWeight: 500, fontSize: '14px',
              height: '48px', padding: '0 24px', border: '1px solid #E6E6E6', borderRadius: '8px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '8px',
              transition: 'all 0.3s ease'
            }}>
              EXPLORE PROGRAMS <span>→</span>
            </button>
          </div>
        </div>

      
      </div>
    </section>
  )
}
