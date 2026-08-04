// All site copy in one place.
//
// HARD RULE FOR THIS FILE: every number here was supplied by the client —
// the three monthly plan prices and volumes, and the one-off m² price bands.
// The only other figures are arithmetic on those (e.g. £1,850 / 25 = £74).
// Do not add performance statistics, turnaround times, resolutions, revision
// counts, delivery formats, headcount, or founding dates unless the business
// confirms them. The previous version of this site invented all of those.
//
// PROPERTYANIMATIONS does not shoot anything. Clients upload the photos they
// already have; we produce an animated walkthrough video from those images.

export const NAV = [
  { label: 'Examples', href: '#portfolio' },
  { label: 'Property types', href: '#services' },
  { label: 'Why video', href: '#why-video' },
  { label: 'How it works', href: '#process' },
  { label: 'Pricing', href: '#pricing' },
]

export const HERO = {
  eyebrow: 'Property animation studio',
  line1: 'Your photos.',
  line2: 'One moving',
  line3: 'walkthrough.',
  sub: 'You already have the listing photos. Send them to us and we turn them into an animated walkthrough video of the property. No shoot, no crew, no site visit.',
  ctaPrimary: 'Get your video — from £160',
  ctaSecondary: 'See the examples',
  ticker: [
    'YOU UPLOAD THE PHOTOS',
    'WE ANIMATE THEM',
    'ONE-OFF FROM £160',
    'MONTHLY FROM £370',
    'NO SHOOT REQUIRED',
  ],
}

// Replaces the old "figures" band. Every value is a client-supplied price or
// a direct calculation from one — nothing here is a performance claim.
export const PRICE_BAND = {
  eyebrow: 'What it costs',
  items: [
    {
      prefix: '£',
      value: 160,
      label: 'One video',
      note: 'A single walkthrough for a property up to 100 m². Larger properties are priced by floor area.',
      href: '#pricing',
    },
    {
      prefix: '£',
      value: 74,
      label: 'Per video, at volume',
      note: 'On the Full plan — £1,850 a month for 25 videos. Less than half the one-off price.',
      href: '#pricing',
    },
    {
      prefix: '',
      value: 0,
      label: 'Shoots to arrange',
      note: 'We work from the photos you send. Nobody visits the property.',
      href: '#process',
    },
  ],
}

export const SERVICES = [
  {
    id: 'luxury',
    index: '01',
    title: 'Luxury estate',
    body: 'Exterior and interior stills become one continuous move through the property.',
    detail: 'Send the full set — the more angles you have, the more the animation can cover.',
  },
  {
    id: 'family',
    index: '02',
    title: 'Family residential',
    body: 'Standard listing photography, animated into a walkthrough built for portals and social.',
    detail: 'Works from the same photos already on your listing.',
  },
  {
    id: 'commercial',
    index: '03',
    title: 'Commercial & office',
    body: 'Elevations, floors and common areas animated into a single moving sequence.',
    detail: 'Priced on floor area, so larger schemes are quoted up front, not after.',
  },
  {
    id: 'hospitality',
    index: '04',
    title: 'Hospitality & short-let',
    body: 'Rooms and amenity spaces animated into a loop that works muted on a booking page.',
    detail: 'Same process — you send the photos, we return the video.',
  },
]

// Showreel cut cards. Figures are the client's own prices.
export const REEL_CUTS = [
  {
    cut: '01',
    label: 'Luxury estate',
    figure: 'From £160',
    line: 'One walkthrough, priced by floor area.',
  },
  {
    cut: '02',
    label: 'Family residential',
    figure: '3 a month',
    line: 'Starter plan — £370 a month.',
  },
  {
    cut: '03',
    label: 'Commercial',
    figure: '10 a month',
    line: 'Growth plan — £900 a month.',
  },
  {
    cut: '04',
    label: 'Hospitality',
    figure: '25 + a website',
    line: 'Full plan — £1,850 a month.',
  },
]

/**
 * INDUSTRY statistics — about property video marketing generally, NOT about
 * PROPERTYANIMATIONS' own results. They are labelled that way on the page and
 * must stay labelled that way: presenting third-party research as our own
 * performance is exactly the thing that got stripped out of this site.
 *
 * These figures were supplied by the business and are UNSOURCED. Before this
 * goes in front of customers, attach a citation to each one — advertising
 * standards (ASA in the UK) expect substantiation for comparative claims.
 */
export const STATS = [
  {
    value: '74%',
    title: 'Win more listings',
    line: 'of homeowners are more likely to list with an agent who uses professional video marketing.',
  },
  {
    value: '403%',
    title: 'More enquiries',
    line: 'more enquiries on listings with video than on listings with photography alone.',
  },
  {
    value: '95%',
    title: 'More calls',
    line: 'more phone calls from buyers on properties with video walkthroughs.',
  },
  {
    value: '71%',
    title: 'More offers',
    line: 'of shoppers would make an offer using only a walkthrough video.',
  },
  {
    value: '9%',
    title: 'Higher price',
    line: 'higher sale price on listings marketed with immersive walkthrough assets.',
  },
  {
    value: '68%',
    title: 'Faster sales',
    line: 'faster sale than photo-only listings, cutting the seller’s carrying costs.',
  },
  {
    value: '157%',
    title: 'More traffic',
    line: 'more organic search traffic to pages with embedded video walkthroughs.',
  },
]

// NOTE: no turnaround time is stated anywhere in this flow, because none was
// supplied. If the business confirms one, add it to step 03 — it is the single
// most useful thing to put in front of a buyer here.
export const PROCESS = [
  {
    step: '01',
    title: 'Send the photos',
    body: 'Or just send your listing link — if the photos you want used are already on Rightmove, Zoopla or wherever you listed, there is nothing to upload.',
  },
  {
    step: '02',
    title: 'Tell us the floor area',
    body: 'Floor area sets the price, and nothing else changes it. You know the cost before you commit.',
  },
  {
    step: '03',
    title: 'We animate them',
    body: 'Your stills are built into one continuous walkthrough of the property.',
  },
  {
    step: '04',
    title: 'You get the video',
    body: 'Ready to put on the listing, your site, or social.',
  },
]

// One-off walkthrough pricing — exactly as supplied, by floor area.
export const ONE_OFF_TIERS = [
  { min: 0, max: 100, label: '0–100 m²', price: 160 },
  { min: 101, max: 200, label: '101–200 m²', price: 200 },
  { min: 201, max: 300, label: '201–300 m²', price: 240 },
  { min: 301, max: 400, label: '301–400 m²', price: 280 },
  { min: 401, max: 500, label: '401–500 m²', price: 320 },
  { min: 501, max: 600, label: '501–600 m²', price: 360 },
  { min: 601, max: 700, label: '601–700 m²', price: 400 },
  { min: 701, max: 800, label: '701–800 m²', price: 440 },
  { min: 801, max: 900, label: '801–900 m²', price: 480 },
  { min: 901, max: 1000, label: '901–1,000 m²', price: 520 },
  { min: 1001, max: 1100, label: '1,001–1,100 m²', price: 560 },
  { min: 1101, max: 1200, label: '1,101–1,200 m²', price: 600 },
  { min: 1201, max: 1300, label: '1,201–1,300 m²', price: 640 },
  { min: 1301, max: 1400, label: '1,301–1,400 m²', price: 680 },
  { min: 1401, max: 1500, label: '1,401–1,500 m²', price: 720 },
]

// Monthly plans. `perVideo` is price ÷ volume — arithmetic, not a claim.
export const PRICING = [
  {
    id: 'starter',
    name: 'Starter',
    price: '£370',
    priceValue: 370,
    period: '/month',
    volume: 3,
    volumeLabel: '3 walkthrough videos a month',
    featured: false,
    features: ['3 videos a month', 'Any size property — no floor-area limit', 'You send the photos, we animate them'],
    cta: 'Choose Starter',
  },
  {
    id: 'growth',
    name: 'Growth',
    price: '£900',
    priceValue: 900,
    period: '/month',
    volume: 10,
    volumeLabel: '10 walkthrough videos a month',
    featured: true,
    features: ['10 videos a month', 'Any size property — no floor-area limit', 'You send the photos, we animate them'],
    cta: 'Choose Growth',
  },
  {
    id: 'full',
    name: 'Full',
    price: '£1,850',
    priceValue: 1850,
    period: '/month',
    volume: 25,
    volumeLabel: '25 walkthrough videos a month, plus a property website',
    featured: false,
    features: [
      '25 videos a month',
      'Any size property — no floor-area limit',
      'One professional website for your property',
      'You send the photos, we animate them',
    ],
    cta: 'Choose Full',
  },
]

export const FOOTER = {
  blurb:
    'PROPERTYANIMATIONS turns property photos into animated walkthrough videos. You send the images; we send back the video.',
  // No contact details are listed anywhere on this site: none were supplied.
  // Add a real address/email/phone here and render them in Footer.jsx.
  columns: [
    {
      title: 'Site',
      links: [
        { label: 'Examples', href: '#portfolio' },
        { label: 'Property types', href: '#services' },
        { label: 'Why video', href: '#why-video' },
        { label: 'How it works', href: '#process' },
        { label: 'Pricing', href: '#pricing' },
      ],
    },
  ],
}
