import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  MessageSquare, Wrench, Shield, Puzzle, ArrowRight, Phone, MessageCircle,
  CheckCircle, Star,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { SEOHead } from '@/components/layout/SEOHead'
import { COMPANY } from '@/data/constants'

const services = [
  {
    icon: MessageSquare,
    title: 'Free Smart Home Consultation',
    desc: 'Our experts visit your home, understand your needs, and design a custom automation plan. No obligation, no cost.',
    cta: 'Book Consultation',
    href: '/services/consultation',
    color: 'text-accent bg-accent/10',
  },
  {
    icon: Wrench,
    title: 'Professional Installation',
    desc: 'Certified technicians install every device with precision. Clean wiring, proper testing, and user training included.',
    cta: 'Schedule Installation',
    href: '/services/installation',
    color: 'text-secondary bg-secondary/10',
  },
  {
    icon: Shield,
    title: 'Annual Maintenance (AMC)',
    desc: 'Keep your smart home running perfectly with annual maintenance contracts. Priority support, firmware updates, device health checks.',
    cta: 'View AMC Plans',
    href: '/services/amc',
    color: 'text-success bg-success/10',
  },
  {
    icon: Puzzle,
    title: 'Custom Automation Packages',
    desc: 'From 1BHK starter kits to full villa automation. We design packages that fit your space and budget.',
    cta: 'Get Custom Quote',
    href: '/services/custom-packages',
    color: 'text-gold bg-gold/10',
  },
]

const processSteps = [
  { num: 1, title: 'Reach Out', desc: 'Call, WhatsApp, or fill our form' },
  { num: 2, title: 'Free Site Visit', desc: 'Expert visits your home for assessment' },
  { num: 3, title: 'Custom Design', desc: 'Tailored automation plan for your space' },
  { num: 4, title: 'Professional Installation', desc: 'Clean, certified, tested setup' },
  { num: 5, title: 'Ongoing Support', desc: 'App training, AMC, and updates' },
]

const packages = [
  {
    name: 'Starter',
    config: '1BHK',
    price: '₹15,000',
    features: ['Smart switches (living + bedroom)', 'Basic lighting control', 'VJSMART app setup', '1-year warranty'],
    popular: false,
  },
  {
    name: 'Smart',
    config: '2-3BHK',
    price: '₹45,000',
    features: ['Smart switches (all rooms)', 'Smart lighting + scenes', 'Home security (camera + lock)', 'Voice control setup', 'Curtain automation (1 room)', '1-year warranty + AMC option'],
    popular: true,
  },
  {
    name: 'Premium',
    config: 'Villa',
    price: '₹1,50,000',
    features: ['Complete switch automation', 'Full RGB lighting ecosystem', 'Curtain automation (all rooms)', 'Complete security suite', 'Energy management', 'Sensor ecosystem', 'Voice control (multi-room)', 'Dedicated support + AMC'],
    popular: false,
  },
]

export default function ServicesPage() {
  return (
    <>
      <SEOHead page="services" />

      {/* Hero */}
      <section className="gradient-hero py-16 lg:py-20">
        <div className="container-main text-center">
          <nav className="text-sm text-slate-400 mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Services</span>
          </nav>
          <h1 className="text-4xl lg:text-[44px] font-extrabold text-white">End-to-End Smart Home Services</h1>
          <p className="mt-4 text-lg text-secondary">From consultation to installation to lifetime support</p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="section-padding">
        <div className="container-main">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-8 h-full">
                  <div className={`w-14 h-14 rounded-xl ${s.color} flex items-center justify-center mb-5`}>
                    <s.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-primary">{s.title}</h3>
                  <p className="mt-3 text-text-secondary leading-relaxed">{s.desc}</p>
                  <Link to={s.href} className="mt-6 inline-block">
                    <Button variant="primary" size="md">{s.cta} <ArrowRight className="w-4 h-4" /></Button>
                  </Link>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-surface">
        <div className="container-main">
          <SectionHeading title="How We Work" subtitle="Our streamlined process ensures a smooth experience" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {processSteps.map((step, i) => (
              <div key={i} className="text-center relative">
                {i < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-6 left-[60%] w-[80%] border-t-2 border-dashed border-accent/30" />
                )}
                <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center mx-auto font-bold relative z-10">
                  {step.num}
                </div>
                <h4 className="mt-3 font-semibold text-primary text-sm">{step.title}</h4>
                <p className="mt-1 text-xs text-text-secondary">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="section-padding">
        <div className="container-main">
          <SectionHeading title="Automation Packages" subtitle="Choose a package or get a custom quote" />
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {packages.map((pkg, i) => (
              <Card
                key={i}
                className={`p-8 relative ${pkg.popular ? 'border-accent border-2 shadow-lg' : ''}`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-white text-xs font-bold px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold text-primary">{pkg.name}</h3>
                <p className="text-sm text-text-secondary mt-1">{pkg.config}</p>
                <div className="mt-4">
                  <span className="text-3xl font-extrabold text-primary">Starting {pkg.price}</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {pkg.features.map((f, fi) => (
                    <li key={fi} className="flex items-start gap-2 text-sm text-text-secondary">
                      <CheckCircle className="w-4 h-4 text-success mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/get-quote" className="mt-8 block">
                  <Button
                    variant={pkg.popular ? 'primary' : 'secondary'}
                    size="lg"
                    className="w-full"
                  >
                    Get Detailed Quote
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="section-padding bg-surface">
        <div className="container-main text-center">
          <SectionHeading title="Service Areas" subtitle="We come to you — anywhere in Telangana" />
          <div className="max-w-2xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {['KPHB', 'Kukatpally', 'Gachibowli', 'Banjara Hills', 'Jubilee Hills', 'Kondapur', 'Madhapur', 'Miyapur', 'Manikonda', 'Narsingi', 'Secunderabad', 'All Hyderabad'].map((area) => (
                <div key={area} className="px-4 py-3 bg-white rounded-lg border border-slate-200 text-sm font-medium text-text-primary">
                  {area}
                </div>
              ))}
            </div>
            <p className="mt-6 text-text-secondary">
              Expanding to: Warangal, Karimnagar, Nizamabad & more cities in Telangana
            </p>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="section-padding">
        <div className="container-main">
          <Card className="p-8 lg:p-12 text-center max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 text-gold fill-gold" />
              ))}
            </div>
            <blockquote className="text-lg text-text-secondary italic leading-relaxed">
              "The entire experience from consultation to installation was seamless. The team was professional, courteous, and completed everything within the promised timeline. Our smart home works perfectly!"
            </blockquote>
            <p className="mt-4 font-semibold text-primary">Priya Sharma</p>
            <p className="text-sm text-text-secondary">3BHK, Jubilee Hills</p>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-cta py-16">
        <div className="container-main text-center">
          <h2 className="text-3xl font-bold text-white">Every great smart home starts with a conversation</h2>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`tel:${COMPANY.phone1.replace(/\s/g, '')}`}>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-accent">
                <Phone className="w-5 h-5" /> Call Us Now
              </Button>
            </a>
            <a href={COMPANY.whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="whatsapp" size="lg">
                <MessageCircle className="w-5 h-5" /> WhatsApp Us
              </Button>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
