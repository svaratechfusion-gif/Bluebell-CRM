import { Link } from 'react-router-dom'
import { Briefcase, MapPin, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SEOHead } from '@/components/layout/SEOHead'
import { COMPANY } from '@/data/constants'

const positions = [
  { title: 'IoT Hardware Engineer', dept: 'Engineering', type: 'Full-time', location: 'Hyderabad' },
  { title: 'React / Full-Stack Developer', dept: 'Software', type: 'Full-time', location: 'Hyderabad' },
  { title: 'Smart Home Installation Technician', dept: 'Operations', type: 'Full-time', location: 'Hyderabad' },
  { title: 'Sales Executive — Smart Home Solutions', dept: 'Sales', type: 'Full-time', location: 'Hyderabad' },
  { title: 'Digital Marketing Specialist', dept: 'Marketing', type: 'Full-time', location: 'Hyderabad / Remote' },
]

export default function CareersPage() {
  return (
    <>
      <SEOHead page="careers" />

      <section className="gradient-hero py-16 lg:py-20">
        <div className="container-main text-center">
          <nav className="text-sm text-slate-400 mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Careers</span>
          </nav>
          <h1 className="text-4xl lg:text-[44px] font-extrabold text-white">Join the Smart Home Revolution</h1>
          <p className="mt-4 text-lg text-secondary">Build the future of connected living with us</p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main max-w-3xl mx-auto">
          <SectionHeading title="Open Positions" subtitle="We're always looking for talented people to join our team" />
          <div className="space-y-4">
            {positions.map((pos, i) => (
              <Card key={i} hover className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-primary text-lg">{pos.title}</h3>
                    <div className="flex items-center gap-4 mt-2 text-sm text-text-secondary">
                      <span className="flex items-center gap-1"><Briefcase className="w-4 h-4" />{pos.dept}</span>
                      <span>{pos.type}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{pos.location}</span>
                    </div>
                  </div>
                  <a href={`mailto:${COMPANY.email}?subject=Application: ${pos.title}`}>
                    <Button variant="primary" size="md">Apply <ArrowRight className="w-4 h-4" /></Button>
                  </a>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center bg-surface rounded-2xl p-10">
            <h2 className="text-2xl font-bold text-primary">Don't see your role?</h2>
            <p className="mt-3 text-text-secondary">Send us your resume and we'll keep you in mind for future openings.</p>
            <a href={`mailto:${COMPANY.email}?subject=General Application`} className="mt-6 inline-block">
              <Button variant="primary" size="lg">Send Your Resume</Button>
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
