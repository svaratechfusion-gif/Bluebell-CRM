import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  MapPin, Phone, Mail, Clock, MessageCircle, Instagram, Facebook, Youtube,
  Send, CheckCircle,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SEOHead } from '@/components/layout/SEOHead'
import { COMPANY } from '@/data/constants'

const hyderabadAreas = [
  'KPHB', 'Kukatpally', 'Gachibowli', 'Banjara Hills', 'Jubilee Hills',
  'Kondapur', 'Madhapur', 'Miyapur', 'Manikonda', 'Narsingi',
  'Secunderabad', 'Begumpet', 'Ameerpet', 'LB Nagar', 'Dilsukhnagar', 'Other',
]

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <SEOHead page="contact" />

      <section className="gradient-hero py-16 lg:py-20">
        <div className="container-main text-center">
          <nav className="text-sm text-slate-400 mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Contact</span>
          </nav>
          <h1 className="text-4xl lg:text-[44px] font-extrabold text-white">Get in Touch</h1>
          <p className="mt-4 text-lg text-secondary">We'd love to hear from you</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main">
          <div className="grid lg:grid-cols-[60%_40%] gap-12">
            {/* Form */}
            <div>
              <h2 className="text-2xl font-bold text-primary mb-6">Let's Talk Smart Homes</h2>
              {submitted ? (
                <div className="text-center py-16">
                  <CheckCircle className="w-16 h-16 text-success mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-primary">Message Sent!</h3>
                  <p className="mt-2 text-text-secondary">We'll get back to you within 2 hours during business hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-primary mb-1.5">Full Name</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-colors"
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-primary mb-1.5">Phone Number</label>
                      <div className="flex">
                        <span className="px-3 py-3 bg-surface border border-r-0 border-slate-300 rounded-l-lg text-sm text-text-secondary">+91</span>
                        <input
                          type="tel"
                          required
                          className="w-full px-4 py-3 rounded-r-lg border border-slate-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-colors"
                          placeholder="Phone number"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-primary mb-1.5">Email</label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-primary mb-1.5">City / Area</label>
                      <select className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-colors bg-white">
                        <option value="">Select area</option>
                        {hyderabadAreas.map((a) => <option key={a} value={a}>{a}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-primary mb-1.5">Subject</label>
                      <select className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-colors bg-white">
                        <option value="">Select subject</option>
                        <option>General Enquiry</option>
                        <option>Products</option>
                        <option>Installation</option>
                        <option>Support</option>
                        <option>Partnership</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-primary mb-1.5">Message</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-colors resize-none"
                      placeholder="Tell us about your smart home needs..."
                    />
                  </div>
                  <Button type="submit" variant="primary" size="lg">
                    <Send className="w-5 h-5" /> Send Message
                  </Button>
                  <p className="text-sm text-text-secondary">
                    Prefer to talk? Call us at <a href={`tel:${COMPANY.phone1.replace(/\s/g, '')}`} className="text-accent font-medium">{COMPANY.phone1}</a>
                  </p>
                </form>
              )}
            </div>

            {/* Info */}
            <div>
              <div className="bg-surface rounded-2xl p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-accent mt-1 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-primary">Address</h4>
                    <p className="mt-1 text-sm text-text-secondary">{COMPANY.address}</p>
                    <p className="mt-0.5 text-xs text-text-secondary">Plus Code: {COMPANY.plusCode}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-accent mt-1 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-primary">Phone</h4>
                    <a href={`tel:${COMPANY.phone1.replace(/\s/g, '')}`} className="block mt-1 text-sm text-text-secondary hover:text-accent">{COMPANY.phone1}</a>
                    <a href={`tel:${COMPANY.phone2.replace(/\s/g, '')}`} className="block text-sm text-text-secondary hover:text-accent">{COMPANY.phone2}</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-accent mt-1 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-primary">Email</h4>
                    <a href={`mailto:${COMPANY.email}`} className="mt-1 text-sm text-text-secondary hover:text-accent">{COMPANY.email}</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-accent mt-1 shrink-0" />
                  <div>
                    <h4 className="font-semibold text-primary">Hours</h4>
                    <p className="mt-1 text-sm text-text-secondary flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-success" /> Open 24 Hours
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <h4 className="font-semibold text-primary mb-3">Quick Connect</h4>
                  <div className="flex gap-3">
                    <a href={COMPANY.whatsappUrl} target="_blank" rel="noopener noreferrer">
                      <Button variant="whatsapp" size="md">
                        <MessageCircle className="w-4 h-4" /> WhatsApp
                      </Button>
                    </a>
                    <a href={`tel:${COMPANY.phone1.replace(/\s/g, '')}`}>
                      <Button variant="primary" size="md">
                        <Phone className="w-4 h-4" /> Call
                      </Button>
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <h4 className="font-semibold text-primary mb-3">Follow Us</h4>
                  <div className="flex gap-3">
                    <a href={COMPANY.instagramMain} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-text-secondary hover:text-accent transition-colors">
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-text-secondary hover:text-accent transition-colors">
                      <Facebook className="w-5 h-5" />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-text-secondary hover:text-accent transition-colors">
                      <Youtube className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="mt-6 rounded-2xl overflow-hidden border border-slate-200 aspect-video bg-surface flex items-center justify-center">
                <div className="text-center text-text-secondary">
                  <MapPin className="w-10 h-10 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">Google Maps Embed</p>
                  <a
                    href={COMPANY.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent text-sm font-medium mt-1 inline-block"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
