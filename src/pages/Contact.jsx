import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { useScrollTop } from '../hooks'
import Breadcrumb from '../components/common/Breadcrumb'
import Container from '../components/common/Container'
import { MapPin, Phone, Mail, Clock, Send, Loader2, CheckCircle2, Link2, MessageSquare, Play, Image } from 'lucide-react'
import { contactInfo } from '../utils'

const breadcrumbItems = [{ label: 'Contact' }]

const socialIcons = [
  { icon: Link2, href: contactInfo.socialLinks.facebook, label: 'Facebook' },
  { icon: MessageSquare, href: contactInfo.socialLinks.twitter, label: 'Twitter' },
  { icon: Link2, href: contactInfo.socialLinks.linkedin, label: 'LinkedIn' },
  { icon: Play, href: contactInfo.socialLinks.youtube, label: 'YouTube' },
  { icon: Image, href: contactInfo.socialLinks.instagram, label: 'Instagram' },
]

export default function Contact() {
  useScrollTop()
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      setError('Please fill in all required fields.')
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      setForm({ name: '', email: '', phone: '', message: '' })
    }, 1200)
  }

  return (
    <>
      <Helmet>
        <title>Contact Us | Jawahar R-ABI, JNKVV Jabalpur</title>
        <meta name="description" content="Get in touch with Jawahar R-ABI. Reach out to our team for inquiries about incubation programs, partnerships, and agri-innovation support." />
      </Helmet>

      <section className="relative min-h-[30vh] md:min-h-[35vh] pb-8 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80" alt="Contact" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#064E2D]/90 to-[#106B38]/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#064E2D]/50 to-transparent" />
        </div>
        <div className="relative z-10 text-center">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-relaxed">
            Contact Us
          </motion.h1>
          <Breadcrumb items={breadcrumbItems} />
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-[#F7F8FA]">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-white border border-[#E6E6E6] p-8 rounded-2xl">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#106B38]/10 text-[#106B38] text-xs font-semibold tracking-wider uppercase mb-4">
                Get in Touch
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-[#1A1A1A] leading-relaxed mb-5">
                Let's{' '}
                <span className="text-[#106B38]">Connect</span>
              </h2>
              <p className="text-[#4D4D4D] mb-10">
                Have a question about our programs, want to apply, or interested in partnering with us? Reach out and our team will get back to you.
              </p>

              <div className="space-y-5">
                <div className="flex items-start gap-6 p-5 bg-white rounded-2xl border border-[#E6E6E6] hover:shadow-md transition-shadow duration-200">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#106B38]/10 text-[#106B38]">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-sm text-[#1A1A1A]">Address</h3>
                    <p className="text-sm text-[#666666] mt-1">{contactInfo.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 p-5 bg-white rounded-2xl border border-[#E6E6E6] hover:shadow-md transition-shadow duration-200">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#0E8A52]/10 text-[#0E8A52]">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-sm text-[#1A1A1A]">Phone</h3>
                    <a href={`tel:${contactInfo.phone}`} className="text-sm text-[#666666] mt-1 block hover:text-[#106B38] transition-colors">{contactInfo.phone}</a>
                  </div>
                </div>

                <div className="flex items-start gap-6 p-5 bg-white rounded-2xl border border-[#E6E6E6] hover:shadow-md transition-shadow duration-200">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#D4AF37]/10 text-[#D4AF37]">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-sm text-[#1A1A1A]">Email</h3>
                    <a href={`mailto:${contactInfo.email}`} className="text-sm text-[#666666] mt-1 block hover:text-[#106B38] transition-colors">{contactInfo.email}</a>
                  </div>
                </div>

                <div className="flex items-start gap-6 p-5 bg-white rounded-2xl border border-[#E6E6E6] hover:shadow-md transition-shadow duration-200">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#106B38]/10 text-[#106B38]">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-sm text-[#1A1A1A]">Working Hours</h3>
                    <p className="text-sm text-[#666666] mt-1">{contactInfo.workingHours}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="font-heading font-semibold text-sm text-[#1A1A1A] mb-4">Follow Us</h3>
                <div className="flex gap-3">
                  {socialIcons.map((s) => {
                    const Icon = s.icon
                    return (
                      <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                        className="flex h-12 w-12 items-center justify-center rounded-lg bg-white border border-[#E6E6E6] text-[#666666] hover:bg-[#106B38] hover:text-white hover:border-[#106B38] transition-all duration-200"
                      >
                        <Icon className="w-5 h-5" />
                      </a>
                    )
                  })}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-xl border border-[#E6E6E6]">
                {submitted ? (
                  <div className="text-center py-12">
                    <CheckCircle2 className="w-16 h-16 text-[#0E8A52] mx-auto mb-4" />
                    <h3 className="font-heading text-xl font-bold text-[#1A1A1A] mb-2">Message Sent!</h3>
                    <p className="text-[#666666] text-sm">Thank you for reaching out. We'll get back to you shortly.</p>
                    <button onClick={() => setSubmitted(false)} className="mt-6 px-6 py-3 bg-[#106B38] text-white rounded-lg text-sm font-semibold hover:bg-[#064E2D] transition-colors">
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="font-heading text-xl font-bold text-[#1A1A1A] mb-1">Send us a Message</h3>
                    <p className="text-sm text-[#666666] mb-6">Fill in the form below and we'll respond within 24 hours.</p>
                    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-[#1A1A1A] mb-1.5">Full Name *</label>
                        <input
                          id="name" name="name" type="text" value={form.name} onChange={handleChange}
                          className="w-full px-4 py-2.5 rounded-lg border border-[#E6E6E6] bg-white text-sm text-[#1A1A1A] placeholder-[#999999] focus:outline-none focus:ring-1 focus:ring-[#106B38]/20 focus:border-[#106B38] transition-all duration-200"
                          placeholder="Enter your full name"
                          aria-required="true"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-[#1A1A1A] mb-1.5">Email Address *</label>
                        <input
                          id="email" name="email" type="email" value={form.email} onChange={handleChange}
                          className="w-full px-4 py-2.5 rounded-lg border border-[#E6E6E6] bg-white text-sm text-[#1A1A1A] placeholder-[#999999] focus:outline-none focus:ring-1 focus:ring-[#106B38]/20 focus:border-[#106B38] transition-all duration-200"
                          placeholder="Enter your email"
                          aria-required="true"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-[#1A1A1A] mb-1.5">Phone Number</label>
                        <input
                          id="phone" name="phone" type="tel" value={form.phone} onChange={handleChange}
                          className="w-full px-4 py-2.5 rounded-lg border border-[#E6E6E6] bg-white text-sm text-[#1A1A1A] placeholder-[#999999] focus:outline-none focus:ring-1 focus:ring-[#106B38]/20 focus:border-[#106B38] transition-all duration-200"
                          placeholder="Enter your phone number"
                        />
                      </div>
                      <div>
                        <label htmlFor="message" className="block text-sm font-medium text-[#1A1A1A] mb-1.5">Message *</label>
                        <textarea
                          id="message" name="message" rows={5} value={form.message} onChange={handleChange}
                          className="w-full px-4 py-2.5 rounded-lg border border-[#E6E6E6] bg-white text-sm text-[#1A1A1A] placeholder-[#999999] focus:outline-none focus:ring-1 focus:ring-[#106B38]/20 focus:border-[#106B38] transition-all duration-200 resize-none"
                          placeholder="Write your message here..."
                          aria-required="true"
                        />
                      </div>
                      {error && <p className="text-sm text-red-500" role="alert">{error}</p>}
                      <button
                        type="submit" disabled={loading}
                        className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#106B38] hover:bg-[#064E2D] text-white font-semibold rounded-lg transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {loading ? (
                          <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
                        ) : (
                          <><Send className="w-4 h-4" /> Send Message</>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-16"
          >
            <div className="bg-white rounded-3xl overflow-hidden border border-[#E6E6E6] shadow-lg">
              <div className="p-6 pb-4">
                <h3 className="font-heading font-bold text-[#1A1A1A]">Our Location</h3>
                <p className="text-sm text-[#666666] mt-1">{contactInfo.address}</p>
              </div>
              <div className="h-[350px] bg-[#F0F0F0] flex items-center justify-center">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3669.0!2d79.95!3d23.15!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDA5JzAwLjAiTiA3OcKwNTcnMDAuMCJF!5e0!3m2!1sen!2sin!4v1"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                  title="Jawahar R-ABI Location"
                  className="rounded-lg"
                />
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </>
  )
}
