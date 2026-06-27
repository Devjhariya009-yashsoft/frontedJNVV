import logo from '../../assets/icons/govtlogo.png'

const quickLinks = ['Home', 'About Us', 'Programs & Services', 'Start-ups', 'Media & Updates', 'Resources', 'Contact Us', 'Apply Now']
const resources = ['Downloads', 'FAQs', 'RTI', 'Privacy Policy', 'Terms & Conditions', 'Accessibility Statement', 'Sitemap']

export default function Footer() {
  return (
    <footer>
      <div className="bg-white border-t border-[#E8ECEF]">
        <div className="max-w-[1280px] mx-auto px-6 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

            <div>
              <div className="flex justify-center sm:justify-start mb-5">
                <img src={logo} alt="Jawahar R-ABI Logo" className="w-48 sm:w-52 object-contain" />
              </div>
              <p className="font-body text-[13px] text-[#6B7280] leading-relaxed mb-3">
                A premier incubation center fostering agri-innovation, entrepreneurship, and sustainable agriculture through mentorship, funding, and world-class infrastructure.
              </p>
              <p className="font-body text-[13px] text-[#6B7280] leading-relaxed mb-5">
                Jawaharlal Nehru Krishi Vishwavidyalaya, Jabalpur, Madhya Pradesh, India.
              </p>
              <div className="flex gap-2 flex-wrap">
                {[
                  { path: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' },
                  { path: 'M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z' },
                  { viewBox: '0 0 24 24', children: <><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></> },
                  { path: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z', circle: true },
                  { path: 'M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z', polygon: '9.75 15.02 15.5 12 9.75 8.98 9.75 15.02' }
                ].map((s, i) => (
                  <a key={i} href="#" className="w-8 h-8 rounded-full bg-[#EAF8EF] flex items-center justify-center hover:bg-[#0E8A52] transition-colors duration-200 group" aria-label="Social media">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill={s.fill || 'none'} stroke={s.path ? '#0E8A52' : 'none'} strokeWidth={s.path ? '1.8' : '0'} strokeLinecap="round" strokeLinejoin="round" className="group-hover:stroke-white transition-colors duration-200">
                      {s.path && <path d={s.path} />}
                      {s.circle && <circle cx="4" cy="4" r="2" />}
                      {s.children}
                      {s.polygon && <polygon points={s.polygon} fill="#fff" />}
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-sm text-[#132238] uppercase tracking-[1px] mb-5 pb-3 border-b border-[#E8ECEF]">Quick Links</h3>
              <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
                {quickLinks.map((l, i) => (
                  <li key={i}><a href="#" className="font-body text-[13px] text-[#6B7280] hover:text-[#0E8A52] no-underline transition-colors duration-200">{l}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-sm text-[#132238] uppercase tracking-[1px] mb-5 pb-3 border-b border-[#E8ECEF]">Resources</h3>
              <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
                {resources.map((l, i) => (
                  <li key={i}><a href="#" className="font-body text-[13px] text-[#6B7280] hover:text-[#0E8A52] no-underline transition-colors duration-200">{l}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-semibold text-sm text-[#132238] uppercase tracking-[1px] mb-5 pb-3 border-b border-[#E8ECEF]">Contact Us</h3>
              <div className="flex flex-col gap-3.5">
                <div className="flex items-start gap-2.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0E8A52" strokeWidth="2" className="flex-shrink-0 mt-0.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  <p className="font-body text-[13px] text-[#6B7280] m-0 leading-relaxed">Jawaharlal Nehru Krishi Vishwavidyalaya, Jabalpur, Madhya Pradesh, India.</p>
                </div>
                <div className="flex items-center gap-2.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0E8A52" strokeWidth="2" className="flex-shrink-0"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.59 4.9 2 2 0 0 1 3.56 2.7h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l.81-.81a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 17z"/></svg>
                  <div className="flex flex-col">
                    {/* <a href="tel:+917612688000" className="font-body text-[13px] text-[#6B7280] hover:text-[#0E8A52] no-underline transition-colors duration-200">+91 761 268 8000</a> */}
                    <a href="tel:07612688039" className="font-body text-[13px] text-[#6B7280] hover:text-[#0E8A52] no-underline transition-colors duration-200">0761-2688039</a>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0E8A52" strokeWidth="2" className="flex-shrink-0"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  <a href="mailto:jnkvv.rabi@gmail.com" className="font-body text-[13px] text-[#6B7280] hover:text-[#0E8A52] no-underline transition-colors duration-200">jnkvv.rabi@gmail.com</a>
                </div>
                <a href="#" className="inline-flex items-center justify-center gap-2 bg-[#0E8A52] text-white font-heading font-semibold text-xs px-4 py-3 rounded-lg hover:bg-[#1B7F4D] transition-colors duration-200 mt-1">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  GET DIRECTIONS
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div className="bg-[#0E8A52]">
        <div className="max-w-[1280px] mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="font-body text-xs text-white/90 m-0">
            © 2026 Jawahar R-ABI. All Rights Reserved. &nbsp;|&nbsp; Last Updated: 30 May 2026
          </p>
          <p className="font-body text-xs text-white/90 m-0">
            Designed &amp; Developed by .
          </p>
        </div>
      </div>
    </footer>
  )
}
