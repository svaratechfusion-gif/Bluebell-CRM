import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Building2, Hotel, HardHat, ArrowRight, Lightbulb, Shield, Mic, Zap, Key, Monitor, Palette } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SEOHead } from '@/components/layout/SEOHead'

const solutions = [
  {
    slug: 'residential',
    icon: Home,
    title: 'Residential',
    subtitle: 'Make Your Home Truly Intelligent',
    desc: 'Transform your apartment or villa into a connected smart home. Control lighting, curtains, security, and appliances from your phone or voice.',
    features: [
      { icon: Lightbulb, label: 'Lighting scenes for every mood' },
      { icon: Shield, label: 'Complete security ecosystem' },
      { icon: Mic, label: 'Voice control with Alexa & Google' },
      { icon: Zap, label: 'Energy savings up to 30%' },
    ],
    color: 'from-accent/10 to-secondary/10',
  },
  {
    slug: 'commercial',
    icon: Building2,
    title: 'Commercial',
    subtitle: 'Smart Offices. Productive Teams.',
    desc: 'Automate your office, clinic, or co-working space for better productivity, comfort, and energy management.',
    features: [
      { icon: Monitor, label: 'Conference room automation' },
      { icon: Key, label: 'Smart access control' },
      { icon: Zap, label: 'Centralized energy management' },
      { icon: Lightbulb, label: 'Occupancy-based lighting' },
    ],
    color: 'from-secondary/10 to-success/10',
  },
  {
    slug: 'hospitality',
    icon: Hotel,
    title: 'Hospitality',
    subtitle: 'Elevate Guest Experience',
    desc: 'Smart room automation for hotels, resorts, and serviced apartments. Create memorable guest experiences with automated comfort.',
    features: [
      { icon: Key, label: 'Smart keycard integration' },
      { icon: Palette, label: 'Mood lighting & scenes' },
      { icon: Monitor, label: 'Room status dashboard' },
      { icon: Zap, label: 'Energy optimization per room' },
    ],
    color: 'from-gold/10 to-accent/10',
  },
  {
    slug: 'builder',
    icon: HardHat,
    title: 'Builder & Developer',
    subtitle: 'Future-Proof Your Properties',
    desc: 'Partner with us to pre-wire and integrate smart automation into new constructions. Differentiate your properties in the market.',
    features: [
      { icon: Zap, label: 'Bulk pricing & volume discounts' },
      { icon: Monitor, label: 'Pre-wiring consultation' },
      { icon: Lightbulb, label: 'Marketing support & collateral' },
      { icon: Shield, label: 'Extended warranty programs' },
    ],
    color: 'from-success/10 to-secondary/10',
  },
]

export default function SolutionsPage() {
  return (
    <>
      <SEOHead page="solutions" />

      <section className="gradient-hero py-16 lg:py-20">
        <div className="container-main text-center">
          <nav className="text-sm text-slate-400 mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Solutions</span>
          </nav>
          <h1 className="text-4xl lg:text-[44px] font-extrabold text-white">Smart Automation for Every Space</h1>
          <p className="mt-4 text-lg text-secondary">Tailored solutions for homes, offices, hotels, and developers</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main space-y-12">
          {solutions.map((sol, i) => (
            <motion.div
              key={sol.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`grid lg:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className={`${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className={`aspect-video rounded-2xl bg-gradient-to-br ${sol.color} flex items-center justify-center`}>
                  <sol.icon className="w-20 h-20 text-accent/20" />
                </div>
              </div>
              <div className={`${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="inline-flex items-center gap-2 text-accent text-sm font-medium mb-3">
                  <sol.icon className="w-5 h-5" /> {sol.title}
                </div>
                <h2 className="text-3xl font-bold text-primary">{sol.subtitle}</h2>
                <p className="mt-4 text-text-secondary leading-relaxed">{sol.desc}</p>
                <div className="mt-6 grid sm:grid-cols-2 gap-3">
                  {sol.features.map((f, fi) => (
                    <div key={fi} className="flex items-center gap-2 text-sm text-text-secondary">
                      <f.icon className="w-4 h-4 text-accent shrink-0" />
                      {f.label}
                    </div>
                  ))}
                </div>
                <Link to="/get-quote" className="mt-6 inline-block">
                  <Button variant="primary" size="lg">
                    {sol.slug === 'builder' ? 'Partner With Us' : `Explore ${sol.title} Solutions`}
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="gradient-cta py-16">
        <div className="container-main text-center">
          <h2 className="text-3xl font-bold text-white">Have a Unique Space?</h2>
          <p className="mt-3 text-white/80">We design custom solutions for any environment</p>
          <Link to="/get-quote" className="mt-8 inline-block">
            <Button variant="outline" size="xl" className="border-white text-white hover:bg-white hover:text-accent">
              Get Custom Quote <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  )
}
