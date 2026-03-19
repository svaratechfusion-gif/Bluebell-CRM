import { Link } from 'react-router-dom'
import { Star, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { SEOHead } from '@/components/layout/SEOHead'
import { TESTIMONIALS, COMPANY } from '@/data/constants'

export default function TestimonialsPage() {
  return (
    <>
      <SEOHead page="home" title="Customer Testimonials | VJSmart Home Automation" description="Read what 1000+ homeowners say about VJSmart Home Automation. 4.8★ Google rating. Real reviews from real customers in Hyderabad." />

      <section className="gradient-hero py-16 lg:py-20">
        <div className="container-main text-center">
          <nav className="text-sm text-slate-400 mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Testimonials</span>
          </nav>
          <h1 className="text-4xl lg:text-[44px] font-extrabold text-white">Customer Reviews</h1>
          <p className="mt-4 text-lg text-secondary">Trusted by {COMPANY.happyHomes} homeowners across Hyderabad</p>
          <div className="mt-6 flex items-center justify-center gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-6 h-6 text-gold fill-gold" />
            ))}
            <span className="text-white font-bold text-lg ml-2">{COMPANY.googleRating}/5</span>
            <span className="text-slate-400 text-sm ml-1">({COMPANY.googleReviews} Google Reviews)</span>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main">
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
                  <p className="text-text-secondary leading-relaxed">"{t.text}"</p>
                  <div className="mt-5 flex items-center gap-3">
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

      <section className="gradient-cta py-16">
        <div className="container-main text-center">
          <h2 className="text-3xl font-bold text-white">Join Our Happy Customers</h2>
          <p className="mt-3 text-white/80">Get your free consultation today</p>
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
