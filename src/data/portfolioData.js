/**
 * ============================================================================
 * DAT NGUYEN — PORTFOLIO DATA
 * ============================================================================
 * Edit this file to easily add, update, reorder, or replace portfolio videos,
 * services, pricing packages, and contact information.
 */

export const CREATOR = {
  name: 'DAT NGUYEN',
  displayName: 'Dat Nguyen',
  title: 'Independent AI Video Creator',
  subheading: 'AI VIDEO CREATOR',
  label: 'INDEPENDENT CREATIVE / VIETNAM',
  tagline: 'Visual Stories, Without Limits.',
  location: 'Vietnam',
  whatsappDisplay: '+84 706191487',
  whatsappNumber: '84706191487',
  whatsappUrl: 'https://wa.me/84706191487',
  facebookUrl: 'https://web.facebook.com/danieliiicrypto/',
  facebookDisplay: 'web.facebook.com/danieliiicrypto',
};

export const ASSETS = {
  heroStill: '/assets/hero-still.jpg',
  demo01Video: '/videos/demo-01.mp4',
  demo02Video: '/videos/demo-02.mp4',
  demo03Video: '/videos/demo-03.mp4',
  aboutStudioStill: '/assets/about-studio-still.jpg',
};

export const NAV_LINKS = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'approach', label: 'Approach' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'about', label: 'About' },
];

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Commercial & Advertising',
  'Business & Branding',
  'Travel & Tourism',
  'Cinematic & Storytelling',
  'Gaming & Entertainment',
  'AI Characters & UGC',
  'Social Media Content',
];

/**
 * PORTFOLIO ITEMS
 * ----------------------------------------------------------------------------
 * - Set `isPlaceholder: false` and supply `videoSrc` (local MP4 in /public/videos/)
 *   and/or `videoUrl` (external Facebook/YouTube/Vimeo link) to publish a video.
 * - `orientation`: 'vertical' (9:16) or 'landscape' (16:9).
 * - `layout` controls the asymmetric editorial rhythm in SelectedWork.jsx.
 */
export const PORTFOLIO_ITEMS = [
  {
    id: 'demo-01',
    index: '01',
    isPlaceholder: false,
    title: 'AI Commercial Film — Demonstration 01',
    category: 'Commercial & Advertising',
    categories: [
      'Commercial & Advertising',
      'Business & Branding',
      'Cinematic & Storytelling',
      'Gaming & Entertainment',
    ],
    format: 'Vertical Cinema · 9:16 · 2:00',
    orientation: 'vertical',
    description:
      'High-impact AI commercial storytelling combining large-scale urban VFX, dramatic character acting, and rhythmic pacing into a focused brand reveal.',
    videoSrc: ASSETS.demo01Video,
    videoUrl: 'https://www.facebook.com/reel/1094027660065762',
    platformLabel: 'Facebook Reel',
    layout: 'vertical-lead',
  },
  {
    id: 'demo-02',
    index: '02',
    isPlaceholder: false,
    title: 'Nocturnal Action Reel — Demonstration 02',
    category: 'Cinematic & Storytelling',
    categories: [
      'Cinematic & Storytelling',
      'Social Media Content',
      'AI Characters & UGC',
      'Gaming & Entertainment',
    ],
    format: 'Vertical Reel · 9:16 · 0:25',
    orientation: 'vertical',
    description:
      'Short-form nocturnal action sequence showcasing high-contrast street lighting, pyrotechnics, character presence, and sharp mobile-first editing.',
    videoSrc: ASSETS.demo02Video,
    videoUrl: 'https://www.facebook.com/share/r/1E58FDru2e/',
    platformLabel: 'Facebook Reel',
    layout: 'vertical-offset',
  },
  {
    id: 'demo-03',
    index: '03',
    isPlaceholder: false,
    title: 'Sci-Fi Chase Commercial — Demonstration 03',
    category: 'Gaming & Entertainment',
    categories: [
      'Gaming & Entertainment',
      'Commercial & Advertising',
      'Cinematic & Storytelling',
      'Business & Branding',
      'AI Characters & UGC',
    ],
    format: 'Vertical Cinema · 9:16 · 1:02',
    orientation: 'vertical',
    description:
      'Desert highway pursuit and sci-fi thriller narrative blending creature VFX, suspenseful scene transitions, and consistent character performance.',
    videoSrc: ASSETS.demo03Video,
    videoUrl: 'https://www.facebook.com/share/r/1A9pNb1jaS/',
    platformLabel: 'Facebook Reel',
    layout: 'vertical-feature-lower',
  },
  {
    id: 'placeholder-04',
    index: '04',
    isPlaceholder: true,
    title: 'Reserved Slot — Travel & Destination Film',
    category: 'Travel & Tourism',
    categories: ['Travel & Tourism', 'Cinematic & Storytelling'],
    format: 'Placeholder · Ready to Replace',
    orientation: 'landscape',
    description:
      'Placeholder entry reserved for atmospheric travel visuals, hospitality reels, and destination storytelling. Replace directly in src/data/portfolioData.js.',
    videoSrc: null,
    videoUrl: null,
    layout: 'editorial-side-slot',
  },
  {
    id: 'placeholder-05',
    index: '05',
    isPlaceholder: true,
    title: 'Reserved Slot — AI Characters & Social UGC',
    category: 'AI Characters & UGC',
    categories: ['AI Characters & UGC', 'Social Media Content', 'Business & Branding'],
    format: 'Placeholder · Ready to Replace',
    orientation: 'landscape',
    description:
      'Placeholder entry reserved for virtual presenters, consistent AI personas, and short-form social campaigns.',
    videoSrc: null,
    videoUrl: null,
    layout: 'editorial-full',
  },
];

export const SERVICES = [
  {
    number: '01',
    title: 'Commercial Films',
    category: 'Commercial & Advertising',
    description:
      'Concept-driven ad spots designed to capture attention, clarify the offer, and give campaigns a distinct visual signature.',
    formats: '16:9 · 9:16 · Ad Cuts',
  },
  {
    number: '02',
    title: 'Brand & Product Videos',
    category: 'Business & Branding',
    description:
      'Focused visual pieces that present products, services, and brand identity with restraint, clarity, and contemporary polish.',
    formats: 'Launch Films · Product Showcases',
  },
  {
    number: '03',
    title: 'Cinematic Storytelling',
    category: 'Cinematic & Storytelling',
    description:
      'Atmospheric short narratives, concept teasers, and mood pieces built around lighting, framing, and emotional rhythm.',
    formats: 'Concept Trailers · Short Films',
  },
  {
    number: '04',
    title: 'Travel & Destination Films',
    category: 'Travel & Tourism',
    description:
      'Evocative landscape studies and hospitality visuals that convey a sense of place, light, and quiet immersion.',
    formats: 'Destination Teasers · Mood Reels',
  },
  {
    number: '05',
    title: 'AI Characters & UGC',
    category: 'AI Characters & UGC',
    description:
      'Consistent virtual personas, visual presenters, and creator-style clips tailored for campaigns, explainers, and digital series.',
    formats: 'Virtual Talent · UGC Spots',
  },
  {
    number: '06',
    title: 'Social Media Content',
    category: 'Social Media Content',
    description:
      'Short-form vertical videos crafted for natural pacing and retention across Reels, Shorts, and modern social feeds.',
    formats: 'Vertical 9:16 · Content Batches',
  },
];

export const APPROACH_PILLARS = [
  {
    number: '01',
    title: 'Begin with the idea',
    body: 'Before a single frame is generated, every project starts with a clear concept, audience intention, and tonal reference.',
  },
  {
    number: '02',
    title: 'Direct the frame',
    body: 'Composition, light, color balance, and pacing are treated with the same discipline as traditional visual direction—never left to randomness.',
  },
  {
    number: '03',
    title: 'Serve the story',
    body: 'AI expands what a solo creator can visualize quickly and flexibly, while taste, editing, and storytelling remain entirely human.',
  },
];

export const PRICING_PACKAGES = [
  {
    id: 'starter',
    index: '01',
    name: 'STARTER',
    price: '$25',
    duration: '15–30 second video.',
    note: 'Single concept, clean pacing, formatted for 16:9 or 9:16 delivery.',
  },
  {
    id: 'standard',
    index: '02',
    name: 'STANDARD',
    price: '$45',
    duration: '30–60 second video.',
    note: 'Multi-scene visual direction, refined transitions, and cohesive color tone.',
  },
  {
    id: 'premium',
    index: '03',
    name: 'PREMIUM',
    price: '$75',
    duration: '60–90 second video.',
    note: 'Extended storytelling, bespoke art direction, and detailed scene continuity.',
  },
  {
    id: 'monthly',
    index: '04',
    name: 'MONTHLY CONTENT',
    price: '$180',
    duration: '5 short promotional videos.',
    note: 'Consistent visual identity and steady delivery for active brands and channels.',
  },
];

export const ABOUT_FACTS = [
  { label: 'Based in', value: 'Vietnam' },
  { label: 'Collaboration', value: 'Worldwide · Remote' },
  { label: 'Disciplines', value: 'Commercial, Narrative, Travel, Social' },
  { label: 'Production', value: 'Concept to Final Cut' },
];
