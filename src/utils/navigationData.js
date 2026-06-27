export const navLinks = [
  { name: 'Home', path: '/', hasDropdown: false },
  {
    name: 'About Us',
    path: '/about',
    hasDropdown: true,
    dropdownItems: [
      { name: 'About R-ABI', path: '/about' },
      { name: 'Director Message', path: '/about#message' },
      { name: 'Mission & Vision', path: '/about#mission' },
      { name: 'Team', path: '/about#team' },
    ],
  },
  {
    name: 'Services',
    path: '/services',
    hasDropdown: true,
    dropdownItems: [
      { name: 'Incubation', path: '/services#incubation' },
      { name: 'Mentorship', path: '/services#mentorship' },
      { name: 'Funding Support', path: '/services#funding' },
      { name: 'Infrastructure', path: '/services#infrastructure' },
    ],
  },
  {
    name: 'Programs',
    path: '/programs',
    hasDropdown: true,
    dropdownItems: [
      { name: 'ARISE', path: '/programs#arise' },
      { name: 'LEAP', path: '/programs#leap' },
      { name: 'ASPIRE', path: '/programs#aspire' },
      { name: 'RISE', path: '/programs#rise' },
    ],
  },
  { name: 'Startups', path: '/startups', hasDropdown: false },
  { name: 'Gallery', path: '/gallery', hasDropdown: false },
  { name: 'Downloads', path: '/downloads', hasDropdown: false },
  { name: 'Events', path: '/events', hasDropdown: false },
  { name: 'FAQ', path: '/faq', hasDropdown: false },
  { name: 'Contact', path: '/contact', hasDropdown: false },
]
