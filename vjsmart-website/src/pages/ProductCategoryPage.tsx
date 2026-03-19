import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Star, ChevronDown, ChevronUp, ArrowRight, MessageCircle, Download,
  Wifi, Smartphone, Mic as MicIcon, Wrench as WrenchIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { SEOHead } from '@/components/layout/SEOHead'
import { PRODUCT_CATEGORIES, COMPANY } from '@/data/constants'

const switchVariants = [
  { name: '2-Gang Smart Switch', model: 'VJS-2G-W01', gangs: 2, protocol: 'WiFi', price: '₹2,499' },
  { name: '4-Gang Smart Switch', model: 'VJS-4G-W01', gangs: 4, protocol: 'WiFi', price: '₹3,499' },
  { name: '6-Gang Smart Switch', model: 'VJS-6G-W01', gangs: 6, protocol: 'WiFi + Zigbee', price: '₹4,999' },
  { name: '8-Gang Smart Switch', model: 'VJS-8G-W01', gangs: 8, protocol: 'Zigbee', price: '₹6,499' },
  { name: 'Smart Dimmer Switch', model: 'VJS-DIM-W01', gangs: 1, protocol: 'WiFi', price: '₹2,999' },
  { name: 'Smart Fan Regulator', model: 'VJS-FAN-W01', gangs: 1, protocol: 'WiFi', price: '₹2,799' },
  { name: 'Smart Curtain Switch', model: 'VJS-CRT-W01', gangs: 1, protocol: 'WiFi', price: '₹2,299' },
]

const features = [
  { icon: '✦', title: 'Elegant Glass Panel Design', desc: 'Premium tempered glass panels that complement any interior. Available in black, white, and gold finishes.' },
  { icon: Smartphone, title: 'One App, Total Control', desc: 'Control all your switches from the VJSMART app. Set schedules, scenes, and automation rules from anywhere.' },
  { icon: MicIcon, title: 'Voice Ready', desc: 'Works with Amazon Alexa, Google Home, and Apple Siri. Just say the word to control your switches.' },
  { icon: WrenchIcon, title: 'Easy Retrofit Installation', desc: 'Replaces your existing switches without any rewiring. Our technicians handle everything in minutes.' },
]

const faqs = [
  { q: 'Do I need to change my existing wiring for smart switches?', a: 'No! Our smart touch switches are retrofit-ready and work with your existing wiring. No rewiring is needed in most cases.' },
  { q: 'Can I control the switches when my internet is down?', a: 'Yes. The physical touch panel always works regardless of internet connectivity. You just won\'t have remote/app control without internet.' },
  { q: 'What is the warranty on smart switches?', a: 'All VJSmart switches come with a 1-year manufacturer warranty. Extended warranty available with our AMC plans.' },
  { q: 'Can I mix WiFi and Zigbee switches in the same home?', a: 'Absolutely! Both types are controlled from the same VJSMART app. Zigbee switches need our smart hub, while WiFi switches connect directly to your router.' },
  { q: 'How many devices can one gateway support?', a: 'Our Zigbee gateway supports up to 100 devices, which is more than enough for most homes. WiFi devices have no such limit beyond your router capacity.' },
  { q: 'Do you offer bulk pricing for builders?', a: 'Yes! We offer special bulk pricing for builders and developers. Contact us for partnership details and volume discounts.' },
]

export default function ProductCategoryPage() {
  const { slug } = useParams()
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const category = PRODUCT_CATEGORIES.find((c) => c.slug === slug) || PRODUCT_CATEGORIES[0]
  const seoKey = `products/${slug || 'smart-touch-switches'}`

  return (
    <>
      <SEOHead page={seoKey} />

      {/* Hero */}
      <section className="gradient-hero py-16 lg:py-20">
        <div className="container-main">
          <nav className="text-sm text-slate-400 mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/products" className="hover:text-white">Products</Link>
            <span className="mx-2">/</span>
            <span className="text-white">{category.name}</span>
          </nav>
          <div className="grid lg:grid-cols-[55%_45%] gap-10 items-center">
            <div>
              <h1 className="text-4xl lg:text-[44px] font-extrabold text-white">{category.name}</h1>
              <p className="mt-4 text-slate-400 text-lg">{category.shortDesc}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {category.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1.5 bg-white/10 text-white rounded-full text-sm">{tag}</span>
                ))}
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link to="/get-quote">
                  <Button variant="primary" size="lg">Get Quote for Your Home</Button>
                </Link>
                <Button variant="outline" size="lg">
                  <Download className="w-5 h-5" /> Download Catalog
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-accent/20 to-secondary/20 border border-white/10 flex items-center justify-center">
                <Wifi className="w-24 h-24 text-white/20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Variants Grid */}
      <section className="section-padding">
        <div className="container-main">
          <SectionHeading title="Product Variants" subtitle="Choose the perfect switch for every room" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {switchVariants.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Card hover className="p-5 h-full">
                  <div className="aspect-square rounded-xl bg-surface flex items-center justify-center mb-4">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-accent/20">{v.gangs}G</div>
                    </div>
                  </div>
                  <h3 className="font-semibold text-primary">{v.name}</h3>
                  <p className="text-xs font-mono text-text-secondary mt-1">{v.model}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <Badge color="blue">{v.protocol}</Badge>
                    <Badge color="teal">{v.gangs} Gang</Badge>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-lg font-bold text-primary">From {v.price}</span>
                  </div>
                  <Link to="/get-quote">
                    <Button variant="primary" size="sm" className="w-full mt-3">Add to Enquiry</Button>
                  </Link>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-surface">
        <div className="container-main">
          <SectionHeading title="Why Choose Our Switches" subtitle="Premium features at affordable prices" />
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((f, i) => (
              <div key={i} className="flex gap-5">
                <div className="w-14 h-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0 text-2xl">
                  {typeof f.icon === 'string' ? f.icon : <f.icon className="w-7 h-7" />}
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-primary">{f.title}</h3>
                  <p className="mt-2 text-text-secondary">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specs Table */}
      <section className="section-padding">
        <div className="container-main">
          <SectionHeading title="Specifications" subtitle="Detailed technical specifications" />
          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full text-sm">
              <thead className="bg-surface">
                <tr>
                  {['Model', 'Gangs', 'Protocol', 'Load Rating', 'Panel', 'Warranty'].map((h) => (
                    <th key={h} className="px-4 py-3 text-left font-semibold text-primary">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {switchVariants.map((v, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-surface/50'}>
                    <td className="px-4 py-3 font-mono text-xs">{v.model}</td>
                    <td className="px-4 py-3">{v.gangs}</td>
                    <td className="px-4 py-3">{v.protocol}</td>
                    <td className="px-4 py-3">16A per gang</td>
                    <td className="px-4 py-3">Tempered Glass</td>
                    <td className="px-4 py-3">1 Year</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-surface">
        <div className="container-main">
          <SectionHeading title="Frequently Asked Questions" />
          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left font-medium text-primary hover:bg-surface/50 transition-colors cursor-pointer"
                >
                  {faq.q}
                  {openFaq === i ? <ChevronUp className="w-5 h-5 text-accent shrink-0" /> : <ChevronDown className="w-5 h-5 text-text-secondary shrink-0" />}
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4 text-text-secondary text-sm leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="section-padding">
        <div className="container-main">
          <SectionHeading title="Customer Reviews" subtitle="What homeowners say about our switches" />
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-6 h-6 text-gold fill-gold" />
              ))}
            </div>
            <p className="mt-2 text-2xl font-bold text-primary">{COMPANY.googleRating}/5</p>
            <p className="text-sm text-text-secondary">Based on {COMPANY.googleReviews} Google Reviews</p>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="gradient-cta py-16">
        <div className="container-main text-center">
          <h2 className="text-3xl font-bold text-white">Need help choosing the right switches?</h2>
          <p className="mt-3 text-white/80">Our experts will design a free switch plan for your home</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/get-quote">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-accent">
                Book Free Consultation <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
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
