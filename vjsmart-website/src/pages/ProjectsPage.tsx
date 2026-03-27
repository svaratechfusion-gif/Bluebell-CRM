import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MapPin, ArrowRight, Play } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { SEOHead } from '@/components/layout/SEOHead'

const filters = ['All', 'Residential', 'Commercial', 'Hospitality']

const projects = [
  { title: '3BHK Smart Home', type: 'Residential', location: 'Gachibowli', scope: 'Complete automation with 24 switches, smart lighting, curtain motors, and security cameras', hasVideo: true },
  { title: 'Villa Automation', type: 'Residential', location: 'Jubilee Hills', scope: '40+ smart devices, voice control setup, energy management, and automated gates' },
  { title: '2BHK Starter Package', type: 'Residential', location: 'KPHB', scope: '12 smart switches, basic lighting control, and VJSMART app setup' },
  { title: 'Corporate Office', type: 'Commercial', location: 'Madhapur', scope: 'Conference room automation, access control, centralized lighting management', hasVideo: true },
  { title: '4BHK Penthouse', type: 'Residential', location: 'Banjara Hills', scope: 'Full RGB lighting, motorized curtains, security suite, and multi-room voice control' },
  { title: 'Dental Clinic', type: 'Commercial', location: 'Kondapur', scope: 'Smart scheduling, automated lighting, patient comfort controls' },
  { title: 'Boutique Hotel', type: 'Hospitality', location: 'Begumpet', scope: '15 rooms with smart keycard, mood lighting, and centralized management' },
  { title: '3BHK Retrofit', type: 'Residential', location: 'Miyapur', scope: 'Retrofit smart switches in all rooms, security camera, and smart doorbell' },
  { title: 'Co-working Space', type: 'Commercial', location: 'Hitech City', scope: 'Zone-based lighting, conference booking automation, energy monitoring' },
]

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.type === activeFilter)

  return (
    <>
      <SEOHead page="projects" />

      <section className="gradient-hero py-16 lg:py-20">
        <div className="container-main text-center">
          <nav className="text-sm text-slate-400 mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Projects</span>
          </nav>
          <h1 className="text-4xl lg:text-[44px] font-extrabold text-white">Our Work Speaks for Itself</h1>
          <p className="mt-4 text-lg text-secondary">Explore our portfolio of smart home installations</p>
        </div>
      </section>

      {/* Stats */}
      <div className="bg-surface border-b border-slate-200">
        <div className="container-main py-6">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-2xl font-extrabold text-primary">150+</div>
              <div className="text-sm text-text-secondary">Projects Completed</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-primary">15+</div>
              <div className="text-sm text-text-secondary">Cities Served</div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-primary">100%</div>
              <div className="text-sm text-text-secondary">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      <section className="section-padding">
        <div className="container-main">
          {/* Filters */}
          <div className="flex gap-2 mb-10">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                  activeFilter === f
                    ? 'bg-accent text-white'
                    : 'bg-surface text-text-secondary hover:bg-slate-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <Card hover className="overflow-hidden h-full">
                  <div className="aspect-video bg-gradient-to-br from-primary/5 to-secondary/10 flex items-center justify-center relative">
                    <span className="text-accent/20 text-sm">Project Photo</span>
                    {project.hasVideo && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                          <Play className="w-5 h-5 text-accent ml-0.5" />
                        </div>
                      </div>
                    )}
                    <span className="absolute top-3 left-3 text-xs font-medium text-white bg-accent/80 px-2.5 py-1 rounded-full">
                      {project.type}
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-primary">{project.title}</h3>
                    <p className="text-sm text-text-secondary flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5" /> {project.location}
                    </p>
                    <p className="mt-3 text-sm text-text-secondary line-clamp-2">{project.scope}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="gradient-cta py-16">
        <div className="container-main text-center">
          <h2 className="text-3xl font-bold text-white">Have a Project in Mind?</h2>
          <p className="mt-3 text-white/80">Let's discuss how we can make your space smarter</p>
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
