import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Home, Building, Building2, HelpCircle, CheckCircle,
  ArrowRight, ArrowLeft, MessageCircle, PartyPopper,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SEOHead } from '@/components/layout/SEOHead'
import { COMPANY, PRODUCT_CATEGORIES } from '@/data/constants'
import { cn } from '@/lib/utils'

const propertyTypes = [
  { label: 'Apartment', icon: Building },
  { label: 'Villa', icon: Home },
  { label: 'Office', icon: Building2 },
  { label: 'Other', icon: HelpCircle },
]

const configurations = ['1BHK', '2BHK', '3BHK', '4BHK', 'Villa', 'Custom']
const budgetRanges = ['Under ₹25K', '₹25K - 50K', '₹50K - 1L', '₹1L - 2L', '₹2L+']

export default function GetQuotePage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    propertyType: '',
    config: '',
    isNewConstruction: false,
    interests: [] as string[],
    budget: '',
    name: '',
    phone: '',
    email: '',
    area: '',
    contactMethod: 'WhatsApp',
  })
  const [submitted, setSubmitted] = useState(false)

  const updateField = <K extends keyof typeof formData>(key: K, value: typeof formData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  const toggleInterest = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }))
  }

  const handleSubmit = () => setSubmitted(true)

  if (submitted) {
    return (
      <>
        <SEOHead page="get-quote" />
        <section className="gradient-hero py-16"><div className="container-main" /></section>
        <section className="section-padding">
          <div className="container-main max-w-lg mx-auto text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="mb-6">
              <PartyPopper className="w-20 h-20 text-gold mx-auto" />
            </motion.div>
            <h2 className="text-3xl font-bold text-primary">Thank You!</h2>
            <p className="mt-4 text-text-secondary text-lg">
              Our team will contact you within 2 hours during business hours.
            </p>
            <div className="mt-8 space-y-4">
              <a href={COMPANY.whatsappUrl} target="_blank" rel="noopener noreferrer" className="block">
                <Button variant="whatsapp" size="lg" className="w-full">
                  <MessageCircle className="w-5 h-5" /> Need Immediate Help? WhatsApp Us
                </Button>
              </a>
              <Link to="/" className="block">
                <Button variant="secondary" size="lg" className="w-full">Back to Home</Button>
              </Link>
            </div>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <SEOHead page="get-quote" />

      <section className="gradient-hero py-16 lg:py-20">
        <div className="container-main text-center">
          <nav className="text-sm text-slate-400 mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Get Quote</span>
          </nav>
          <h1 className="text-4xl lg:text-[44px] font-extrabold text-white">Get a Free Quote</h1>
          <p className="mt-4 text-lg text-secondary">Custom automation plan in 4 simple steps</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main max-w-2xl mx-auto">
          {/* Progress */}
          <div className="flex items-center justify-between mb-10">
            {['Your Space', 'Your Interests', 'Your Details', 'Review'].map((label, i) => (
              <div key={i} className="flex items-center">
                <div className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold',
                  step > i + 1 ? 'bg-success text-white' : step === i + 1 ? 'bg-accent text-white' : 'bg-surface text-text-secondary'
                )}>
                  {step > i + 1 ? <CheckCircle className="w-5 h-5" /> : i + 1}
                </div>
                <span className="hidden sm:block ml-2 text-sm font-medium text-text-secondary">{label}</span>
                {i < 3 && <div className={cn('w-8 sm:w-16 h-0.5 mx-2', step > i + 1 ? 'bg-success' : 'bg-slate-200')} />}
              </div>
            ))}
          </div>

          {/* Step 1 */}
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-2xl font-bold text-primary mb-6">Tell us about your space</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-primary mb-3">Property Type</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {propertyTypes.map((pt) => (
                      <button
                        key={pt.label}
                        onClick={() => updateField('propertyType', pt.label)}
                        className={cn(
                          'p-4 rounded-xl border-2 text-center transition-all cursor-pointer',
                          formData.propertyType === pt.label
                            ? 'border-accent bg-accent/5'
                            : 'border-slate-200 hover:border-slate-300'
                        )}
                      >
                        <pt.icon className="w-8 h-8 mx-auto mb-2 text-accent" />
                        <span className="text-sm font-medium">{pt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-3">Configuration</label>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                    {configurations.map((c) => (
                      <button
                        key={c}
                        onClick={() => updateField('config', c)}
                        className={cn(
                          'py-3 rounded-xl border-2 text-sm font-medium transition-all cursor-pointer',
                          formData.config === c
                            ? 'border-accent bg-accent text-white'
                            : 'border-slate-200 hover:border-slate-300'
                        )}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-3">Construction Type</label>
                  <div className="flex gap-4">
                    {[false, true].map((val) => (
                      <button
                        key={String(val)}
                        onClick={() => updateField('isNewConstruction', val)}
                        className={cn(
                          'flex-1 py-3 rounded-xl border-2 text-sm font-medium transition-all cursor-pointer',
                          formData.isNewConstruction === val
                            ? 'border-accent bg-accent/5'
                            : 'border-slate-200 hover:border-slate-300'
                        )}
                      >
                        {val ? 'New Construction' : 'Existing Home'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-8 flex justify-end">
                <Button onClick={() => setStep(2)} variant="primary" size="lg">
                  Next <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </motion.div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-2xl font-bold text-primary mb-6">What are you interested in?</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                {[...PRODUCT_CATEGORIES.map((c) => c.name), 'Complete Package'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => toggleInterest(cat)}
                    className={cn(
                      'p-4 rounded-xl border-2 text-center text-sm font-medium transition-all cursor-pointer',
                      formData.interests.includes(cat)
                        ? 'border-accent bg-accent/5 text-accent'
                        : 'border-slate-200 hover:border-slate-300'
                    )}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <div>
                <label className="block text-sm font-medium text-primary mb-3">Budget Range</label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {budgetRanges.map((b) => (
                    <button
                      key={b}
                      onClick={() => updateField('budget', b)}
                      className={cn(
                        'py-3 rounded-xl border-2 text-sm font-medium transition-all cursor-pointer',
                        formData.budget === b
                          ? 'border-accent bg-accent text-white'
                          : 'border-slate-200 hover:border-slate-300'
                      )}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-8 flex justify-between">
                <Button onClick={() => setStep(1)} variant="ghost" size="lg"><ArrowLeft className="w-5 h-5" /> Back</Button>
                <Button onClick={() => setStep(3)} variant="primary" size="lg">Next <ArrowRight className="w-5 h-5" /></Button>
              </div>
            </motion.div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-2xl font-bold text-primary mb-6">Your Details</h2>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-primary mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-1.5">Phone Number *</label>
                  <div className="flex">
                    <span className="px-3 py-3 bg-surface border border-r-0 border-slate-300 rounded-l-lg text-sm text-text-secondary">+91</span>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      className="w-full px-4 py-3 rounded-r-lg border border-slate-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                      placeholder="Phone number"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-1.5">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-1.5">City / Area</label>
                  <input
                    type="text"
                    value={formData.area}
                    onChange={(e) => updateField('area', e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
                    placeholder="e.g., KPHB, Gachibowli"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-3">Preferred Contact Method</label>
                  <div className="flex gap-3">
                    {['Call', 'WhatsApp', 'Email'].map((m) => (
                      <button
                        key={m}
                        onClick={() => updateField('contactMethod', m)}
                        className={cn(
                          'flex-1 py-3 rounded-xl border-2 text-sm font-medium transition-all cursor-pointer',
                          formData.contactMethod === m
                            ? 'border-accent bg-accent/5'
                            : 'border-slate-200 hover:border-slate-300'
                        )}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="mt-8 flex justify-between">
                <Button onClick={() => setStep(2)} variant="ghost" size="lg"><ArrowLeft className="w-5 h-5" /> Back</Button>
                <Button onClick={() => setStep(4)} variant="primary" size="lg">Review <ArrowRight className="w-5 h-5" /></Button>
              </div>
            </motion.div>
          )}

          {/* Step 4 - Review */}
          {step === 4 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="text-2xl font-bold text-primary mb-6">Review Your Request</h2>
              <div className="space-y-4">
                <div className="bg-surface rounded-xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-primary">Your Space</h4>
                    <button onClick={() => setStep(1)} className="text-accent text-sm font-medium cursor-pointer">Edit</button>
                  </div>
                  <p className="text-sm text-text-secondary">
                    {formData.propertyType} · {formData.config} · {formData.isNewConstruction ? 'New Construction' : 'Existing Home'}
                  </p>
                </div>
                <div className="bg-surface rounded-xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-primary">Interests</h4>
                    <button onClick={() => setStep(2)} className="text-accent text-sm font-medium cursor-pointer">Edit</button>
                  </div>
                  <p className="text-sm text-text-secondary">
                    {formData.interests.join(', ') || 'None selected'} · Budget: {formData.budget || 'Not specified'}
                  </p>
                </div>
                <div className="bg-surface rounded-xl p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-primary">Your Details</h4>
                    <button onClick={() => setStep(3)} className="text-accent text-sm font-medium cursor-pointer">Edit</button>
                  </div>
                  <p className="text-sm text-text-secondary">
                    {formData.name} · {formData.phone} · {formData.email} · {formData.area} · Prefer: {formData.contactMethod}
                  </p>
                </div>
              </div>
              <p className="mt-6 text-sm text-text-secondary">
                We'll call you within 2 hours during business hours.
              </p>
              <div className="mt-8 flex justify-between">
                <Button onClick={() => setStep(3)} variant="ghost" size="lg"><ArrowLeft className="w-5 h-5" /> Back</Button>
                <Button onClick={handleSubmit} variant="cta" size="xl">
                  Submit Request <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </>
  )
}
