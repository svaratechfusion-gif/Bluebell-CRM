import { Link } from 'react-router-dom'
import { Smartphone, Wifi, Radio, Palette, Shield, Bell, BarChart3, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { SEOHead } from '@/components/layout/SEOHead'
import { COMPANY } from '@/data/constants'

const features = [
  { icon: Wifi, title: 'WiFi Device Control', desc: 'Control all WiFi-connected devices from anywhere in the world' },
  { icon: Radio, title: 'Zigbee Mesh Support', desc: 'Manage Zigbee devices through our smart gateway hub' },
  { icon: Palette, title: 'Scene Control', desc: 'Create custom scenes for movie night, bedtime, party mode, and more' },
  { icon: Shield, title: 'Security Dashboard', desc: 'Monitor cameras, locks, and sensors in real-time' },
  { icon: Bell, title: 'Smart Notifications', desc: 'Get alerts for motion detection, water leaks, gas detection, and more' },
  { icon: BarChart3, title: 'Energy Monitoring', desc: 'Track energy usage and optimize your electricity consumption' },
]

export default function DownloadAppPage() {
  return (
    <>
      <SEOHead page="download-app" />

      <section className="gradient-hero py-16 lg:py-20">
        <div className="container-main text-center">
          <nav className="text-sm text-slate-400 mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Download App</span>
          </nav>
          <h1 className="text-4xl lg:text-[44px] font-extrabold text-white">VJSMART Automation App</h1>
          <p className="mt-4 text-lg text-secondary">Your smart home, in your pocket</p>
          <div className="mt-8">
            <a href={COMPANY.playStoreUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="primary" size="xl">
                <Smartphone className="w-5 h-5" /> Download on Google Play
              </Button>
            </a>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main">
          <SectionHeading title="App Features" subtitle="Everything you need to control your smart home" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <Card key={i} hover className="p-6">
                <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4">
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-primary">{f.title}</h3>
                <p className="mt-2 text-sm text-text-secondary">{f.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface">
        <div className="container-main text-center max-w-2xl mx-auto">
          <div className="aspect-[9/16] max-w-[300px] mx-auto rounded-3xl bg-gradient-to-br from-primary to-accent/80 flex items-center justify-center mb-8">
            <div className="text-white text-center">
              <Smartphone className="w-20 h-20 mx-auto mb-4 opacity-50" />
              <p className="text-sm opacity-70">App Screenshot</p>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-primary">One App. Total Control.</h2>
          <p className="mt-3 text-text-secondary">
            Control switches, lights, curtains, cameras, and sensors — all from the VJSMART Automation app.
            Available for Android on Google Play.
          </p>
          <a href={COMPANY.playStoreUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block">
            <Button variant="cta" size="xl">
              Download Now <ArrowRight className="w-5 h-5" />
            </Button>
          </a>
        </div>
      </section>
    </>
  )
}
