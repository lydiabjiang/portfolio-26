// All site copy lives here — edit this file to update the portfolio.
// Anything marked TODO is placeholder content to swap for your own.

export const site = {
  name: 'Lydia Jiang',
  initials: 'LJ',
  role: 'Product Designer',
  linkedin: 'https://www.linkedin.com/in/lydjiang/',
}

export const nav = [
  { label: 'Work', href: '/#work' },
  { label: 'Approach', href: '/#approach' },
  { label: 'Prototypes', href: '/#prototypes' },
  // The Art page (/art) isn't linked yet. To add it: { label: 'Art', href: '/art' }
]

export const hero = {
  eyebrow: ['Product designer', 'UX/UI & prototyping'],
  // Wrap a word or phrase in *asterisks* to make it blur into focus on load and blur around the cursor on hover
  // (and, in the hero, the blue-to-purple gradient).
  lines: ['I design *clear solutions*', 'for complex spaces.'],
  intro:
    "I'm Lydia, a product designer based in the San Francisco Bay Area.",
}

export const marquee = [
  'End-to-end product design',
  'Vibe coded & Figma prototypes',
  'User-driven designs',
  'High technical ability',
  'Organizing cross-functional teams',
  'Working with design systems',
]

// Projects and their case studies live in src/projects.js

export const principles = [
  {
    title: 'I start by defining the problem',
    body: "I define why the project exists, who the users are, and what problems - user and business - we're solving.",
  },
  {
    title: 'Prototyping as early design',
    body: 'I jump into prototyping early - whether through vibe coding or clickable Figma prototypes.',
  },
  {
    title: 'Deliver comprehensive specs',
    body: 'I deliver design specs with a logical design system, with all user flows taken into account.',
  },
  {
    title: 'Execute with cross-functional teams',
    body: 'I work with product managers, engineers, and other roles like marketing to deliver a working product.',
  },
]

export const prototypes = {
  voicepal: {
    eyebrow: 'VoicePal 语伴',
    title: ['Step inside.', 'Start talking.'],
    body: 'Learn Mandarin by living it. Order a coffee, haggle for tangerines or sit down to hotpot, and talk your way through with someone who talks back.',
    status: 'Coming soon', // shown until there is an href
    cta: 'Try the prototype',
    href: 'https://voicepal.lydiajiang.dev', // its own app and Vercel project. null shows the status instead
    // The lines are the characters' real openers. If you change the Chinese, also update
    // the text= list of the Noto Serif SC font in index.html.
    scenes: [
      {
        id: 'cafe',
        name: 'The Café',
        portrait: '/voicepal/cafe.jpg',
        plant: '/voicepal/coffee.webp',
        zh: '您想喝点儿什么？',
        pinyin: 'Nín xiǎng hē diǎnr shénme?',
        en: 'What would you like to drink?',
      },
      {
        id: 'market',
        name: 'The Market',
        portrait: '/voicepal/market.jpg',
        plant: '/voicepal/tangerines.webp',
        zh: '要不要尝尝？',
        pinyin: 'Yào bu yào chángchang?',
        en: 'Want to try one?',
      },
      {
        id: 'hotpot',
        name: 'Hotpot Night',
        portrait: '/voicepal/hotpot.jpg',
        plant: '/voicepal/chilli.webp',
        zh: '请问几位？',
        pinyin: 'Qǐngwèn jǐ wèi?',
        en: 'How many of you are there?',
      },
    ],
  },
}
