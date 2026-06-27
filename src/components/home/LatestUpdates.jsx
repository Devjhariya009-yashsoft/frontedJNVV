const announcements = [
  { title: 'Applications open for PRERNA, SAAKAR 8.0 & SOP', date: '30 May 2026' },
  { title: 'Workshop on Agri-Business Model Canvas', date: '25 May 2026' },
  { title: 'Webinar on IPR for Start-ups', date: '20 May 2026' },
]

const galleryImgs = [
  'https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=400&q=80',
]

export default function LatestUpdates() {
  return (
    <section style={{ padding: '64px 24px', backgroundColor: '#F7F8FA' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>

        <h2 style={{
          fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: '28px',
          color: '#064E2D', textAlign: 'center', margin: '0 0 48px 0',
          textTransform: 'uppercase', letterSpacing: '2px'
        }}>
          LATEST UPDATES &amp; MEDIA
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '28px' }}>

          {/* Column 1: Announcements */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '2px solid #E6E6E6', paddingBottom: '12px', marginBottom: '20px' }}>
              <h3 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: '17px', color: '#1A1A1A', margin: 0 }}>Latest Announcements</h3>
              <a href="#" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500, fontSize: '12px', color: '#106B38', textDecoration: 'none' }}>View All →</a>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {announcements.map((a, i) => (
                <div key={i} style={{
                  backgroundColor: '#fff', borderRadius: '8px',
                  border: '1px solid #E6E6E6', padding: '16px 18px',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
                  cursor: 'pointer', transition: 'box-shadow 0.2s'
                }}>
                  <p style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500, fontSize: '13px', color: '#1A1A1A', margin: 0, lineHeight: 1.5, maxWidth: '72%' }}>{a.title}</p>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '11px', color: '#4D4D4D', whiteSpace: 'nowrap', marginTop: '2px' }}>{a.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Gallery */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '2px solid #E6E6E6', paddingBottom: '12px', marginBottom: '20px' }}>
              <h3 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: '17px', color: '#1A1A1A', margin: 0 }}>Photo Gallery</h3>
              <a href="#" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500, fontSize: '12px', color: '#106B38', textDecoration: 'none' }}>View All →</a>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              {galleryImgs.map((src, i) => (
                <div key={i} style={{ aspectRatio: '4/3', borderRadius: '8px', overflow: 'hidden', border: '1px solid #E6E6E6' }}>
                  <img src={src} alt={`Gallery ${i+1}`} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.3s' }} />
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Featured Startup */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '2px solid #E6E6E6', paddingBottom: '12px', marginBottom: '20px' }}>
              <h3 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: '17px', color: '#1A1A1A', margin: 0 }}>Featured Start-up</h3>
              <a href="#" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 500, fontSize: '12px', color: '#106B38', textDecoration: 'none' }}>View All →</a>
            </div>
            <div style={{
              backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #E6E6E6',
              padding: '28px 24px', textAlign: 'center', display: 'flex',
              flexDirection: 'column', alignItems: 'center'
            }}>
              <div style={{ width: '80px', height: '80px', borderRadius: '50%', border: '2px solid #E6E6E6', overflow: 'hidden', marginBottom: '16px' }}>
                <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=150&q=80" alt="AgriNutri" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <h4 style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: '16px', color: '#1A1A1A', margin: '0 0 8px 0' }}>
                AgriNutri Innovations Pvt. Ltd.
              </h4>
              <span style={{
                display: 'inline-block', backgroundColor: '#DFF5E8', color: '#106B38',
                fontFamily: "'Inter', sans-serif", fontSize: '11px', fontWeight: 500,
                padding: '4px 12px', borderRadius: '20px', marginBottom: '16px'
              }}>Health &amp; Nutrition</span>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#4D4D4D', lineHeight: 1.65, margin: '0 0 20px 0' }}>
                Developing nutrient-rich functional foods using millets and indigenous superfoods.
              </p>
              <a href="#" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 600, fontSize: '13px', color: '#106B38', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                Read Success Story →
              </a>
              <div style={{ display: 'flex', gap: '6px', marginTop: '20px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#106B38' }} />
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#E6E6E6' }} />
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#E6E6E6' }} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
