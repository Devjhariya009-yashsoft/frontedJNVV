export default function AnnouncementBar() {
  return (
    <div style={{ backgroundColor: '#106B38', color: '#fff', height: '48px', display: 'flex', alignItems: 'center' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto', padding: '0 24px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', overflow: 'hidden', flex: 1 }}>
          <div style={{
            backgroundColor: '#D4AF37',
            color: '#1A1A1A',
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 700,
            fontSize: '11px',
            padding: '4px 12px',
            borderRadius: '2px',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            whiteSpace: 'nowrap',
            flexShrink: 0
          }}>
            LATEST ANNOUNCEMENT
          </div>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            Applications are open for PRERNA, SAAKAR 8.0 &amp; Student Oriented Programme &nbsp;|&nbsp; Last Date: 30 June 2026
          </div>
        </div>

        <a href="/events" style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          color: '#fff',
          textDecoration: 'none',
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 500,
          fontSize: '13px',
          whiteSpace: 'nowrap',
          marginLeft: '20px',
          flexShrink: 0
        }}>
          View All Announcements
          <span style={{ fontSize: '16px' }}>→</span>
        </a>

      </div>
    </div>
  )
}
