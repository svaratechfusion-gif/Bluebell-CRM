import { Link, useParams } from 'react-router-dom'
import { User, Clock, ArrowLeft, Share2 } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { SEOHead } from '@/components/layout/SEOHead'
import { BLOG_POSTS } from '@/data/constants'

export default function BlogPostPage() {
  const { slug } = useParams()
  const post = BLOG_POSTS.find((p) => p.slug === slug)

  if (!post) {
    return (
      <div className="section-padding text-center">
        <h1 className="text-2xl font-bold text-primary">Post not found</h1>
        <Link to="/blog" className="text-accent mt-4 inline-block">Back to Blog</Link>
      </div>
    )
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3)

  return (
    <>
      <SEOHead page="blog" title={`${post.title} | VJSmart Blog`} description={post.excerpt} />

      <article className="section-padding">
        <div className="container-main max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="text-sm text-text-secondary mb-6">
            <Link to="/" className="hover:text-accent">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/blog" className="hover:text-accent">Blog</Link>
            <span className="mx-2">/</span>
            <span className="text-primary">{post.category}</span>
          </nav>

          {/* Title */}
          <h1 className="text-3xl lg:text-4xl font-bold text-primary leading-tight">{post.title}</h1>

          {/* Meta */}
          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-text-secondary">
            <span className="flex items-center gap-1.5"><User className="w-4 h-4" />{post.author}</span>
            <span>{post.date}</span>
            <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{post.readTime}</span>
            <span className="text-xs font-medium text-accent bg-accent/10 px-2.5 py-1 rounded-full">{post.category}</span>
          </div>

          {/* Featured Image */}
          <div className="mt-8 aspect-video rounded-2xl bg-gradient-to-br from-accent/10 to-secondary/10 flex items-center justify-center">
            <span className="text-accent/30">Featured Image</span>
          </div>

          {/* Content */}
          <div className="mt-10 prose prose-lg max-w-none">
            <p className="text-lg text-text-secondary leading-relaxed">{post.excerpt}</p>

            <h2 className="text-2xl font-bold text-primary mt-10 mb-4">Introduction</h2>
            <p className="text-text-secondary leading-relaxed">
              Smart home automation is revolutionizing the way we live, offering convenience, security, and energy efficiency that was once the stuff of science fiction. In this comprehensive guide, we'll explore everything you need to know about making your home smarter.
            </p>

            <h2 className="text-2xl font-bold text-primary mt-10 mb-4">Key Takeaways</h2>
            <ul className="space-y-2 text-text-secondary">
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
                Smart home automation can reduce energy bills by up to 30%
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
                Retrofit solutions mean you don't need to rewire your home
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
                Voice control with Alexa and Google Home adds hands-free convenience
              </li>
              <li className="flex items-start gap-2">
                <span className="w-2 h-2 rounded-full bg-accent mt-2 shrink-0" />
                Professional installation ensures reliable, long-lasting performance
              </li>
            </ul>

            <h2 className="text-2xl font-bold text-primary mt-10 mb-4">Conclusion</h2>
            <p className="text-text-secondary leading-relaxed">
              Whether you're building a new home or upgrading an existing one, smart automation is more accessible and affordable than ever. VJSmart's range of manufactured-in-Hyderabad products offers premium quality at prices that make sense for Indian households.
            </p>
          </div>

          {/* Share */}
          <div className="mt-10 flex items-center gap-4 border-t border-b border-slate-200 py-4">
            <Share2 className="w-5 h-5 text-text-secondary" />
            <span className="text-sm font-medium text-text-secondary">Share this article</span>
          </div>

          {/* Author */}
          <div className="mt-10 bg-surface rounded-2xl p-6 flex items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-accent/10 text-accent flex items-center justify-center font-bold text-lg shrink-0">
              {post.author.split(' ').map((n) => n[0]).join('')}
            </div>
            <div>
              <p className="font-semibold text-primary">{post.author}</p>
              <p className="text-sm text-text-secondary mt-1">
                {post.author === 'Dr. Jagadeesh'
                  ? 'Founder & Chief Engineer at VJSmart Home Automation. Ph.D in Engineering with a passion for making smart home technology accessible to all.'
                  : 'The VJSmart editorial team brings you the latest in smart home technology, guides, and industry insights.'}
              </p>
            </div>
          </div>

          {/* Related Posts */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-primary mb-6">Related Articles</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedPosts.map((rp, i) => (
                <Link key={i} to={`/blog/${rp.slug}`}>
                  <Card hover className="overflow-hidden h-full">
                    <div className="aspect-video bg-gradient-to-br from-accent/10 to-secondary/10" />
                    <div className="p-4">
                      <span className="text-xs text-accent font-medium">{rp.category}</span>
                      <h3 className="mt-1 font-semibold text-sm text-primary line-clamp-2">{rp.title}</h3>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <Link to="/blog" className="inline-flex items-center gap-2 text-accent font-medium">
              <ArrowLeft className="w-4 h-4" /> Back to Blog
            </Link>
          </div>
        </div>
      </article>
    </>
  )
}
