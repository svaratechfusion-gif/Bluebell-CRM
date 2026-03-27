import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ToggleRight, Lightbulb, Blinds, Shield, Mic, Zap, Radio, Cpu,
  ArrowRight, HelpCircle, MessageCircle, Wifi, Router,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { SEOHead } from '@/components/layout/SEOHead'
import { PRODUCT_CATEGORIES } from '@/data/constants'

const iconMap: Record<string, React.ElementType> = {
  ToggleRight, Lightbulb, Blinds, Shield, Mic, Zap, Radio, Cpu,
}

const filters = ['All', 'Switches', 'Lighting', 'Curtains', 'Security', 'Voice Control', 'Energy', 'Sensors', 'Hubs']

const techTabs = [
  {
    id: 'wifi',
    label: 'WiFi',
    icon: Wifi,
    desc: 'WiFi devices connect directly to your home router. No hub needed. Easy setup, remote access from anywhere.',
    pros: ['No hub required', 'Easy setup', 'Remote access', 'Wide compatibility'],
  },
  {
    id: 'zigbee',
    label: 'Zigbee',
    icon: Router,
    desc: 'Zigbee devices use mesh networking through our smart hub. Better range, lower power, more reliable for large setups.',
    pros: ['Mesh networking', 'Low power consumption', 'Better range', 'More reliable'],
  },
]

export default function ProductsHubPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeTech, setActiveTech] = useState('wifi')

  const filteredProducts = activeFilter === 'All'
    ? PRODUCT_CATEGORIES
    : PRODUCT_CATEGORIES.filter((p) =>
        p.name.toLowerCase().includes(activeFilter.toLowerCase()) ||
        p.slug.includes(activeFilter.toLowerCase())
      )

  return (
    <>
      <SEOHead page="products" />

      {/* Hero */}
      <section className="gradient-hero py-16 lg:py-20">
        <div className="container-main">
          <nav className="text-sm text-slate-400 mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Products</span>
          </nav>
          <h1 className="text-4xl lg:text-[44px] font-extrabold text-white">Smart Home Products</h1>
          <p className="mt-4 text-lg text-secondary">Manufactured in Hyderabad. Designed for Indian Homes.</p>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="sticky top-16 lg:top-18 z-30 bg-white border-b border-slate-200 shadow-sm">
        <div className="container-main py-3">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  activeFilter === f
                    ? 'bg-accent text-white'
                    : 'bg-surface text-text-secondary hover:bg-slate-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <section className="section-padding">
        <div className="container-main">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((cat, i) => {
              const Icon = iconMap[cat.icon] || Zap
              return (
                <motion.div
                  key={cat.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link to={`/products/${cat.slug}`}>
                    <Card hover className="overflow-hidden h-full group">
                      <div className="aspect-video bg-gradient-to-br from-primary/5 to-secondary/10 flex items-center justify-center relative">
                        <Icon className="w-16 h-16 text-secondary/30" />
                        <div className="absolute bottom-0 left-0 right-0 glassmorphism px-4 py-3 flex items-center justify-between">
                          <span className="text-white font-semibold text-sm">{cat.name}</span>
                          <span className="text-white/70 text-xs">{cat.productCount} Products</span>
                        </div>
                      </div>
                      <div className="p-5">
                        <p className="text-sm text-text-secondary">{cat.shortDesc}</p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {cat.tags.map((tag) => (
                            <Badge key={tag} color="teal">{tag}</Badge>
                          ))}
                        </div>
                        <div className="mt-4 flex items-center justify-between">
                          <span className="text-sm font-medium text-text-secondary">From {cat.startingPrice}</span>
                          <span className="text-accent text-sm font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            Explore <ArrowRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Technology Explainer */}
      <section className="section-padding bg-surface">
        <div className="container-main">
          <SectionHeading title="Understanding Smart Home Protocols" subtitle="Choose the right technology for your needs" />
          <div className="max-w-3xl mx-auto">
            <div className="flex gap-2 mb-8 justify-center">
              {techTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTech(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-colors cursor-pointer ${
                    activeTech === tab.id
                      ? 'bg-accent text-white'
                      : 'bg-white text-text-secondary hover:bg-slate-100'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  {tab.label}
                </button>
              ))}
            </div>
            {techTabs.filter((t) => t.id === activeTech).map((tab) => (
              <Card key={tab.id} className="p-8">
                <p className="text-text-secondary mb-4">{tab.desc}</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {tab.pros.map((pro) => (
                    <div key={pro} className="flex items-center gap-2 text-sm">
                      <div className="w-2 h-2 rounded-full bg-success" />
                      <span>{pro}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quiz CTA */}
      <section className="section-padding">
        <div className="container-main">
          <Card className="p-8 lg:p-12 text-center bg-gradient-to-r from-accent/5 to-secondary/5 border-accent/20">
            <HelpCircle className="w-12 h-12 text-accent mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-primary">Not sure which product suits your home?</h2>
            <p className="mt-3 text-text-secondary max-w-lg mx-auto">
              Take our smart home quiz or talk to an expert who'll recommend the perfect setup for your needs.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/get-quote">
                <Button variant="primary" size="lg">Take Smart Home Quiz</Button>
              </Link>
              <a href="https://wa.me/917075646447" target="_blank" rel="noopener noreferrer">
                <Button variant="whatsapp" size="lg">
                  <MessageCircle className="w-5 h-5" /> Talk to an Expert
                </Button>
              </a>
            </div>
          </Card>
        </div>
      </section>

      {/* Custom Package CTA */}
      <section className="gradient-cta py-16">
        <div className="container-main text-center">
          <h2 className="text-3xl font-bold text-white">Need a Custom Package?</h2>
          <p className="mt-3 text-white/80">From 1BHK starter kits to villa-scale automation</p>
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
