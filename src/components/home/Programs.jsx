import { useState } from 'react'

const programs = [
  {
    title: 'PRERNA',
    desc: 'Promoting Research & Entrepreneurship through Rural & Agri-Business Incubation',
    fullDesc: 'PRERNA (Promoting Research & Entrepreneurship through Rural & Agri-Business Incubation) is a flagship program designed to foster innovation and entrepreneurship in the agricultural sector. It provides end-to-end support including ideation workshops, mentorship, seed funding, incubation facilities, and market linkages for rural and agri-based startups. The program aims to build a robust ecosystem that empowers aspiring entrepreneurs to transform innovative ideas into successful ventures.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&h=450&fit=crop'
  },
  {
    title: 'SAAKAR',
    desc: 'Scaling Agri-Startups through Incubation, Acceleration & Knowledge-based Support',
    fullDesc: 'SAAKAR (Scaling Agri-Startups through Incubation, Acceleration & Knowledge-based Support) is an advanced acceleration program that helps agri-startups scale their operations and achieve sustainable growth. It offers mentorship from industry experts, capacity building workshops, investor connect, market linkages, and access to a vast network of agri-ecosystem stakeholders. The program is tailored to help startups achieve product-market fit and secure follow-on funding.',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=450&fit=crop'
  },
  {
    title: 'Student Oriented Programme',
    desc: 'Inspiring students for agri-innovation, entrepreneurship & start-up creation',
    fullDesc: 'The Student Oriented Programme is designed to ignite the entrepreneurial spirit among students across India. It includes student innovation challenges, hackathons, internship programs with agri-startups, entrepreneurship awareness camps, and pre-incubation support. The program aims to build a strong pipeline of young agri-entrepreneurs by providing them with the necessary skills, knowledge, and resources to pursue innovative ideas in agriculture and allied sectors.',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=450&fit=crop'
  },
  {
    title: 'Incubation Services',
    desc: 'Mentorship, Capacity Building, Business Development, IPR, Funding & Networking',
    fullDesc: 'RABI Foundation offers world-class incubation services for agri-startups at various stages of their journey. Our incubation program provides mentorship from seasoned industry professionals, capacity building workshops, business development support, IPR and legal assistance, seed funding opportunities, co-working space, laboratory access, and connections to a pan-India network of agri-ecosystem stakeholders including corporates, government agencies, and research institutions.',
    image: 'https://images.unsplash.com/photo-1559223607-a43c990c692c?w=600&h=450&fit=crop'
  }
]

export default function Programs() {
  const [hoveredIdx, setHoveredIdx] = useState(null)
  const [popup, setPopup] = useState(null)

  return (
    <section style={{ padding: '72px 24px 80px', backgroundColor: '#Fff' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>

        <h2 style={{
          fontFamily: "'Poppins', sans-serif", fontWeight: 700,
          fontSize: '28px', color: '#064E2D', textAlign: 'center',
          margin: '0 0 48px 0', letterSpacing: '2px', textTransform: 'uppercase'
        }}>
          OUR PROGRAMS
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
          gap: '24px'
        }}>
          {programs.map((p, i) => (
            <div key={i}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              style={{
                position: 'relative',
                borderRadius: '16px',
                overflow: 'hidden',
                height: '360px',
                backgroundImage: `url(${p.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                boxShadow: '0 4px 20px rgba(0,0,0,0.12)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                transform: hoveredIdx === i ? 'translateY(-6px)' : 'translateY(0)',
              }}
            >
              <div style={{
                position: 'absolute', inset: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.15) 60%, rgba(0,0,0,0.05) 100%)',
                transition: 'opacity 0.3s'
              }} />

              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                padding: '24px 20px 20px',
                zIndex: 2
              }}>
                <h3 style={{
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 700,
                  fontSize: '18px',
                  color: '#fff',
                  margin: '0 0 6px 0',
                  letterSpacing: '1px',
                  textShadow: '0 2px 8px rgba(0,0,0,0.4)',
                  cursor: 'default'
                }}>
                  {p.title}
                </h3>

                <div style={{
                  maxHeight: hoveredIdx === i ? '80px' : '0',
                  opacity: hoveredIdx === i ? 1 : 0,
                  overflow: 'hidden',
                  transition: 'max-height 0.35s ease, opacity 0.3s ease',
                }}>
                  <p style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '13px',
                    color: 'rgba(255,255,255,0.92)',
                    lineHeight: 1.65,
                    margin: '0 0 8px 0',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    textShadow: '0 1px 3px rgba(0,0,0,0.3)'
                  }}>
                    {p.desc}
                  </p>
                  <button
                    onClick={(e) => { e.stopPropagation(); setPopup(p) }}
                    style={{
                      background: 'rgba(255,255,255,0.15)',
                      border: '1px solid rgba(255,255,255,0.35)',
                      color: '#fff',
                      padding: '5px 16px',
                      borderRadius: '20px',
                      fontSize: '12px',
                      fontFamily: "'Poppins', sans-serif",
                      fontWeight: 500,
                      cursor: 'pointer',
                      backdropFilter: 'blur(6px)',
                      transition: 'background 0.2s'
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                  >
                    Know More →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {popup && (
        <div
          onClick={() => setPopup(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 1000,
            backgroundColor: 'rgba(0,0,0,0.55)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '20px',
            backdropFilter: 'blur(6px)',
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              backgroundColor: '#fff',
              borderRadius: '20px',
              maxWidth: '480px',
              width: '100%',
              maxHeight: '85vh',
              overflow: 'auto',
              position: 'relative',
              boxShadow: '0 25px 80px rgba(0,0,0,0.35)',
              animation: 'popIn 0.25s ease'
            }}
          >
            <button
              onClick={() => setPopup(null)}
              aria-label="Close"
              style={{
                position: 'absolute', top: '12px', right: '12px',
                width: '34px', height: '34px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: 'rgba(0,0,0,0.45)',
                color: '#fff',
                cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '16px', lineHeight: 1,
                zIndex: 3,
                backdropFilter: 'blur(4px)',
                transition: 'background 0.2s'
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.65)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0.45)'}
            >
              ✕
            </button>

            <div style={{
              height: '200px',
              backgroundImage: `url(${popup.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              borderRadius: '20px 20px 0 0'
            }} />

            <div style={{ padding: '28px 28px 32px' }}>
              <h3 style={{
                fontFamily: "'Poppins', sans-serif", fontWeight: 700,
                fontSize: '20px', color: '#1A1A1A', margin: '0 0 14px 0'
              }}>
                {popup.title}
              </h3>
              <p style={{
                fontFamily: "'Inter', sans-serif", fontSize: '14px',
                color: '#4D4D4D', lineHeight: 1.75, margin: 0
              }}>
                {popup.fullDesc}
              </p>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.92) translateY(12px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </section>
  )
}
