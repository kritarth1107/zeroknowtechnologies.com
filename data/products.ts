export type ProductStatus = 'live' | 'sunset' | 'upcoming';

export type Product = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  status: ProductStatus;
  /** Public site. Omit when there is nowhere honest to send someone. */
  href?: string;
  /** Opens off this site. */
  external?: boolean;
  logo?: string;
  /** Wordmarks sit on a light plate. Icons are already square marks. */
  logoFrame?: 'wordmark' | 'icon';
  /** Shown when there is no logo file. */
  mark?: string;
  linkLabel: string;
};

/**
 * Studio portfolio. Adding a future product is one entry in this list.
 * Copy is taken from each product's own site. Do not add metrics here.
 */
export const products: Product[] = [
  {
    id: 'mahajaan',
    name: 'Mahajaan',
    tagline: 'AI-powered retail ERP for Indian shops',
    description:
      'GST billing, stock, and party khata in one dashboard, with an assistant you can ask in Hindi or English. For kirana, electronics, and wholesale counters. In early access.',
    category: 'Retail',
    status: 'live',
    href: 'https://mahajaan.com',
    external: true,
    logo: '/products/mahajaan.svg',
    logoFrame: 'wordmark',
    linkLabel: 'Visit Mahajaan',
  },
  {
    id: 'bhoo',
    name: 'Bhoo',
    tagline: 'Fast land plot map viewer',
    description:
      'Unofficial mirror of public land plot maps. Pick a district, tehsil, and village to view the cadastral map. The viewer lists Chhattisgarh districts. For viewing only — not a legal document.',
    category: 'Land maps',
    status: 'live',
    href: 'https://bhoo.co.in',
    external: true,
    logo: '/products/bhoo.svg',
    logoFrame: 'icon',
    linkLabel: 'Visit Bhoo',
  },
  {
    id: 'doqseal',
    name: 'DoqSeal',
    tagline: 'A past product. Shut down.',
    description:
      'An earlier Zeroknow product. DoqSeal has been shut down and will not be revived. The public site is no longer available.',
    category: 'Past work',
    status: 'sunset',
    href: 'https://doqseal.com',
    external: true,
    mark: 'DS',
    linkLabel: 'Former site',
  },
  {
    id: 'next',
    name: 'More coming',
    tagline: 'What we are building next',
    description:
      'Further products are in progress. Nothing public to announce yet. If you want to talk about what should exist, write to us.',
    category: 'Studio',
    status: 'upcoming',
    href: '#contact',
    mark: '+',
    linkLabel: 'Write to us',
  },
];

export const tickerItems = [
  'Product studio',
  'Privacy-first software',
  'Built in India',
  ...products.map((product) =>
    product.status === 'sunset' ? `${product.name} · sunset` : product.name,
  ),
];

export function statusLabel(status: ProductStatus): string {
  if (status === 'live') return 'Live';
  if (status === 'sunset') return 'Sunset';
  return 'Soon';
}
