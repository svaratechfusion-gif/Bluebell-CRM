export const COMPANY = {
  name: 'VJSmart Home Automation',
  legalName: 'Vincense Software Solutions Pvt. Ltd.',
  founder: 'Dr. Jagadeesh, Ph.D',
  phone1: '+91 70756 46447',
  phone2: '+91 88868 77797',
  email: 'vjsmarthomeautomations@gmail.com',
  address: 'JDs Abhi Heights, KPHB Phase 9, Hafeezpet, Hyderabad, Telangana 500085',
  googleMapsUrl: 'https://maps.google.com/?q=JDs+Abhi+Heights+KPHB+Phase+9+Hafeezpet+Hyderabad',
  plusCode: 'F9PJ+JF Hyderabad',
  whatsappUrl: 'https://wa.me/917075646447',
  instagramMain: 'https://www.instagram.com/vismart_home_automation/',
  instagramHyd: 'https://www.instagram.com/vjsmart_automation_hyderabad/',
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.vjsmart.automation',
  googleRating: 4.8,
  googleReviews: 31,
  instagramFollowers: '74K+',
  happyHomes: '1000+',
  totalProducts: '50+',
} as const

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  {
    label: 'About',
    href: '/about',
  },
  {
    label: 'Products',
    href: '/products',
    children: [
      { label: 'Smart Touch Switches', href: '/products/smart-touch-switches' },
      { label: 'Smart Lighting', href: '/products/smart-lighting' },
      { label: 'Curtain Automation', href: '/products/curtain-automation' },
      { label: 'Home Security', href: '/products/home-security' },
      { label: 'Voice Control', href: '/products/voice-control' },
      { label: 'Energy Management', href: '/products/energy-management' },
      { label: 'Sensors', href: '/products/sensors' },
      { label: 'Smart Hubs', href: '/products/smart-hubs' },
    ],
  },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'Free Consultation', href: '/services/consultation' },
      { label: 'Professional Installation', href: '/services/installation' },
      { label: 'Annual Maintenance', href: '/services/amc' },
      { label: 'Custom Packages', href: '/services/custom-packages' },
    ],
  },
  { label: 'Solutions', href: '/solutions' },
  { label: 'Projects', href: '/projects' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
] as const

export const PRODUCT_CATEGORIES = [
  {
    slug: 'smart-touch-switches',
    name: 'Smart Touch Switches',
    shortDesc: 'WiFi & Zigbee glass panel touch switches with app control',
    icon: 'ToggleRight',
    tags: ['WiFi', 'Zigbee', 'Voice Control'],
    productCount: 12,
    startingPrice: '₹2,499',
  },
  {
    slug: 'smart-lighting',
    name: 'Smart Lighting',
    shortDesc: 'RGB dimming, scene control with millions of colors',
    icon: 'Lightbulb',
    tags: ['WiFi', 'RGB', 'Scene Control'],
    productCount: 8,
    startingPrice: '₹1,299',
  },
  {
    slug: 'curtain-automation',
    name: 'Curtain Automation',
    shortDesc: 'Motorized curtain tracks and pergola motors',
    icon: 'Blinds',
    tags: ['Motorized', 'App Control', 'Voice Ready'],
    productCount: 6,
    startingPrice: '₹4,999',
  },
  {
    slug: 'home-security',
    name: 'Home Security',
    shortDesc: 'Smart locks, cameras, motion sensors & doorbells',
    icon: 'Shield',
    tags: ['WiFi', 'HD Camera', 'Motion Detect'],
    productCount: 15,
    startingPrice: '₹1,999',
  },
  {
    slug: 'voice-control',
    name: 'Voice Control',
    shortDesc: 'Alexa, Google Home & Siri integration',
    icon: 'Mic',
    tags: ['Alexa', 'Google Home', 'Siri'],
    productCount: 5,
    startingPrice: '₹3,499',
  },
  {
    slug: 'energy-management',
    name: 'Energy Management',
    shortDesc: 'Smart plugs, energy monitors & scheduling',
    icon: 'Zap',
    tags: ['WiFi', 'Energy Monitor', 'Scheduling'],
    productCount: 7,
    startingPrice: '₹999',
  },
  {
    slug: 'sensors',
    name: 'Sensor Ecosystem',
    shortDesc: 'Gas, smoke, water, motion & vibration sensors',
    icon: 'Radio',
    tags: ['Zigbee', 'WiFi', 'Real-time Alerts'],
    productCount: 10,
    startingPrice: '₹799',
  },
  {
    slug: 'smart-hubs',
    name: 'Smart Hubs',
    shortDesc: 'Zigbee gateways and central control panels',
    icon: 'Cpu',
    tags: ['Zigbee', 'Gateway', 'Central Control'],
    productCount: 4,
    startingPrice: '₹2,999',
  },
] as const

export const TESTIMONIALS = [
  {
    name: 'Rajesh Kumar',
    location: 'Gachibowli, Hyderabad',
    rating: 5,
    text: 'Best service and best price in market. VJSmart transformed our 3BHK into a fully automated smart home. The app works flawlessly!',
  },
  {
    name: 'Priya Sharma',
    location: 'Jubilee Hills, Hyderabad',
    rating: 5,
    text: 'V-jsmart products are value for money. The glass touch switches look premium and work perfectly with Alexa. Highly recommended!',
  },
  {
    name: 'Anil Reddy',
    location: 'KPHB, Hyderabad',
    rating: 5,
    text: 'Most affordable home automation in Hyderabad. Dr. Jagadeesh personally visited and designed the perfect setup for our villa.',
  },
  {
    name: 'Sanjay Mehta',
    location: 'Kondapur, Hyderabad',
    rating: 4,
    text: 'Great experience from consultation to installation. The curtain automation is a game changer. Professional and courteous team.',
  },
  {
    name: 'Kavitha Nair',
    location: 'Banjara Hills, Hyderabad',
    rating: 5,
    text: 'We automated our entire 4BHK with VJSmart. The quality is comparable to international brands at half the price. Outstanding support!',
  },
  {
    name: 'Venkat Rao',
    location: 'Madhapur, Hyderabad',
    rating: 5,
    text: 'Being an NRI, I wanted remote monitoring for my apartment. VJSmart set up everything perfectly. I can control my home from Dubai!',
  },
] as const

export const FAQ_DATA = [
  {
    category: 'General',
    questions: [
      {
        q: 'What is smart home automation?',
        a: 'Smart home automation allows you to control and monitor your home devices like lights, switches, curtains, locks, and cameras through a smartphone app, voice commands (Alexa/Google), or automated schedules. It makes your home more convenient, secure, and energy-efficient.',
      },
      {
        q: 'Why should I choose VJSmart over other brands?',
        a: 'VJSmart is a manufacturer, not a reseller. We design and manufacture our products in Hyderabad, which means you get premium quality at the most affordable prices. Our founder, Dr. Jagadeesh (Ph.D), personally ensures engineering excellence. We offer end-to-end service from consultation to installation to lifetime support.',
      },
      {
        q: 'Do you offer free consultations?',
        a: 'Yes! We offer completely free smart home consultations. Our expert will visit your home, understand your needs, and design a custom automation plan with no obligation.',
      },
    ],
  },
  {
    category: 'Products',
    questions: [
      {
        q: 'What protocols do your products support?',
        a: 'Our products support WiFi, Zigbee, and Bluetooth protocols. WiFi devices connect directly to your router, while Zigbee devices use our smart hub for mesh networking, providing better reliability and range.',
      },
      {
        q: 'Are your products compatible with Alexa and Google Home?',
        a: 'Yes! All our smart switches, lights, and curtain motors work seamlessly with Amazon Alexa, Google Home, and select products support Apple Siri via HomeKit.',
      },
      {
        q: 'Can I retrofit smart switches in my existing home?',
        a: 'Absolutely! Our smart touch switches are designed for retrofit installation. They replace your existing switches without any rewiring needed. Our certified technicians handle the complete installation.',
      },
    ],
  },
  {
    category: 'Installation',
    questions: [
      {
        q: 'How long does installation take?',
        a: 'For a typical 2-3BHK apartment, installation takes 4-6 hours. For larger villas or commercial spaces, it may take 1-2 days. We schedule at your convenience and ensure minimal disruption.',
      },
      {
        q: 'Do I need to change my existing wiring?',
        a: 'In most cases, no. Our retrofit solutions work with your existing wiring. Only in rare cases where wiring is very old or incompatible do we recommend minor wiring changes, which we handle professionally.',
      },
    ],
  },
  {
    category: 'Pricing',
    questions: [
      {
        q: 'What is the starting price for home automation?',
        a: 'Our 1BHK starter packages begin from ₹15,000. A typical 2BHK smart home setup ranges from ₹35,000 to ₹75,000 depending on the features you choose. Villa-scale automation starts from ₹1,50,000.',
      },
      {
        q: 'Do you offer EMI options?',
        a: 'We are working on EMI partnerships. Currently, we accept full payment and offer special bundle discounts for complete home packages.',
      },
    ],
  },
  {
    category: 'Support',
    questions: [
      {
        q: 'What warranty do you provide?',
        a: 'All VJSmart products come with a 1-year manufacturer warranty. We also offer extended warranty through our Annual Maintenance Contracts (AMC) which includes priority support, firmware updates, and device health checks.',
      },
      {
        q: 'What if a device stops working?',
        a: 'Contact our support team via WhatsApp or phone. For AMC customers, we provide priority same-day support. For warranty issues, we replace the device free of cost.',
      },
    ],
  },
  {
    category: 'Compatibility',
    questions: [
      {
        q: 'Does the VJSMART app work on both Android and iOS?',
        a: 'Currently, the VJSMART Automation app is available on Google Play for Android devices. iOS support is in development and expected soon.',
      },
      {
        q: 'Can I mix WiFi and Zigbee devices?',
        a: 'Yes! Our VJSMART app controls both WiFi and Zigbee devices from a single dashboard. Zigbee devices require our smart hub, while WiFi devices connect directly to your router.',
      },
    ],
  },
]

export const BLOG_POSTS = [
  {
    slug: 'complete-guide-smart-home-automation-hyderabad-2026',
    title: 'Complete Guide to Smart Home Automation in Hyderabad (2026)',
    excerpt: 'Everything you need to know about automating your home in Hyderabad. From choosing the right products to finding the best installer.',
    category: 'Buying Guides',
    readTime: '8 min read',
    date: 'March 15, 2026',
    author: 'Dr. Jagadeesh',
  },
  {
    slug: 'wifi-vs-zigbee-which-smart-switch-protocol',
    title: 'WiFi vs Zigbee: Which Smart Switch Protocol is Right for You?',
    excerpt: 'A detailed comparison of WiFi and Zigbee protocols for smart switches. Understand range, reliability, power consumption, and cost differences.',
    category: 'Smart Switches',
    readTime: '6 min read',
    date: 'March 10, 2026',
    author: 'Dr. Jagadeesh',
  },
  {
    slug: 'top-10-benefits-smart-curtain-automation',
    title: 'Top 10 Benefits of Smart Curtain Automation for Indian Homes',
    excerpt: 'Discover how motorized curtains can transform your daily routine. From sun protection to energy savings, here are the top benefits.',
    category: 'Curtain Automation',
    readTime: '5 min read',
    date: 'March 5, 2026',
    author: 'VJSmart Team',
  },
  {
    slug: 'smart-home-security-guide-cameras-locks-sensors',
    title: 'Smart Home Security: A Complete Guide to Cameras, Locks & Sensors',
    excerpt: 'Protect your home with smart security. Learn about HD cameras, smart locks, motion sensors, and how they work together.',
    category: 'Security',
    readTime: '7 min read',
    date: 'February 28, 2026',
    author: 'Dr. Jagadeesh',
  },
  {
    slug: 'how-to-save-electricity-smart-home-energy-management',
    title: 'How to Save 30% on Electricity with Smart Home Energy Management',
    excerpt: 'Smart plugs, scheduling, and energy monitoring can significantly reduce your electricity bills. Here\'s how to get started.',
    category: 'Energy Management',
    readTime: '5 min read',
    date: 'February 20, 2026',
    author: 'VJSmart Team',
  },
  {
    slug: 'alexa-google-home-setup-guide-vjsmart',
    title: 'Setting Up Alexa & Google Home with VJSmart Devices',
    excerpt: 'Step-by-step guide to connecting your VJSmart switches and devices with Amazon Alexa and Google Home for voice control.',
    category: 'Installation Tips',
    readTime: '4 min read',
    date: 'February 15, 2026',
    author: 'VJSmart Team',
  },
]
