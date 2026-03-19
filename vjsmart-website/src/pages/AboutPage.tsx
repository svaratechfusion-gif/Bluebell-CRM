import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Factory, Award, Users, Star, ArrowRight, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SEOHead } from '@/components/layout/SEOHead'
import { COMPANY } from '@/data/constants'

const stats = [
  { value: COMPANY.happyHomes, label: 'Smart Homes' },
  { value: COMPANY.instagramFollowers, label: 'Instagram Community' },
  { value: `${COMPANY.googleRating}★`, label: 'Google Rating' },
  { value: COMPANY.totalProducts, label: 'Products' },
]

const timeline = [
  { year: '2019', title: 'Founded', desc: 'Dr. Jagadeesh establishes VJSmart Home Automation in Hyderabad' },
  { year: '2020', title: 'First Product Launch', desc: 'Launch of WiFi smart touch switches — designed and manufactured in-house' },
  { year: '2021', title: 'App Launch', desc: 'VJSMART Automation app released on Google Play with Zigbee & WiFi control' },
  { year: '2022', title: '500th Installation', desc: 'Milestone of 500 smart homes across Hyderabad and Secunderabad' },
  { year: '2023', title: 'Product Expansion', desc: 'Launch of curtain motors, sensors, and energy management products' },
  { year: '2024', title: '1000+ Smart Homes', desc: 'Crossed 1000 installations with 74K+ Instagram community' },
  { year: '2025', title: 'Manufacturing Scale-up', desc: 'Expanded manufacturing capacity and R&D lab in Hyderabad' },
]

const mfgReasons = [
  'Complete quality control from component to finished product',
  'Lowest prices by eliminating middlemen and resellers',
  'Rapid customization for unique project requirements',
  'Faster delivery and replacement turnaround',
  'In-house R&D for continuous product improvement',
]

const partners = ['Amazon Alexa', 'Google Home', 'Apple Siri', 'Zigbee Alliance', 'WiFi Alliance']

export default function AboutPage() {
  return (
    <>
      <SEOHead page="about" />

      {/* Hero */}
      <section className="gradient-hero relative">
        <div className="container-main py-20 lg:py-28 text-center">
          <nav className="text-sm text-slate-400 mb-6">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">About Us</span>
          </nav>
          <h1 className="text-4xl lg:text-5xl font-extrabold text-white">
            Built by an Engineer.{' '}
            <span className="text-secondary">Trusted by Thousands.</span>
          </h1>
          <p className="mt-6 text-lg text-slate-400 max-w-2xl mx-auto">
            From a Ph.D research lab to Hyderabad's most affordable smart home brand
          </p>
        </div>
      </section>

      {/* Founder Story */}
      <section className="section-padding">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-accent/10 to-secondary/10 flex items-center justify-center">
              <div className="text-center text-text-secondary">
                <Users className="w-20 h-20 mx-auto mb-4 opacity-30" />
                <p className="text-sm">Dr. Jagadeesh, Ph.D</p>
                <p className="text-xs">Founder & Chief Engineer</p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-primary">{COMPANY.founder}</h2>
              <p className="text-accent font-medium mt-1">Founder & Chief Engineer</p>
              <div className="mt-6 space-y-4 text-text-secondary leading-relaxed">
                <p>
                  With a Ph.D in engineering and a passion for making technology accessible, Dr. Jagadeesh founded VJSmart Home Automation with a clear mission: to bring premium smart home technology to every Indian household at affordable prices.
                </p>
                <p>
                  Unlike most automation companies that simply resell imported products, Dr. Jagadeesh made the bold decision to manufacture in-house. This allowed VJSmart to control quality, reduce costs, and innovate faster than any competitor.
                </p>
                <p>
                  Today, VJSmart manufactures smart touch switches, curtain motors, retrofit modules, and IoT devices in Hyderabad — serving over 1000 homes with a product ecosystem controlled through the VJSMART app.
                </p>
                <p>
                  The company's portfolio extends across multiple ventures: Vincense Software Solutions, Reasys Software Solutions, V-iSmart, VJ Smart Living, and Vertulonix — all focused on the intersection of software and smart hardware.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {['VJSmart', 'Vincense Software', 'Reasys Software', 'Vertulonix', 'V-iSmart'].map((brand) => (
                  <span key={brand} className="px-3 py-1.5 bg-surface rounded-lg text-sm font-medium text-primary">
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission + Vision */}
      <section className="section-padding bg-surface">
        <div className="container-main">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-8 bg-white rounded-2xl border-l-4 border-accent shadow-sm">
              <Award className="w-10 h-10 text-accent mb-4" />
              <h3 className="text-xl font-bold text-primary">Our Mission</h3>
              <p className="mt-3 text-text-secondary leading-relaxed">
                To make premium smart home technology accessible to every Indian household through in-house manufacturing, innovative engineering, and end-to-end service excellence.
              </p>
            </div>
            <div className="p-8 bg-white rounded-2xl border-l-4 border-secondary shadow-sm">
              <Star className="w-10 h-10 text-secondary mb-4" />
              <h3 className="text-xl font-bold text-primary">Our Vision</h3>
              <p className="mt-3 text-text-secondary leading-relaxed">
                To become India's leading manufacturer of affordable IoT devices and home automation solutions, empowering millions of homes with smart technology.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="gradient-hero py-16">
        <div className="container-main">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl lg:text-5xl font-extrabold text-gold">{stat.value}</div>
                <div className="mt-2 text-slate-300 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Manufacturing */}
      <section className="section-padding">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading title="Made in Hyderabad" subtitle="Why we manufacture our own products" centered={false} />
              <ul className="space-y-4">
                {mfgReasons.map((reason, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-success mt-0.5 shrink-0" />
                    <span className="text-text-secondary">{reason}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-xl font-medium text-sm">
                <Factory className="w-5 h-5" /> In-house R&D Lab
              </div>
            </div>
            <div className="aspect-video rounded-2xl bg-gradient-to-br from-primary/5 to-secondary/10 flex items-center justify-center">
              <div className="text-center text-text-secondary">
                <Factory className="w-16 h-16 mx-auto mb-3 opacity-30" />
                <p className="text-sm">Manufacturing Facility</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-surface">
        <div className="container-main">
          <SectionHeading title="Our Journey" subtitle="Key milestones in VJSmart's growth story" />
          <div className="max-w-2xl mx-auto">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-6 pb-8 last:pb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center font-bold text-xs shrink-0">
                    {item.year}
                  </div>
                  {i < timeline.length - 1 && <div className="w-0.5 flex-1 bg-accent/20 mt-2" />}
                </div>
                <div className="pt-2 pb-2">
                  <h3 className="font-semibold text-primary">{item.title}</h3>
                  <p className="mt-1 text-sm text-text-secondary">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnerships */}
      <section className="section-padding">
        <div className="container-main text-center">
          <SectionHeading title="Compatible With" subtitle="Works seamlessly with leading smart home ecosystems" />
          <div className="flex flex-wrap justify-center gap-6">
            {partners.map((p) => (
              <div key={p} className="px-8 py-4 bg-surface rounded-xl border border-slate-200 font-medium text-text-secondary">
                {p}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-cta py-16">
        <div className="container-main text-center">
          <h2 className="text-3xl font-bold text-white">Ready to Experience the VJSmart Difference?</h2>
          <p className="mt-4 text-white/80 max-w-lg mx-auto">
            Book a free consultation and see why 1000+ homeowners chose us
          </p>
          <Link to="/get-quote" className="mt-8 inline-block">
            <Button variant="outline" size="xl" className="border-white text-white hover:bg-white hover:text-accent">
              Book Free Consultation <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  )
}
