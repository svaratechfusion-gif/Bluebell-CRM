import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, User, Clock, ArrowRight } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SEOHead } from '@/components/layout/SEOHead'
import { BLOG_POSTS } from '@/data/constants'

const categories = ['All', 'Smart Switches', 'Lighting', 'Security', 'Installation Tips', 'Buying Guides', 'Energy Management', 'Curtain Automation']

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredPosts = BLOG_POSTS.filter((p) => {
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory
    const matchesSearch = !searchQuery || p.title.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <>
      <SEOHead page="blog" />

      <section className="bg-surface py-16 lg:py-20">
        <div className="container-main text-center">
          <nav className="text-sm text-text-secondary mb-4">
            <Link to="/" className="hover:text-accent">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-primary">Blog</span>
          </nav>
          <h1 className="text-4xl lg:text-[44px] font-extrabold text-primary">Smart Home Knowledge Hub</h1>
          <p className="mt-4 text-lg text-text-secondary">Expert guides, tips, and industry insights</p>
          <div className="mt-8 max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none"
            />
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main">
          {/* Category Pills */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide mb-10 pb-2">
            {categories.map((cat) => (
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

          {/* Featured Post */}
          {filteredPosts.length > 0 && (
            <Link to={`/blog/${filteredPosts[0].slug}`} className="block mb-10">
              <Card hover className="overflow-hidden lg:flex">
                <div className="lg:w-1/2 aspect-video lg:aspect-auto bg-gradient-to-br from-accent/10 to-secondary/10 flex items-center justify-center min-h-[240px]">
                  <span className="text-accent/30">Featured Image</span>
                </div>
                <div className="lg:w-1/2 p-8">
                  <span className="text-xs font-medium text-accent bg-accent/10 px-2.5 py-1 rounded-full">{filteredPosts[0].category}</span>
                  <h2 className="mt-4 text-2xl font-bold text-primary">{filteredPosts[0].title}</h2>
                  <p className="mt-3 text-text-secondary">{filteredPosts[0].excerpt}</p>
                  <div className="mt-6 flex items-center gap-4 text-sm text-text-secondary">
                    <span className="flex items-center gap-1"><User className="w-4 h-4" />{filteredPosts[0].author}</span>
                    <span>{filteredPosts[0].date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{filteredPosts[0].readTime}</span>
                  </div>
                </div>
              </Card>
            </Link>
          )}

          {/* Post Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.slice(1).map((post, i) => (
              <Link key={i} to={`/blog/${post.slug}`}>
                <Card hover className="overflow-hidden h-full">
                  <div className="aspect-video bg-gradient-to-br from-accent/10 to-secondary/10 flex items-center justify-center">
                    <span className="text-accent/30 text-sm">Featured Image</span>
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-medium text-accent bg-accent/10 px-2.5 py-1 rounded-full">{post.category}</span>
                    <h3 className="mt-3 font-semibold text-primary line-clamp-2">{post.title}</h3>
                    <p className="mt-2 text-sm text-text-secondary line-clamp-3">{post.excerpt}</p>
                    <div className="mt-4 flex items-center justify-between text-xs text-text-secondary">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" />{post.author}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{post.readTime}</span>
                      </div>
                      <span className="text-accent font-medium flex items-center gap-1">
                        Read <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-16 text-text-secondary">
              <p className="text-lg">No articles found. Try a different search or category.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
