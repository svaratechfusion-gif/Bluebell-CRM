export interface SEOPageConfig {
  title: string
  description: string
  canonical: string
  ogImage?: string
  jsonLd?: Record<string, unknown>[]
}

const BASE_URL = 'https://vjsmartautomation.com'

export const seoConfig: Record<string, SEOPageConfig> = {
  home: {
    title: 'VJSmart Home Automation | Affordable Smart Home Solutions in Hyderabad',
    description: 'India\'s most affordable premium home automation. Smart switches, lighting, curtains, security & more. Manufactured in Hyderabad. Free consultation. 4.8★ rated.',
    canonical: BASE_URL,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'VJSmart Home Automation',
        url: BASE_URL,
        logo: `${BASE_URL}/logo.png`,
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+91-70756-46447',
          contactType: 'sales',
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi', 'Telugu'],
        },
        sameAs: [
          'https://www.instagram.com/vismart_home_automation/',
          'https://www.instagram.com/vjsmart_automation_hyderabad/',
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        name: 'VJSmart Home Automation',
        image: `${BASE_URL}/og-image.jpg`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'JDs Abhi Heights, KPHB Phase 9, Hafeezpet',
          addressLocality: 'Hyderabad',
          addressRegion: 'Telangana',
          postalCode: '500085',
          addressCountry: 'IN',
        },
        geo: { '@type': 'GeoCoordinates', latitude: 17.4875, longitude: 78.3953 },
        telephone: '+91-70756-46447',
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59',
        },
        aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.8', reviewCount: '31' },
        priceRange: '₹₹',
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        url: BASE_URL,
        potentialAction: {
          '@type': 'SearchAction',
          target: { '@type': 'EntryPoint', urlTemplate: `${BASE_URL}/search?q={search_term_string}` },
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  },
  about: {
    title: 'About VJSmart | Ph.D-Led Smart Home Manufacturer in Hyderabad',
    description: 'Founded by Dr. Jagadeesh (Ph.D), VJSmart manufactures affordable smart home devices in Hyderabad. 1000+ smart homes, 74K+ Instagram community.',
    canonical: `${BASE_URL}/about`,
  },
  products: {
    title: 'Smart Home Products | WiFi & Zigbee Devices | VJSmart Hyderabad',
    description: 'Explore smart touch switches, lighting, curtain automation, security systems, sensors & more. Manufactured in Hyderabad. Best prices in India.',
    canonical: `${BASE_URL}/products`,
  },
  'products/smart-touch-switches': {
    title: 'Smart Touch Switches | WiFi & Zigbee Glass Panel | VJSmart',
    description: 'Premium glass panel smart touch switches with WiFi & Zigbee. Retrofit-ready, app controlled, voice compatible. Starting from ₹2,499. Made in Hyderabad.',
    canonical: `${BASE_URL}/products/smart-touch-switches`,
  },
  services: {
    title: 'Smart Home Services | Installation, AMC, Custom Packages | VJSmart',
    description: 'Free consultation, professional installation, annual maintenance & custom automation packages. From 1BHK to villa-scale solutions in Hyderabad.',
    canonical: `${BASE_URL}/services`,
  },
  solutions: {
    title: 'Smart Automation Solutions | Residential, Commercial, Hospitality | VJSmart',
    description: 'Smart automation for homes, offices, hotels & builders. Custom solutions for every space. Serving Hyderabad & Telangana.',
    canonical: `${BASE_URL}/solutions`,
  },
  projects: {
    title: 'Project Gallery | Smart Home Installations | VJSmart Hyderabad',
    description: 'View our 150+ completed smart home projects across Hyderabad. Before/after transformations, video walkthroughs & client testimonials.',
    canonical: `${BASE_URL}/projects`,
  },
  blog: {
    title: 'Smart Home Knowledge Hub | Tips, Guides & News | VJSmart Blog',
    description: 'Learn about smart home automation, buying guides, installation tips & industry news. Expert insights from VJSmart Hyderabad.',
    canonical: `${BASE_URL}/blog`,
  },
  faq: {
    title: 'Frequently Asked Questions | Smart Home Automation | VJSmart',
    description: 'Get answers to common questions about smart home automation, installation, pricing, compatibility & support. VJSmart Hyderabad.',
    canonical: `${BASE_URL}/faq`,
  },
  contact: {
    title: 'Contact VJSmart Home Automation | Hyderabad | Free Consultation',
    description: 'Get in touch with VJSmart for smart home automation. Visit us at KPHB Hyderabad or call +91 70756 46447. Open 24 hours.',
    canonical: `${BASE_URL}/contact`,
  },
  'get-quote': {
    title: 'Get Free Smart Home Quote | Custom Packages | VJSmart Hyderabad',
    description: 'Get a free custom smart home automation quote. From 1BHK starter kits to villa solutions. Quick response within 2 hours.',
    canonical: `${BASE_URL}/get-quote`,
  },
  careers: {
    title: 'Careers at VJSmart Home Automation | Join Our Team',
    description: 'Join VJSmart Home Automation in Hyderabad. Explore career opportunities in IoT, smart home technology & sales.',
    canonical: `${BASE_URL}/careers`,
  },
  'privacy-policy': {
    title: 'Privacy Policy | VJSmart Home Automation',
    description: 'VJSmart Home Automation privacy policy. Learn how we collect, use and protect your personal information.',
    canonical: `${BASE_URL}/privacy-policy`,
  },
  terms: {
    title: 'Terms of Service | VJSmart Home Automation',
    description: 'VJSmart Home Automation terms of service. Read our terms and conditions for products and services.',
    canonical: `${BASE_URL}/terms`,
  },
  'download-app': {
    title: 'Download VJSMART App | Smart Home Control | Google Play',
    description: 'Download the VJSMART Automation app for complete smart home control. Zigbee, WiFi, scene controls & tank sensors. Available on Google Play.',
    canonical: `${BASE_URL}/download-app`,
  },
}
