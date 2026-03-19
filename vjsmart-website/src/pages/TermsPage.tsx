import { Link } from 'react-router-dom'
import { SEOHead } from '@/components/layout/SEOHead'
import { COMPANY } from '@/data/constants'

export default function TermsPage() {
  return (
    <>
      <SEOHead page="terms" />
      <section className="gradient-hero py-16">
        <div className="container-main">
          <nav className="text-sm text-slate-400 mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Terms of Service</span>
          </nav>
          <h1 className="text-4xl font-extrabold text-white">Terms of Service</h1>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-main max-w-3xl mx-auto prose">
          <p className="text-text-secondary">Last updated: March 2026</p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">1. Acceptance of Terms</h2>
          <p className="text-text-secondary leading-relaxed">By accessing and using the VJSmart Home Automation website and services, you agree to be bound by these terms and conditions. If you do not agree, please do not use our services.</p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">2. Products and Services</h2>
          <p className="text-text-secondary leading-relaxed">VJSmart provides smart home automation products and installation services. Product availability, specifications, and prices are subject to change without notice. All images are representative and actual products may vary slightly.</p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">3. Warranty</h2>
          <p className="text-text-secondary leading-relaxed">All VJSmart products come with a 1-year manufacturer warranty from the date of installation. The warranty covers manufacturing defects and does not cover damage from misuse, electrical surges, or unauthorized modifications.</p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">4. Installation</h2>
          <p className="text-text-secondary leading-relaxed">Professional installation is provided by VJSmart-certified technicians. Installation timelines are estimated and may vary based on site conditions. Customers must ensure electrical infrastructure meets minimum requirements.</p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">5. Payments</h2>
          <p className="text-text-secondary leading-relaxed">Payment terms will be specified in the quotation provided. A deposit may be required before installation begins. Final payment is due upon completion and testing of the installation.</p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">6. Limitation of Liability</h2>
          <p className="text-text-secondary leading-relaxed">VJSmart shall not be liable for any indirect, incidental, or consequential damages arising from the use of our products or services. Our total liability shall not exceed the amount paid for the specific product or service.</p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">7. Contact</h2>
          <p className="text-text-secondary leading-relaxed">For questions about these terms, contact: {COMPANY.email} or call {COMPANY.phone1}.</p>
        </div>
      </section>
    </>
  )
}
