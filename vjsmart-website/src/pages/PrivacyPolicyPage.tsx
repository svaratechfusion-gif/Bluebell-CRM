import { Link } from 'react-router-dom'
import { SEOHead } from '@/components/layout/SEOHead'
import { COMPANY } from '@/data/constants'

export default function PrivacyPolicyPage() {
  return (
    <>
      <SEOHead page="privacy-policy" />
      <section className="gradient-hero py-16">
        <div className="container-main">
          <nav className="text-sm text-slate-400 mb-4">
            <Link to="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-white">Privacy Policy</span>
          </nav>
          <h1 className="text-4xl font-extrabold text-white">Privacy Policy</h1>
        </div>
      </section>
      <section className="section-padding">
        <div className="container-main max-w-3xl mx-auto prose">
          <p className="text-text-secondary">Last updated: March 2026</p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">1. Information We Collect</h2>
          <p className="text-text-secondary leading-relaxed">We collect information you provide directly, including your name, phone number, email address, property details, and preferences when you request a consultation, quote, or contact us. We also collect usage data through analytics tools to improve our website and services.</p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">2. How We Use Your Information</h2>
          <p className="text-text-secondary leading-relaxed">Your information is used to: respond to your inquiries and provide consultations; design custom automation solutions; process installations and service requests; send relevant updates about products and offers (with your consent); and improve our website, products, and services.</p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">3. Data Protection</h2>
          <p className="text-text-secondary leading-relaxed">We implement industry-standard security measures to protect your personal information. Your data is stored securely and accessed only by authorized personnel who need it to perform their duties.</p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">4. Third-Party Sharing</h2>
          <p className="text-text-secondary leading-relaxed">We do not sell or rent your personal information to third parties. We may share your data with trusted service providers (such as installation partners) only as necessary to fulfill your service requests.</p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">5. Cookies</h2>
          <p className="text-text-secondary leading-relaxed">Our website uses cookies to enhance your browsing experience and analyze website traffic. You can control cookie preferences through your browser settings.</p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">6. Your Rights</h2>
          <p className="text-text-secondary leading-relaxed">You have the right to access, update, or delete your personal information. You may also opt out of marketing communications at any time. Contact us at <a href={`mailto:${COMPANY.email}`} className="text-accent">{COMPANY.email}</a> for any privacy-related requests.</p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">7. Contact</h2>
          <p className="text-text-secondary leading-relaxed">For questions about this privacy policy, contact us at: {COMPANY.email} or call {COMPANY.phone1}.</p>
        </div>
      </section>
    </>
  )
}
