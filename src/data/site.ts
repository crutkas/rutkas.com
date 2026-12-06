const clintSiteUrl = import.meta.env.DEV
  ? 'http://localhost:4322'
  : 'https://clint.rutkas.com';

export interface Destination {
  title: string;
  tag: string;
  accent: 'teal' | 'orange' | 'mustard';
  description: string;
  href: string;
  cta: string;
  external?: boolean;
  meta: string;
}

export const site = {
  title: 'Rutkas Design — Software, Craft & Family Projects',
  description:
    'The home of Rutkas Design and family projects from Seattle and the Cascades — software, woodworking, Pine & Prairie Cabin, and Clint Rutkas.',
  domain: 'www.rutkas.com',
  email: 'clint@rutkas.com',
  location: 'Seattle & Cle Elum, WA',
  clintUrl: clintSiteUrl,
  socials: [
    { label: 'GitHub', href: 'https://github.com/crutkas' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/clintrutkas' },
    { label: 'Bluesky', href: 'https://bsky.app/profile/clintrutkas.bsky.social' },
    { label: 'X / Twitter', href: 'https://x.com/clintrutkas' },
  ],
};

export const destinations: Destination[] = [
  {
    title: 'Clint Rutkas',
    tag: 'Portfolio',
    accent: 'teal',
    description:
      'Principal Product Manager Lead at Microsoft working on Windows developer tools — PowerToys, Windows Terminal, WSL, WinGet, Edit, Sudo, and SDKs.',
    href: clintSiteUrl,
    cta: 'Visit clint.rutkas.com',
    external: false,
    meta: 'clint.rutkas.com',
  },
  {
    title: 'Pine & Prairie Cabin',
    tag: 'Suncadia Retreat',
    accent: 'orange',
    description:
      'Our family cabin at 50 Harmony Court in Suncadia Resort, Cle Elum, Washington. Photo tour, amenities, local trail guide, and booking info.',
    href: 'https://pineandprairiecabin.com',
    cta: 'Visit pineandprairiecabin.com',
    external: true,
    meta: 'Cle Elum, WA',
  },
  {
    title: 'Open Source & Utilities',
    tag: 'Weekend Builds',
    accent: 'mustard',
    description:
      'Small Windows tools and experiments built for fun and scratch-your-own-itch utility — DesktopGrass, DevDrive, ScrollShot, IsoToUsb, and setup scripts.',
    href: 'https://github.com/crutkas',
    cta: 'Browse GitHub',
    external: true,
    meta: 'github.com/crutkas',
  },
];

export const craftNotes = [
  {
    title: 'Woodworking',
    detail: 'Furniture & shop builds in walnut and white oak.',
  },
  {
    title: 'Software & Tools',
    detail: 'Helping build the best software on Windows.',
  },
  {
    title: 'Pacific Northwest',
    detail: 'Split between Seattle and the Cascades.',
  },
];
