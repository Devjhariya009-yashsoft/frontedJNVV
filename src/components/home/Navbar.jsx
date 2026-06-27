import { useState, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, ArrowUpRight, ExternalLink } from 'lucide-react'
import govtLogo from '../../assets/icons/govtlogo.png'

const events = [
  { label: 'PRERNA Incubation Program', link: 'https://forms.gle/example1' },
  { label: 'SAAKAR Acceleration Program', link: 'https://forms.gle/example2' },
  { label: 'Student Innovation Challenge', link: 'https://forms.gle/example3' },
]

const aboutItems = [
  { label: 'About JNKVV', link: 'https://www.jnkvv.org/', external: true },
  { label: 'About Jawahar R-ABI', path: '/about' },
  { label: 'Team Jawahar R-ABI', path: '/team' },
]

const galleryItems = [
  { label: 'Image', path: '/gallery' },
  { label: 'Video', path: '/videos' },
]

const downloadItems = [
  { label: 'Newsletter', path: '/newsletter' },
  { label: 'Coffee Table Book', path: '/coffee-table-book' },
  { label: 'Annual Report', path: '/annual-report' },
  { label: 'Jawahar R-ABI Brochures', path: '/brochures' },
]

const mainLinks = [
  { label: 'Services', path: '/services' },
  { label: 'Events', path: '/events' },
  { label: 'Startup', path: '/startups' },
  { label: 'FAQ', path: '/faq' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const [applyOpen, setApplyOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [downloadOpen, setDownloadOpen] = useState(false)
  const applyTimer = useRef(null)
  const aboutTimer = useRef(null)
  const galleryTimer = useRef(null)
  const downloadTimer = useRef(null)

  const open = (setter, timer) => () => {
    clearTimeout(timer.current)
    setter(true)
  }

  const close = (setter, timer) => () => {
    timer.current = setTimeout(() => setter(false), 150)
  }

  const DropdownArrow = () => (
    <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-t border-l border-[#E8ECEF] rotate-45" />
  )

  return (
    <nav className="bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)] sticky top-0 z-100">
      <div className="max-w-[1440px] mx-auto px-6 h-[88px] flex items-center justify-between">
        <Link to="/">
          <img src={govtLogo} alt="Govt Logo" className="h-[60px] w-auto" />
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          <Link
            to="/"
            className={`font-heading font-medium text-[13.5px] no-underline pb-0.5 transition-colors duration-200 ${
              pathname === '/' ? 'text-[#106B38] border-b-2 border-[#106B38]' : 'text-[#1A1A1A] hover:text-[#106B38]'
            }`}
          >
            Home
          </Link>

          <div className="relative" onMouseEnter={open(setApplyOpen, applyTimer)} onMouseLeave={close(setApplyOpen, applyTimer)}>
            <button className={`font-heading font-medium text-[13.5px] no-underline pb-0.5 flex items-center gap-1 cursor-pointer bg-transparent transition-colors duration-200 ${
              applyOpen ? 'text-[#106B38] border-b-2 border-[#106B38]' : 'text-[#1A1A1A] hover:text-[#106B38]'
            }`}>
              Apply Now
              <ChevronDown className={`w-3.5 h-3.5 transition-all duration-200 ${applyOpen ? 'rotate-180 text-[#106B38]' : 'text-[#4D4D4D]'}`} />
            </button>

            {applyOpen && (
              <div className="absolute top-full left-1/2 pt-3 w-72 z-50" style={{ transform: 'translateX(-50%)' }} onMouseEnter={open(setApplyOpen, applyTimer)} onMouseLeave={close(setApplyOpen, applyTimer)}>
                <div className="dropdown-enter">
                  <div className="relative bg-white rounded-2xl shadow-[0_24px_48px_-12px_rgba(0,0,0,0.05)] border border-[#E8ECEF] py-2.5 overflow-hidden">
                    <DropdownArrow />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#F5FBF7]/50 to-transparent pointer-events-none" />
                    {events.map((ev, i) => (
                      <a key={i} href={ev.link} target="_blank" rel="noopener noreferrer" className="group relative flex items-center gap-3 px-5 py-3.5 mx-2 rounded-xl font-body text-[13px] text-[#1A1A1A] hover:text-[#0E8A52] no-underline transition-all duration-200">
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-0 bg-[#0E8A52] rounded-r-full group-hover:h-6 transition-all duration-200" />
                        <span className="flex-1">{ev.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280] group-hover:text-[#0E8A52] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 opacity-0 group-hover:opacity-100" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="relative" onMouseEnter={open(setAboutOpen, aboutTimer)} onMouseLeave={close(setAboutOpen, aboutTimer)}>
            <button className={`font-heading font-medium text-[13.5px] no-underline pb-0.5 flex items-center gap-1 cursor-pointer bg-transparent transition-colors duration-200 ${
              aboutOpen || pathname === '/about' || pathname === '/team' ? 'text-[#106B38] border-b-2 border-[#106B38]' : 'text-[#1A1A1A] hover:text-[#106B38]'
            }`}>
              About Us
              <ChevronDown className={`w-3.5 h-3.5 transition-all duration-200 ${aboutOpen ? 'rotate-180 text-[#106B38]' : 'text-[#4D4D4D]'}`} />
            </button>

            {aboutOpen && (
              <div className="absolute top-full left-1/2 pt-3 w-64 z-50" style={{ transform: 'translateX(-50%)' }} onMouseEnter={open(setAboutOpen, aboutTimer)} onMouseLeave={close(setAboutOpen, aboutTimer)}>
                <div className="dropdown-enter">
                  <div className="relative bg-white rounded-2xl shadow-[0_24px_48px_-12px_rgba(0,0,0,0.05)] border border-[#E8ECEF] py-2.5 overflow-hidden">
                    <DropdownArrow />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#F5FBF7]/50 to-transparent pointer-events-none" />
                    {aboutItems.map((item, i) => (
                      item.external ? (
                        <a key={i} href={item.link} target="_blank" rel="noopener noreferrer" className="group relative flex items-center gap-3 px-5 py-3.5 mx-2 rounded-xl font-body text-[13px] text-[#1A1A1A] hover:text-[#0E8A52] no-underline transition-all duration-200">
                          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-0 bg-[#0E8A52] rounded-r-full group-hover:h-6 transition-all duration-200" />
                          <span className="flex-1">{item.label}</span>
                          <ExternalLink className="w-3.5 h-3.5 text-[#6B7280] group-hover:text-[#0E8A52] transition-all duration-200" />
                        </a>
                      ) : (
                        <Link key={i} to={item.path} className="group relative flex items-center gap-3 px-5 py-3.5 mx-2 rounded-xl font-body text-[13px] text-[#1A1A1A] hover:text-[#0E8A52] no-underline transition-all duration-200">
                          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-0 bg-[#0E8A52] rounded-r-full group-hover:h-6 transition-all duration-200" />
                          <span className="flex-1">{item.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280] group-hover:text-[#0E8A52] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 opacity-0 group-hover:opacity-100" />
                        </Link>
                      )
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="relative" onMouseEnter={open(setGalleryOpen, galleryTimer)} onMouseLeave={close(setGalleryOpen, galleryTimer)}>
            <button className={`font-heading font-medium text-[13.5px] no-underline pb-0.5 flex items-center gap-1 cursor-pointer bg-transparent transition-colors duration-200 ${
              galleryOpen || pathname === '/gallery' || pathname === '/videos' ? 'text-[#106B38] border-b-2 border-[#106B38]' : 'text-[#1A1A1A] hover:text-[#106B38]'
            }`}>
              Gallery
              <ChevronDown className={`w-3.5 h-3.5 transition-all duration-200 ${galleryOpen ? 'rotate-180 text-[#106B38]' : 'text-[#4D4D4D]'}`} />
            </button>

            {galleryOpen && (
              <div className="absolute top-full left-1/2 pt-3 w-48 z-50" style={{ transform: 'translateX(-50%)' }} onMouseEnter={open(setGalleryOpen, galleryTimer)} onMouseLeave={close(setGalleryOpen, galleryTimer)}>
                <div className="dropdown-enter">
                  <div className="relative bg-white rounded-2xl shadow-[0_24px_48px_-12px_rgba(0,0,0,0.05)] border border-[#E8ECEF] py-2.5 overflow-hidden">
                    <DropdownArrow />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#F5FBF7]/50 to-transparent pointer-events-none" />
                    {galleryItems.map((item, i) => (
                      <Link key={i} to={item.path} className="group relative flex items-center gap-3 px-5 py-3.5 mx-2 rounded-xl font-body text-[13px] text-[#1A1A1A] hover:text-[#0E8A52] no-underline transition-all duration-200">
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-0 bg-[#0E8A52] rounded-r-full group-hover:h-6 transition-all duration-200" />
                        <span className="flex-1">{item.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280] group-hover:text-[#0E8A52] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 opacity-0 group-hover:opacity-100" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="relative" onMouseEnter={open(setDownloadOpen, downloadTimer)} onMouseLeave={close(setDownloadOpen, downloadTimer)}>
            <button className={`font-heading font-medium text-[13.5px] no-underline pb-0.5 flex items-center gap-1 cursor-pointer bg-transparent transition-colors duration-200 ${
              downloadOpen || pathname === '/newsletter' || pathname === '/coffee-table-book' || pathname === '/annual-report' || pathname === '/brochures' ? 'text-[#106B38] border-b-2 border-[#106B38]' : 'text-[#1A1A1A] hover:text-[#106B38]'
            }`}>
              Download
              <ChevronDown className={`w-3.5 h-3.5 transition-all duration-200 ${downloadOpen ? 'rotate-180 text-[#106B38]' : 'text-[#4D4D4D]'}`} />
            </button>

            {downloadOpen && (
              <div className="absolute top-full left-1/2 pt-3 w-64 z-50" style={{ transform: 'translateX(-50%)' }} onMouseEnter={open(setDownloadOpen, downloadTimer)} onMouseLeave={close(setDownloadOpen, downloadTimer)}>
                <div className="dropdown-enter">
                  <div className="relative bg-white rounded-2xl shadow-[0_24px_48px_-12px_rgba(0,0,0,0.05)] border border-[#E8ECEF] py-2.5 overflow-hidden">
                    <DropdownArrow />
                    <div className="absolute inset-0 bg-gradient-to-b from-[#F5FBF7]/50 to-transparent pointer-events-none" />
                    {downloadItems.map((item, i) => (
                      <Link key={i} to={item.path} className="group relative flex items-center gap-3 px-5 py-3.5 mx-2 rounded-xl font-body text-[13px] text-[#1A1A1A] hover:text-[#0E8A52] no-underline transition-all duration-200">
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-0 bg-[#0E8A52] rounded-r-full group-hover:h-6 transition-all duration-200" />
                        <span className="flex-1">{item.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#6B7280] group-hover:text-[#0E8A52] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 opacity-0 group-hover:opacity-100" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {mainLinks.map((item, i) => {
            const isActive = pathname === item.path
            return (
              <Link
                key={i}
                to={item.path}
                className={`font-heading font-medium text-[13.5px] no-underline pb-0.5 transition-colors duration-200 ${
                  isActive ? 'text-[#106B38] border-b-2 border-[#106B38]' : 'text-[#1A1A1A] hover:text-[#106B38]'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </div>

        <Link
          to="/contact"
          className="bg-[#106B38] text-white font-heading font-medium text-[14px] h-12 px-6 flex items-center justify-center rounded-lg tracking-wide hover:bg-[#064E2D] transition-all duration-300 no-underline"
        >
          CONTACT US
        </Link>
      </div>

      <style>{`
        .dropdown-enter {
          animation: dropIn 0.2s ease-out;
        }
        @keyframes dropIn {
          from { opacity: 0; transform: translateY(-6px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </nav>
  )
}
