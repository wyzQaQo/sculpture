import { absUrl, SITE_URL } from './seo';

/**
 * Per-page SEO payload: unique title/description/keywords + JSON-LD.
 *
 * Drives every [locale] page's generateMetadata. The title strings are the
 * primary-keyword-first titles agreed in G0 (metal sculpture 1600/mo,
 * stainless steel sculpture 480/mo, custom metal sculpture 110/mo,
 * outdoor 1000/mo, garden 1300/mo, public art 320/mo KD35).
 */
export type Slug =
  | ''
  | 'sculptures'
  | 'materials'
  | 'case-studies'
  | 'custom-design'
  | 'installation'
  | 'about'
  | 'contact'
  | 'blog';

export const PAGE_PATHS: Record<Slug, string> = {
  '': '',
  sculptures: '/sculptures',
  materials: '/materials',
  'case-studies': '/case-studies',
  'custom-design': '/custom-design',
  installation: '/installation',
  about: '/about',
  contact: '/contact',
  blog: '/blog',
};

export interface PageSeo {
  title: string;
  description: string;
  keywords: string;
}

const SEO: Record<Slug, PageSeo> = {
  '': {
    title: 'Stainless Steel Sculpture Manufacturer | Custom & Outdoor Sculptures',
    description:
      'ArtisanSteel engineers large-scale stainless steel sculptures for public art, hotels, and city landmarks. 304/316L/2205 grades, mirror Ra<0.1μm finishes, 6-step design-to-installation, installed in 40+ countries.',
    keywords:
      'stainless steel sculpture, stainless steel sculpture manufacturer, custom metal sculpture, outdoor sculpture, metal sculpture, public art sculpture, landscape sculpture, large scale stainless steel sculpture',
  },
  sculptures: {
    title: 'Metal Sculpture Collection | Stainless Steel & Custom Public Art',
    description:
      'Explore the metal sculpture collection: 6 stainless steel sculpture series with material grade, finish, height and application specs. Custom sizes, coastal 316L and 2205 duplex available.',
    keywords:
      'metal sculpture, stainless steel sculpture collection, abstract metal sculpture, ring sculpture, modern art sculpture, public art sculpture, sculpture series, custom metal sculpture',
  },
  materials: {
    title: 'Stainless Steel Sculpture Materials | 304 vs 316L vs 2205',
    description:
      'Sculpture materials compared: AISI 304, 316L marine grade and 2205 duplex steel, with thickness ranges, surface finish roughness (Ra<0.1μm mirror, 180–320 grit satin) and salt-spray performance.',
    keywords:
      'stainless steel sculpture materials, 304 vs 316L, 2205 duplex steel, mirror polish stainless steel, brushed satin finish, salt spray test, C5-M marine environment, steel grade sculpture',
  },
  'case-studies': {
    title: 'Public Art Sculpture Projects | Stainless Steel Landmark Installations',
    description:
      'Public art sculpture projects as representative profiles: a 12 m mall entrance piece, an 8-piece transit hub series, a coastal hotel waterfront and an urban financial-district plaza. Scale, material, wind load, schedule and site type for each.',
    keywords:
      'public art sculpture, public art project, landmark sculpture, city sculpture, municipal art procurement, large scale sculpture installation, public art series',
  },
  'custom-design': {
    title: 'Custom Metal Sculpture Design & Fabrication | 6-Step Process',
    description:
      'Custom metal sculpture from concept to installation: 6-step process, quote inputs, wind load and foundation engineering, CNC fabrication, mirror finishing, worldwide delivery. 6–12 week lead time.',
    keywords:
      'custom metal sculpture, custom stainless steel sculpture, bespoke sculpture, made to order sculpture, custom public art, sculpture design service, turnkey sculpture project',
  },
  installation: {
    title: 'Sculpture Installation Engineering | Wind Load & Foundation',
    description:
      'Outdoor sculpture installation and metal sculpture installation services: site assessment, anchoring and foundation design to local building code, wind load calculation, crane lift, acceptance. On-site teams in 40+ countries.',
    keywords:
      'sculpture installation, sculpture foundation, wind load calculation, outdoor sculpture engineering, sculpture site assessment, heavy lift installation, sculpture maintenance plan, outdoor sculpture installation, metal sculpture installation',
  },
  about: {
    title: 'About Us | Stainless Steel Sculpture Factory & Engineering Team',
    description:
      'ArtisanSteel: 25,000 m² stainless steel sculpture factory, 150+ engineers, ISO 9001 / CE / BV certified, 500+ projects delivered to 40+ countries. Capability, equipment, QC and certifications.',
    keywords:
      'stainless steel sculpture factory, sculpture manufacturer about, sculpture engineering team, ISO 9001 sculpture, CE certified sculpture, sculpture factory tour, sculpture quality control',
  },
  contact: {
    title: 'Contact | Stainless Steel Sculpture Quote & Consultation',
    description:
      'Request a stainless steel sculpture quote: send dimensions, grade, environment and timeline. Response within 24 hours by email or phone from our export team.',
    keywords:
      'stainless steel sculpture quote, metal sculpture price, sculpture manufacturer contact, custom sculpture quotation, sculpture consultation, request a quote',
  },
  blog: {
    title: 'Stainless Steel Sculpture Blog | Guides, Materials & Engineering',
    description:
      'Guides on stainless steel sculpture: material grades, mirror finishes, wind load engineering, installation, maintenance and custom design decisions for public art projects.',
    keywords:
      'stainless steel sculpture blog, sculpture guide, metal sculpture engineering, sculpture material guide, public art installation guide, sculpture maintenance',
  },
};

export function getSeo(slug: Slug): PageSeo {
  return SEO[slug];
}

/** Real-world answers, mirrored verbatim in SeoContent so JSON-LD stays honest. */
const CUSTOM_FAQ: Array<[string, string]> = [
  [
    'What do you need for a quote?',
    'Dimensions, material grade, site environment (indoor/outdoor/coastal), target budget, and delivery timeline.',
  ],
  [
    'What is the typical lead time?',
    '6–12 weeks for design and fabrication depending on scale, plus shipping.',
  ],
  [
    'Do you handle wind load and foundation?',
    'Yes. Our structural engineers calculate wind load and design the foundation to local building codes, with seismic checks where applicable.',
  ],
  [
    'How is the sculpture maintained?',
    'Annual cleaning with mild detergent, occasional passivation, and refinishing for mirror surfaces.',
  ],
  [
    'Is there a minimum order?',
    'No hard minimum. Most commissions start from a single landmark piece.',
  ],
];

const MATERIAL_FAQ: Array<[string, string]> = [
  [
    'Which grade should I choose, 304 or 316L?',
    'Use AISI 304 indoors and in mild climates. For coastal, marine or salt-laden air use 316L, whose molybdenum addition resists chloride pitting.',
  ],
  [
    'How thick should the steel be?',
    'Typically 2–4 mm for cladding panels, 3–6 mm for structural tube, and 8 mm or more for base plates on large outdoor pieces.',
  ],
  [
    'How durable is the mirror finish?',
    'Ultra-mirror reaches Ra<0.1μm and is passivated before shipping; a clear protective lacquer is available for high-touch public art.',
  ],
  [
    'Do you test for salt spray?',
    'Yes. 316L passes 480 h neutral salt spray without red rust, and mill test certificates are supplied with every order.',
  ],
  [
    'Are welds visible on a mirror sculpture?',
    'Welds are ground flush at the root and hand-polished on mirror sections, so they are not visible under normal lighting.',
  ],
];

export function getJsonLd(slug: Slug, locale: string): Record<string, unknown>[] {
  const base = absUrl(locale, PAGE_PATHS[slug]);

  switch (slug) {
    case '':
      return [
        {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Stainless Steel Sculpture Manufacturer | Custom & Outdoor Sculptures',
          url: base,
          description: SEO[''].description,
          inLanguage: locale,
          about: { '@type': 'Organization', name: 'ArtisanSteel', url: SITE_URL },
        },
      ];

    case 'sculptures':
      return [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Metal Sculpture Collection | Stainless Steel & Custom Public Art',
          url: base,
          description: SEO.sculptures.description,
          inLanguage: locale,
          isPartOf: { '@type': 'WebSite', url: SITE_URL },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Stainless Steel Sculpture Series',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Abstract Flow', url: base, description: '304 stainless steel, mirror polish, 3–8 m, hotel lobby / corporate plaza' },
            { '@type': 'ListItem', position: 2, name: 'Modern Spiral', url: base, description: '316L marine grade, brushed satin, 2–6 m, mall / campus / park' },
            { '@type': 'ListItem', position: 3, name: 'City Beacon', url: base, description: '304 stainless steel, mirror polish, 8–20 m, city square / cultural center' },
            { '@type': 'ListItem', position: 4, name: 'Infinite Ring', url: base, description: '316L stainless steel, mirror polish, 4–12 m, roundabout / entrance' },
            { '@type': 'ListItem', position: 5, name: 'Reflective Wave', url: base, description: '304 stainless steel, ultra mirror polish, 2–5 m, waterfront / garden' },
            { '@type': 'ListItem', position: 6, name: 'Community Sphere', url: base, description: '304 stainless steel, polished + powder coat, 3–10 m, community centre / transit hub' },
          ],
        },
      ];

    case 'materials':
      return [
        {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Sculpture Materials & Surface Finishes',
          url: base,
          description: SEO.materials.description,
          inLanguage: locale,
          about: ['AISI 304', 'AISI 316L', '2205 duplex stainless steel', 'mirror polish', 'brushed satin finish'],
          publisher: { '@type': 'Organization', name: 'ArtisanSteel', url: SITE_URL },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: MATERIAL_FAQ.map(([q, a]) => ({
            '@type': 'Question',
            name: q,
            acceptedAnswer: { '@type': 'Answer', text: a },
          })),
        },
      ];

    case 'case-studies':
      return [
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Public Art Sculpture Projects | Landmark Installations Worldwide',
          url: base,
          description: SEO['case-studies'].description,
          inLanguage: locale,
          isPartOf: { '@type': 'WebSite', url: SITE_URL },
        },
        {
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Public Art Sculpture Projects',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Mall Entrance Sculpture — 12 m Mirror-Polished Stainless Steel Abstract Form', url: absUrl(locale, '/case-studies/dubai-mall-installation') },
            { '@type': 'ListItem', position: 2, name: 'Transit Hub Public Art Series — 8 Connected Stainless Steel Sculptures', url: absUrl(locale, '/case-studies/saudi-landmark-project') },
            { '@type': 'ListItem', position: 3, name: 'Waterfront Hotel Entrance Sculpture — Fluid Organic Stainless Steel Form', url: absUrl(locale, '/case-studies/singapore-hotel-entrance') },
            { '@type': 'ListItem', position: 4, name: 'Financial District Plaza Installation — Geometric Stainless Steel Sculpture', url: absUrl(locale, '/case-studies/london-corporate-plaza') },
          ],
        },
      ];

    case 'custom-design':
      return [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Custom Metal Sculpture Design & Fabrication',
          url: base,
          serviceType: 'Bespoke stainless steel sculpture design, engineering and fabrication',
          provider: { '@type': 'Organization', name: 'ArtisanSteel', url: SITE_URL },
          areaServed: 'Worldwide',
          description: SEO['custom-design'].description,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: CUSTOM_FAQ.map(([q, a]) => ({
            '@type': 'Question',
            name: q,
            acceptedAnswer: { '@type': 'Answer', text: a },
          })),
        },
      ];

    case 'installation':
      return [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Sculpture Installation & Structural Engineering',
          url: base,
          serviceType: 'Site assessment, wind load calculation, foundation design, lifting and acceptance for outdoor sculptures',
          provider: { '@type': 'Organization', name: 'ArtisanSteel', url: SITE_URL },
          areaServed: 'Worldwide',
          description: SEO.installation.description,
        },
      ];

    case 'about':
      return [
        {
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About Us | Stainless Steel Sculpture Factory & Engineering Team',
          url: base,
          description: SEO.about.description,
          inLanguage: locale,
          about: {
            '@type': 'Organization',
            name: 'ArtisanSteel',
            url: SITE_URL,
            numberOfEmployees: 150,
            foundingDate: '2003',
            address: { '@type': 'PostalAddress', addressLocality: 'Foshan', addressRegion: 'Guangdong', addressCountry: 'CN' },
            knowsAbout: ['stainless steel sculpture', 'public art engineering', 'mirror polishing', 'wind load calculation'],
          },
        },
      ];

    case 'contact':
      return [
        {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact | Stainless Steel Sculpture Quote & Consultation',
          url: base,
          description: SEO.contact.description,
          inLanguage: locale,
        },
        {
          '@context': 'https://schema.org',
          '@type': 'ContactPoint',
          contactType: 'sales',
          name: 'ArtisanSteel Export Desk',
          email: 'info@artisansteel.com',
          telephone: '+86 138 0000 0000',
          availableLanguage: ['English', 'Arabic', 'Spanish', 'French'],
          areaServed: 'Worldwide',
        },
      ];

    default:
      return [];
  }
}