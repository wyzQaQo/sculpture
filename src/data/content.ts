export const sculptures = [
  {
    id: 'abstract-flow',
    name: 'Abstract Flow',
    category: 'abstract',
    description: 'Fluid organic forms that capture motion in polished stainless steel.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80',
    applications: ['Hotel Lobby', 'Corporate Plaza', 'Art Museum'],
    material: '304 Stainless Steel',
    finish: 'Mirror Polish',
    height: '3-8m',
  },
  {
    id: 'modern-spiral',
    name: 'Modern Spiral',
    category: 'modern_art',
    description: 'Dynamic spiral forms representing growth and evolution.',
    image: 'https://images.unsplash.com/photo-1566913491783-4dfb5c04b243?w=800&q=80',
    applications: ['Shopping Mall', 'University Campus', 'Public Park'],
    material: '316L Marine Grade',
    finish: 'Brushed Satin',
    height: '2-6m',
  },
  {
    id: 'city-beacon',
    name: 'City Beacon',
    category: 'landmark',
    description: 'Towering landmark sculptures that become city icons.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80',
    applications: ['City Square', 'Government Building', 'Cultural Center'],
    material: '304 Stainless Steel',
    finish: 'Mirror Polish',
    height: '8-20m',
  },
  {
    id: 'infinite-ring',
    name: 'Infinite Ring',
    category: 'ring',
    description: 'Perfect circular forms symbolizing unity and continuity.',
    image: 'https://images.unsplash.com/photo-1518546305927-5a4bbfe3a78a?w=800&q=80',
    applications: ['Roundabout', 'Park Entrance', 'Wedding Venue'],
    material: '316L Stainless Steel',
    finish: 'Mirror Polish',
    height: '4-12m',
  },
  {
    id: 'reflective-wave',
    name: 'Reflective Wave',
    category: 'mirror_polished',
    description: 'Wave-like forms with brilliant mirror finish reflecting surroundings.',
    image: 'https://images.unsplash.com/photo-1494145904049-0dca59b4bbad?w=800&q=80',
    applications: ['Waterfront', 'Hotel Pool Area', 'Garden'],
    material: '304 Stainless Steel',
    finish: 'Ultra Mirror Polish',
    height: '2-5m',
  },
  {
    id: 'community-sphere',
    name: 'Community Sphere',
    category: 'public_art',
    description: 'Large-scale spherical installations for community spaces.',
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&q=80',
    applications: ['Community Center', 'Transit Hub', 'Hospital'],
    material: '304 Stainless Steel',
    finish: 'Polished + Powder Coat',
    height: '3-10m',
  },
];

/**
 * Representative project profiles, not named client deliveries.
 *
 * Each entry describes a project type, scale, environment and programme the
 * workshop takes on. No entry names a real building, client, year, visitor
 * figure, award or press placement — those would be unverifiable claims, so
 * the profiles stay neutral on purpose. The ids are stable route slugs and are
 * kept as-is so existing case-study routes, sitemap entries and hreflang
 * alternates are unaffected.
 */
export const caseStudies = [
  {
    id: 'dubai-mall-installation',
    title: 'Mall Entrance Sculpture — 12 m Mirror-Polished Stainless Steel Abstract Form',
    location: 'Large retail concourse, hot-climate outdoor',
    client: 'Private real-estate developer, mall concourse',
    year: 'Representative',
    description: '12-metre abstract stainless steel sculpture at the main entrance of a large retail concourse, mirror polished on all visible faces and assembled in sections inside a live, fully occupied building.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1200&q=80',
    challenge: 'Extreme outdoor heat above 50 °C against a mirror finish that has to survive it, plus assembly entirely inside a mall that never closed.',
    result: 'Installation is sequenced over the normal opening hours of a live concourse, section by section, with mirror faces finished last once the structure is locked and aligned.',
  },
  {
    id: 'saudi-landmark-project',
    title: 'Transit Hub Public Art Series — 8 Connected Stainless Steel Sculptures',
    location: 'Multi-station metro network, outdoor platforms',
    client: 'Municipal transit authority, public tender',
    year: 'Representative',
    description: 'A series of eight interconnected stainless steel sculptures placed across the major stations of a metro network, each sized and specified for its own platform conditions.',
    image: 'https://images.unsplash.com/photo-1566913491783-4dfb5c04b243?w=1200&q=80',
    challenge: 'Design wind gusts up to 160 km/h, with each piece needing its own calculation and its own interface with different station architecture.',
    result: 'The eight pieces are delivered and installed across the network in phased, station-by-station windows agreed with the transit operator.',
  },
  {
    id: 'singapore-hotel-entrance',
    title: 'Waterfront Hotel Entrance Sculpture — Fluid Organic Stainless Steel Form',
    location: 'Coastal hotel waterfront, salt-laden air',
    client: 'Hotel group, private waterfront commission',
    year: 'Representative',
    description: 'Fluid organic stainless steel sculpture at a hotel entrance, reading the water feature in its mirror surface. 316L marine grade with an anti-corrosion system sized for permanent partial submersion.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1200&q=80',
    challenge: 'Permanent partial submersion in a water feature, in salt-laden coastal air, requiring 316L grade with a dedicated anti-corrosion system.',
    result: 'The piece is installed with the water feature running, so fixing and surface finishing are done in stages around the live water line.',
  },
  {
    id: 'london-corporate-plaza',
    title: 'Financial District Plaza Installation — Geometric Stainless Steel Sculpture',
    location: 'Urban financial-district plaza',
    client: 'Financial-district property owner',
    year: 'Representative',
    description: 'Geometric stainless steel sculpture forming a focal point in a financial-district plaza, delivered and installed inside a restricted-access urban site on a compressed weekend window.',
    image: 'https://images.unsplash.com/photo-1518546305927-5a4bbfe3a78a?w=1200&q=80',
    challenge: 'Restricted crane and truck access on a tight urban site, with lifting and sequencing negotiated against the operating hours of the building itself.',
    result: 'The installation runs over a single agreed weekend window to keep the plaza open to the public throughout.',
  },
];

export const processSteps = [
  { step: '01', title: 'Concept & Design', description: 'Collaborative design process translating your vision into detailed 3D models and engineering drawings.' },
  { step: '02', title: 'Structural Engineering', description: 'Wind load analysis, foundation design, and structural calculations for safety and longevity.' },
  { step: '03', title: 'Precision Fabrication', description: 'CNC cutting, welding by certified artisans, and precision forming in our 25,000 m² facility.' },
  { step: '04', title: 'Surface Finishing', description: 'Multi-stage polishing from rough grinding to mirror finish (< 0.1μm Ra surface roughness).' },
  { step: '05', title: 'Global Logistics', description: 'Custom crating, container loading, and worldwide shipping with full insurance coverage.' },
  { step: '06', title: 'On-Site Installation', description: 'Our engineering team travels to your site for professional installation and final alignment.' },
];

export const whyUsStats = [
  { value: '25,000', suffix: ' m²', label: 'Factory Area' },
  { value: '150', suffix: '+', label: 'Engineering Experts' },
  { value: '40', suffix: '+', label: 'Countries Served' },
  { value: '500', suffix: '+', label: 'Projects Completed' },
];

export const materials = [
  { name: '304 Stainless Steel', grade: 'AISI 304', properties: 'Excellent corrosion resistance, good formability, ideal for indoor and mild outdoor environments.', applications: 'Indoor sculptures, lobby installations, decorative pieces' },
  { name: '316L Marine Grade', grade: 'AISI 316L', properties: 'Superior corrosion resistance with molybdenum addition. Perfect for coastal and marine environments.', applications: 'Waterfront installations, coastal cities, partially submerged sculptures' },
  { name: 'Mirror Polish', grade: 'Ra 0.1μm', properties: 'Ultra-smooth surface achieving < 0.1μm surface roughness. Creates stunning light reflections.', applications: 'Landmark sculptures, luxury hotel entrances, high-end retail spaces' },
  { name: 'Brushed Satin', grade: '180-320 Grit', properties: 'Linear grain finish providing a sophisticated matte look. Hides fingerprints and minor scratches.', applications: 'Corporate lobbies, museum installations, high-touch public art' },
];

export const installationServices = [
  { title: 'Site Assessment', description: 'Comprehensive site survey including soil analysis, wind load calculations, and access route planning.' },
  { title: 'Foundation Engineering', description: 'Custom foundation design meeting local building codes with seismic considerations where applicable.' },
  { title: 'Crating & Shipping', description: 'Custom-engineered crates for ocean freight with climate monitoring and real-time GPS tracking.' },
  { title: 'On-Site Assembly', description: 'Experienced installation team with mobile cranes, scaffolding, and precision alignment equipment.' },
  { title: 'Post-Installation', description: 'Final inspection, protective coating application, and comprehensive maintenance documentation.' },
  { title: 'Ongoing Support', description: 'Annual inspection service, refinishing packages, and 24/7 engineering support for critical installations.' },
];
