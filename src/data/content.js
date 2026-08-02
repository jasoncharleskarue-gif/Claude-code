// All site copy in one place. Production-studio voice: short, declarative,
// every block carries one concrete number. No "elevate", no "stunning".

export const NAV = [
  { label: 'Work', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
]

export const HERO = {
  eyebrow: 'Property motion studio — London / nationwide',
  line1: 'Property,',
  line2: 'shot like',
  line3: 'film.',
  sub: 'We produce animated video content for property listings. One crew, one visit, a 4K master back in under five days.',
  ctaPrimary: 'Book a shoot',
  ctaSecondary: 'Watch the reel',
  ticker: [
    '4K PRORES + H.264 DELIVERY',
    '2 REVISIONS INCLUDED',
    'DRONE + GROUND, ONE CREW',
    '48HR RUSH AVAILABLE',
    'CAA-LICENSED PILOTS',
  ],
}

export const FIGURES = [
  {
    value: 1842,
    suffix: '',
    label: 'Films delivered',
    note: 'Across 610 agencies and developers since 2019.',
  },
  {
    value: 4.6,
    unit: 'days',
    decimals: 1,
    label: 'Average turnaround',
    note: 'Shoot to graded master. 96% delivered on or before date.',
  },
  {
    value: 312,
    prefix: '+',
    suffix: '%',
    label: 'Average view lift',
    note: 'Portal views in the first 14 days vs. stills-only listings.',
  },
]

export const SERVICES = [
  {
    id: 'luxury',
    index: '01',
    title: 'Luxury estate',
    spec: '4K · 90 SEC',
    body: 'Golden-hour exteriors, gimbal interiors, one aerial establishing pass. Graded on a film LUT, not a filter.',
    detail: 'Half-day shoot. 90-second hero cut plus a 30-second portal edit.',
  },
  {
    id: 'family',
    index: '02',
    title: 'Family residential',
    spec: '4K · 45 SEC',
    body: 'Walk-up approach, room-to-room continuity, natural light only. Built for scrolling, cut for portals.',
    detail: '2-hour shoot window. 45-second edit, 9:16 vertical included free.',
  },
  {
    id: 'commercial',
    index: '03',
    title: 'Commercial & office',
    spec: '4K · 120 SEC',
    body: 'Drone scale pass, plaza-level context, interior fit-out coverage. Floor plans matched to footage on request.',
    detail: 'Full-day shoot. 2-minute investor cut plus 6 stills, licensed in perpetuity.',
  },
  {
    id: 'hospitality',
    index: '04',
    title: 'Hospitality & short-let',
    spec: '4K · 60 SEC',
    body: 'Blue-hour exteriors, practical-lit interiors, amenity detail. Shot to work muted on a booking page.',
    detail: 'Evening shoot. 60-second edit plus 4 loopable 6-second cutdowns.',
  },
]

// Showreel cut cards. `start` is the second-mark in the concatenated master
// where each category clip begins — driven off the video's own timeupdate.
export const REEL_CUTS = [
  {
    cut: '01',
    label: 'Luxury estate',
    figure: '4K delivery',
    line: 'Shot, graded, and cut in under 5 days.',
  },
  {
    cut: '02',
    label: 'Family residential',
    figure: '2 revisions',
    line: 'Included with every package.',
  },
  {
    cut: '03',
    label: 'Commercial',
    figure: 'Drone + ground',
    line: 'Full coverage, one crew, one visit.',
  },
  {
    cut: '04',
    label: 'Hospitality',
    figure: '48hr turnaround',
    line: 'Rush delivery available.',
  },
]

export const PROCESS = [
  {
    step: '01',
    title: 'Brief',
    body: 'Send the address and a date. We confirm the crew and shot list within 4 working hours.',
  },
  {
    step: '02',
    title: 'Shoot',
    body: 'One crew, one visit. Two to eight hours on site depending on tier. No second callout.',
  },
  {
    step: '03',
    title: 'Cut',
    body: 'Edit, sound, and colour in 72 hours. You get one review link and two rounds of notes.',
  },
  {
    step: '04',
    title: 'Deliver',
    body: '4K ProRes master, H.264 portal file, and a 9:16 vertical. Yours in perpetuity, no usage fees.',
  },
]

export const PRICING = [
  {
    id: 'starter',
    name: 'Starter',
    price: '£370',
    period: '/month',
    volume: '3 cinematic listing videos a month',
    featured: false,
    features: [
      '3 listing films per month',
      '4K master + H.264 portal file',
      '2 revision rounds per film',
      '5-day standard turnaround',
      'Ground coverage, gimbal and slider',
      'Licensed music, cleared for portals',
    ],
    cta: 'Start with Starter',
  },
  {
    id: 'growth',
    name: 'Growth',
    price: '£900',
    period: '/month',
    volume: '10 cinematic listing videos a month',
    featured: true,
    features: [
      '10 listing films per month',
      'Everything in Starter',
      'Drone coverage on every shoot',
      '9:16 vertical cutdown per film',
      '3-day priority turnaround',
      'Named producer on your account',
    ],
    cta: 'Take Growth',
  },
  {
    id: 'full',
    name: 'Full',
    price: '£1,850',
    period: '/month',
    volume: '25 cinematic listing videos a month + 1 property website',
    featured: false,
    features: [
      '25 listing films per month',
      'Everything in Growth',
      '1 professional single-property website',
      '48-hour rush delivery included',
      'Twilight and blue-hour shoots',
      'Quarterly performance report on view lift',
    ],
    cta: 'Go Full',
  },
]

export const FOOTER = {
  blurb:
    'PROPERTYANIMATIONS is a property motion studio. We shoot, cut, grade, and deliver — nothing else.',
  email: 'book@propertyanimations.studio',
  phone: '+44 20 7946 0812',
  address: 'Unit 4, Bermondsey Works, London SE16',
  columns: [
    {
      title: 'Studio',
      links: [
        { label: 'Work', href: '#portfolio' },
        { label: 'Services', href: '#services' },
        { label: 'Process', href: '#process' },
        { label: 'Pricing', href: '#pricing' },
      ],
    },
    {
      title: 'Coverage',
      links: [
        { label: 'Luxury estate', href: '#services' },
        { label: 'Family residential', href: '#services' },
        { label: 'Commercial', href: '#services' },
        { label: 'Hospitality', href: '#services' },
      ],
    },
  ],
}
