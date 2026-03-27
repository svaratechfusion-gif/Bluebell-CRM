import { Link } from 'react-router-dom'
import { Zap, Instagram, Facebook, Youtube, MapPin, Phone, Mail } from 'lucide-react'
import { COMPANY } from '@/data/constants'

const footerLinks = {
  Company: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
  Products: [
    { label: 'Smart Switches', href: '/products/smart-touch-switches' },
    { label: 'Smart Lighting', href: '/products/smart-lighting' },
    { label: 'Curtain Automation', href: '/products/curtain-automation' },
    { label: 'Home Security', href: '/products/home-security' },
    { label: 'Voice Control', href: '/products/voice-control' },
    { label: 'All Products', href: '/products' },
  ],
  Services: [
    { label: 'Free Consultation', href: '/services/consultation' },
    { label: 'Installation', href: '/services/installation' },
    { label: 'AMC Plans', href: '/services/amc' },
    { label: 'Custom Packages', href: '/services/custom-packages' },
    { label: 'Get a Quote', href: '/get-quote' },
    { label: 'Download App', href: '/download-app' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container-main py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div>
            <Link to="/" className="flex items-center gap-2 font-bold text-xl mb-4">
              <div className="w-8 h-8 rounded-lg gradient-cta flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span>VJSmart</span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              India's most affordable premium home automation. Manufactured in Hyderabad by {COMPANY.founder}.
            </p>
            <div className="space-y-3 text-sm text-slate-400">
              <a href={COMPANY.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 hover:text-white transition-colors">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{COMPANY.address}</span>
              </a>
              <a href={`tel:${COMPANY.phone1.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <Phone className="w-4 h-4 shrink-0" />
                <span>{COMPANY.phone1}</span>
              </a>
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <Mail className="w-4 h-4 shrink-0" />
                <span>{COMPANY.email}</span>
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold text-white mb-4">{title}</h3>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social + App Row */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <a href={COMPANY.instagramMain} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="Facebook">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" aria-label="YouTube">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
          <a
            href={COMPANY.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-colors px-5 py-2.5 rounded-xl text-sm font-medium"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.302 2.302a1 1 0 010 1.38l-2.302 2.302L15.24 12l2.458-2.492zM5.864 2.658L16.8 9.99l-2.302 2.302-8.634-8.634z"/></svg>
            Get it on Google Play
          </a>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} {COMPANY.name}. A brand of {COMPANY.legalName}. All rights reserved.</p>
          <p>Designed & Developed by <span className="text-secondary">Svara</span></p>
        </div>
      </div>
    </footer>
  )
}
