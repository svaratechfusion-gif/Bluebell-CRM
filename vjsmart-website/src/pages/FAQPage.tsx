import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, ChevronDown, ChevronUp, Phone, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SEOHead } from '@/components/layout/SEOHead'
import { FAQ_DATA, COMPANY } from '@/data/constants'

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState('General')
  const [openFaq, setOpenFaq] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const allQuestions = FAQ_DATA.flatMap((cat) =>
    cat.questions.map((q) => ({ ...q, category: cat.category }))
  )

  const filteredQuestions = allQuestions.filter((q) => {
    const matchesCategory = activeCategory === 'All' || q.category === activeCategory
    const matchesSearch = !searchQuery || q.q.toLowerCase().includes(searchQuery.toLowerCase()) || q.a.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <>
      <SEOHead page="faq" />

      <section className="gradient-hero py-16 lg:py-20">
        <div className="container-main text-center">
          <nav className="text-sm text-slate-400 mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">FAQ</span>
          </nav>
          <h1 className="text-4xl lg:text-[44px] font-extrabold text-white">Frequently Asked Questions</h1>
          <p className="mt-4 text-lg text-slate-400">Find answers to common questions about smart home automation</p>
          <div className="mt-8 max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions..."
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-white/20 bg-white/10 text-white placeholder-slate-400 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
            />
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main max-w-3xl mx-auto">
          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide mb-8 pb-2">
            {['All', ...FAQ_DATA.map((c) => c.category)].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-accent text-white'
                    : 'bg-surface text-text-secondary hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-3">
            {filteredQuestions.map((faq, i) => {
              const key = `${faq.category}-${i}`
              return (
                <div key={key} className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === key ? null : key)}
                    className="w-full flex items-center justify-between px-6 py-4 text-left font-medium text-primary hover:bg-surface/50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <span className="text-xs text-accent bg-accent/10 px-2 py-0.5 rounded-full shrink-0">{faq.category}</span>
                      <span className="truncate">{faq.q}</span>
                    </div>
                    {openFaq === key
                      ? <ChevronUp className="w-5 h-5 text-accent shrink-0 ml-2" />
                      : <ChevronDown className="w-5 h-5 text-text-secondary shrink-0 ml-2" />
                    }
                  </button>
                  {openFaq === key && (
                    <div className="px-6 pb-4 text-text-secondary text-sm leading-relaxed border-t border-slate-100 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          {filteredQuestions.length === 0 && (
            <div className="text-center py-16 text-text-secondary">
              <p>No questions found. Try a different search term.</p>
            </div>
          )}

          {/* Still have questions */}
          <div className="mt-16 text-center bg-surface rounded-2xl p-10">
            <h2 className="text-2xl font-bold text-primary">Still have questions?</h2>
            <p className="mt-3 text-text-secondary">Our team is happy to help. Reach out anytime.</p>
            <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button variant="primary" size="lg"><Phone className="w-5 h-5" /> Contact Us</Button>
              </Link>
              <a href={COMPANY.whatsappUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="whatsapp" size="lg"><MessageCircle className="w-5 h-5" /> WhatsApp Us</Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
