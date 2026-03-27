import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ToggleRight, Lightbulb, Blinds, Shield, Mic, Zap, Radio, Cpu,
  Factory, GraduationCap, Smartphone, Wrench, ArrowRight, Star, ChevronRight,
  Clock, User,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { SEOHead } from '@/components/layout/SEOHead'
import { COMPANY, PRODUCT_CATEGORIES, TESTIMONIALS, BLOG_POSTS } from '@/data/constants'

const iconMap: Record<string, React.ElementType> = {
  ToggleRight, Lightbulb, Blinds, Shield, Mic, Zap, Radio, Cpu,
}

const trustBadges = [
  { icon: Factory, label: 'Made in India' },
  { icon: () => <span className="text-lg font-bold">{COMPANY.instagramFollowers}</span>, label: 'Instagram Community' },
  { icon: () => <span className="text-lg font-bold">{COMPANY.googleRating}★</span>, label: 'Google Rating' },
  { icon: () => <span className="text-lg font-bold">{COMPANY.happyHomes}</span>, label: 'Smart Homes' },
]

const whyVjsmart = [
  { icon: Factory, title: 'Manufacturer Direct', desc: 'We manufacture our own products in Hyderabad, cutting out middlemen to offer you the lowest prices guaranteed.' },
  { icon: GraduationCap, title: 'Ph.D-Led Engineering', desc: 'Founded by Dr. Jagadeesh (Ph.D), every product is engineered with academic precision and innovation.' },
  { icon: Smartphone, title: 'Complete Ecosystem', desc: 'One app to control everything — switches, lights, curtains, security, and sensors across your entire home.' },
  { icon: Wrench, title: 'Professional Installation', desc: 'Our certified technicians handle everything from consultation to installation with clean, tested setups.' },
]

const steps = [
  { num: 1, title: 'Book Free Consultation', desc: 'Call, WhatsApp, or fill our form for a free expert consultation.' },
  { num: 2, title: 'Custom Design', desc: 'Our expert designs a tailored automation plan for your space and budget.' },
  { num: 3, title: 'Professional Installation', desc: 'Certified technicians install every device with precision and care.' },
  { num: 4, title: 'Enjoy Smart Living', desc: 'Control your entire home with voice, app, or automated schedules.' },
]

export default function HomePage() {
  return (
    <>
      <SEOHead page="home" />

      {/* Hero Section */}
      <section className="gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <svg className="w-full h-full" viewBox="0 0 800 600">
            <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 10 50 h 30 v -30 h 20 v 60 h 20 v -30 h 20" stroke="white" strokeWidth="0.5" fill="none" />
              <circle cx="40" cy="50" r="3" fill="white" />
              <circle cx="60" cy="20" r="3" fill="white" />
              <circle cx="80" cy="80" r="3" fill="white" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#circuit)" />
          </svg>
        </div>

        <div className="container-main relative z-10 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl lg:text-[56px] font-extrabold text-white leading-tight">
                Transform Your Home Into a{' '}
                <span className="text-secondary">Smart Living Space</span>
              </h1>
              <p className="mt-6 text-lg text-slate-400 max-w-lg">
                India's Most Affordable Premium Home Automation | Manufactured in Hyderabad
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Link to="/get-quote">
                  <Button variant="primary" size="lg">
                    Get Free Consultation
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/products">
                  <Button variant="outline" size="lg">Explore Products</Button>
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-accent/20 to-secondary/20 border border-white/10">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white/60">
                    <Smartphone className="w-24 h-24 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Smart Home Control at Your Fingertips</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Trust Strip */}
        <div className="bg-white/5 backdrop-blur-sm border-t border-white/10">
          <div className="container-main py-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {trustBadges.map((badge, i) => (
                <div key={i} className="flex items-center justify-center gap-3 text-white">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    {typeof badge.icon === 'function' && badge.icon.toString().includes('span')
                      ? <badge.icon />
                      : <badge.icon className="w-5 h-5" />
                    }
                  </div>
                  <span className="text-sm font-medium">{badge.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="section-padding">
        <div className="container-main">
          <SectionHeading
            title="Smart Solutions for Every Space"
            subtitle="From touch switches to complete home automation — manufactured in Hyderabad for Indian homes"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCT_CATEGORIES.map((cat) => {
              const Icon = iconMap[cat.icon] || Zap
              return (
                <Link key={cat.slug} to={`/products/${cat.slug}`}>
                  <Card hover className="p-6 h-full group">
                    <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center mb-4 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-primary">{cat.name}</h3>
                    <p className="mt-2 text-sm text-text-secondary">{cat.shortDesc}</p>
                    <div className="mt-4 flex items-center text-accent text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Explore <ChevronRight className="w-4 h-4" />
                    </div>
                  </Card>
                </Link>
              )
            })}
          </div>
          <div className="mt-10 text-center">
            <Link to="/products">
              <Button variant="secondary" size="lg">View All Products</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why VJSmart */}
      <section className="section-padding bg-surface">
        <div className="container-main">
          <SectionHeading title="Why VJSmart?" subtitle="India's most trusted affordable smart home brand" />
          <div className="grid md:grid-cols-2 gap-8">
            {whyVjsmart.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-5"
              >
                <div className="w-14 h-14 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
                  <item.icon className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-primary">{item.title}</h3>
                  <p className="mt-2 text-text-secondary">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding">
        <div className="container-main">
          <SectionHeading title="How It Works" subtitle="Four simple steps to your smart home" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="text-center relative">
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] border-t-2 border-dashed border-slate-300" />
                )}
                <div className="w-16 h-16 rounded-full gradient-cta text-white flex items-center justify-center mx-auto text-xl font-bold relative z-10">
                  {step.num}
                </div>
                <h3 className="mt-4 font-semibold text-primary">{step.title}</h3>
                <p className="mt-2 text-sm text-text-secondary">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-surface">
        <div className="container-main">
          <SectionHeading title="What Our Customers Say" subtitle="Trusted by 1000+ homeowners across Hyderabad" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-6 h-full">
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, si) => (
                      <Star key={si} className={`w-4 h-4 ${si < t.rating ? 'text-gold fill-gold' : 'text-slate-300'}`} />
                    ))}
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed">"{t.text}"</p>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-accent/10 text-accent flex items-center justify-center font-semibold text-sm">
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-medium text-sm text-primary">{t.name}</p>
                      <p className="text-xs text-text-secondary">{t.location}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="section-padding">
        <div className="container-main">
          <SectionHeading title="Smart Home Knowledge Hub" subtitle="Expert guides, tips, and industry insights" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post, i) => (
              <Link key={i} to={`/blog/${post.slug}`}>
                <Card hover className="overflow-hidden h-full">
                  <div className="aspect-video bg-gradient-to-br from-accent/10 to-secondary/10 flex items-center justify-center">
                    <span className="text-accent/30 text-sm">Featured Image</span>
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-medium text-accent bg-accent/10 px-2.5 py-1 rounded-full">
                      {post.category}
                    </span>
                    <h3 className="mt-3 font-semibold text-primary line-clamp-2">{post.title}</h3>
                    <p className="mt-2 text-sm text-text-secondary line-clamp-2">{post.excerpt}</p>
                    <div className="mt-4 flex items-center gap-4 text-xs text-text-secondary">
                      <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" />{post.author}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{post.readTime}</span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/blog">
              <Button variant="secondary" size="lg">View All Articles</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="gradient-cta">
        <div className="container-main py-16 lg:py-24 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white">Ready to Make Your Home Smart?</h2>
          <p className="mt-4 text-lg text-white/80 max-w-xl mx-auto">
            Get a free consultation and custom quote. Our experts will design the perfect automation plan for your home.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/get-quote">
              <Button variant="outline" size="xl" className="border-white text-white hover:bg-white hover:text-accent">
                Book Free Consultation
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
