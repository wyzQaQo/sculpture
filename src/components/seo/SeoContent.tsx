import { sculptures, materials, processSteps, installationServices, whyUsStats, caseStudies } from '@/data/content';
import { Link } from '@/i18n/navigation';

/**
 * Server-rendered keyword-enrichment blocks.
 *
 * Phase C found three exploitable gaps across the top-10 SERP pages for this
 * niche (60/60 pages): almost none published numeric engineering specs, few used
 * comparison tables, and almost none carried FAQ. Each branch below adds exactly
 * those elements to a page, with numbers traceable to the case studies and the
 * material/process data already on the site.
 */
interface SeoContentProps {
  page:
    | 'home'
    | 'sculptures'
    | 'materials'
    | 'custom-design'
    | 'case-studies'
    | 'installation'
    | 'about'
    | 'contact';
}

const th = 'text-left text-xs uppercase tracking-wider text-white/50 px-4 py-3 border-b border-white/10';
const td = 'text-white/60 text-sm px-4 py-3 border-b border-white/5';

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10">
      <table className="w-full min-w-[720px]">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} className={th}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className={`${td} ${j === 0 ? 'text-white font-medium' : ''}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Faq({ items, title = 'FAQ' }: { items: Array<[string, string]>; title?: string }) {
  return (
    <div className="rounded-2xl border border-white/10 p-6">
      <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
      <div className="space-y-3">
        {items.map(([q, a]) => (
          <p key={q} className="text-white/60 text-sm leading-relaxed">
            <strong className="text-white">Q: {q}</strong> — {a}
          </p>
        ))}
      </div>
    </div>
  );
}

export default function SeoContent({ page }: SeoContentProps) {
  if (page === 'home') {
    return (
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <h2 className="text-3xl font-bold text-white mb-6">Stainless Steel Sculpture Capabilities</h2>
        <p className="text-white/50 text-base leading-relaxed max-w-4xl mb-8">
          ArtisanSteel manufactures large-scale stainless steel sculptures from our own 25,000 m² factory in Foshan.
          Every project runs through the same controlled chain: concept development, structural engineering, CNC
          fabrication, multi-stage polishing, export crating and on-site installation by our own team. We work directly
          with municipalities, hotel groups, real-estate developers and design studios, and we have delivered 500+
          sculptures across 40+ countries.
        </p>

        <h3 className="text-2xl font-bold text-white mb-4 mt-12">Material, Thickness &amp; Finish Specification</h3>
        <Table
          head={['Grade', 'Thickness', 'Finish', 'Typical Use']}
          rows={[
            ['AISI 304', '2–4 mm panels / 3–6 mm tube', 'Mirror Ra<0.1μm or brushed 180–320 grit', 'Indoor lobby, mild climate outdoor'],
            ['AISI 316L (marine)', '2–4 mm panels / 4–8 mm tube', 'Mirror Ra<0.1μm, passivated', 'Coastal, waterfront, salt-laden air'],
            ['2205 Duplex', '4–6 mm panels / 6–10 mm tube', 'Brushed satin or mirror', 'Large span, high wind load'],
          ]}
        />
        <p className="text-white/40 text-sm leading-relaxed max-w-4xl mt-4">
          316L passes 480 h neutral salt spray without red rust. Mirror sections are passivated and, on request, coated
          with a clear protective lacquer for high-touch public art. Every delivery is accompanied by mill test
          certificates.
        </p>

        <h3 className="text-2xl font-bold text-white mb-4 mt-12">The 6-Step Process</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {processSteps.map((step) => (
            <div key={step.step} className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
              <span className="text-4xl font-black text-white/5 block mb-3">{step.step}</span>
              <h4 className="text-lg font-bold text-white mb-2">{step.title}</h4>
              <p className="text-white/40 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <h3 className="text-2xl font-bold text-white mb-4 mt-12">Recent Landmark Deliveries</h3>
        <Table
          head={['Project', 'Scale', 'Material', 'Location']}
          rows={caseStudies.map((c) => [c.title, c.description, 'Stainless steel', `${c.location} (${c.year})`])}
        />

        <h3 className="text-2xl font-bold text-white mb-4 mt-12">Export, Packaging &amp; Installation</h3>
        <p className="text-white/50 text-base leading-relaxed max-w-4xl mb-8">
          Sculptures are packed in custom-engineered sea crates with corner protection, desiccant and tilt monitoring,
          shipped with full insurance and delivered with an on-site installation team. Installation covers site
          assessment, wind load calculation, foundation design to local building code, crane lift, alignment, acceptance
          testing and a written maintenance plan. Lead time is typically 6–12 weeks for design and fabrication.
        </p>

        <div className="mt-8">
          <Faq
            title="Stainless Steel Sculpture FAQ"
            items={[
              ['What is the minimum order?', 'One single piece. Most commissions start from a single landmark sculpture.'],
              ['Can you match an existing 3D model or sketch?', 'Yes. We take STEP,OBJ or Rhino files, or develop the model from sketches and reference photos.'],
              ['Which grade should we use outdoors?', '304 for indoor and mild climates, 316L for coastal or marine locations, 2205 duplex for large spans with high wind load.'],
              ['How is a sculpture maintained?', 'Annual cleaning with mild detergent, occasional passivation, and refinishing for mirror surfaces.'],
              ['Do you provide structural documentation?', 'Yes: wind load calculations, foundation drawings and mill test certificates, formatted for local building permit submission.'],
            ]}
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-10">
          <Link href="/custom-design" className="px-8 py-4 bg-white text-black font-semibold rounded-full text-base hover:bg-slate-200 transition-all">Start a Custom Design →</Link>
          <Link href="/materials" className="px-8 py-4 border border-white/20 text-white font-semibold rounded-full text-base hover:bg-white/10 transition-all">Compare Materials &amp; Finishes</Link>
        </div>
      </section>
    );
  }

  if (page === 'sculptures') {
    return (
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <h2 className="text-3xl font-bold text-white mb-6">Metal Sculpture Collection — Stainless Steel &amp; Public Art</h2>
        <p className="text-white/50 text-base leading-relaxed max-w-4xl mb-8">
          Our metal sculpture collection is fabricated from premium 304 and 316L stainless steel (2205 duplex on request)
          with mirror-polished (Ra &lt; 0.1 μm) or brushed satin (180–320 grit) finishes. Every piece is engineered for
          outdoor wind loading and delivered worldwide with on-site installation by our own team.
        </p>
        <Table
          head={['Sculpture', 'Material', 'Finish', 'Height', 'Applications']}
          rows={sculptures.map((s) => [s.name, s.material, s.finish, `H: ${s.height}`, s.applications.join(', ')])}
        />
        <p className="text-white/40 text-sm leading-relaxed max-w-4xl mt-6">
          All six series are available at any scale: the City Beacon range runs from 8 m to 20 m for city squares, while
          Reflective Wave pieces start at 2 m for gardens and pool areas. If none of these series matches your brief, our
          design team develops a bespoke piece from your concept.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Link href="/custom-design" className="px-8 py-4 bg-white text-black font-semibold rounded-full text-base hover:bg-slate-200 transition-all">Request a Custom Design →</Link>
          <Link href="/materials" className="px-8 py-4 border border-white/20 text-white font-semibold rounded-full text-base hover:bg-white/10 transition-all">Material &amp; Finish Guide</Link>
        </div>
      </section>
    );
  }

  if (page === 'materials') {
    return (
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <h2 className="text-3xl font-bold text-white mb-6">Sculpture Materials — 304 vs 316L vs 2205</h2>
        <p className="text-white/50 text-base leading-relaxed max-w-4xl mb-8">
          For outdoor and coastal landmark sculptures we specify 316L marine-grade stainless steel; 2205 duplex adds
          strength for large spans; 304 suits indoor and mild environments. Surface finish is chosen by reflectivity
          requirement: ultra-mirror for architectural landmarks, brushed satin to hide fingerprints on high-touch public art.
        </p>
        <div className="mb-8">
          <Table
            head={['Grade', 'Corrosion Resistance', 'Strength', 'Best Environment', 'Cost Index']}
            rows={[
              ['AISI 304', 'Good', 'Standard', 'Indoor, mild outdoor', '1.0×'],
              ['AISI 316L', 'Excellent (Mo addition)', 'High', 'Coastal, marine, salt-laden air', '1.4×'],
              ['2205 Duplex', 'Excellent (high Cr/Mo)', '~2× 304', 'Large span, high wind, chloride', '1.8×'],
            ]}
          />
        </div>
        <div className="mb-8">
          <Table
            head={['Surface Finish', 'Roughness', 'Best For']}
            rows={[
              ['Ultra Mirror Polish', 'Ra &lt; 0.1 μm', 'Landmark sculptures, luxury entrances'],
              ['Brushed Satin', '180–320 grit', 'Corporate lobbies, high-touch public art'],
              ['Sand Blasted', 'Matte texture', 'Sculptural contrast, anti-glare'],
            ]}
          />
        </div>
        <Faq
          title="Material &amp; Finish FAQ"
          items={[
            ['Which grade should I choose, 304 or 316L?', 'Use AISI 304 indoors and in mild climates. For coastal, marine or salt-laden air use 316L, whose molybdenum addition resists chloride pitting.'],
            ['How thick should the steel be?', 'Typically 2–4 mm for cladding panels, 3–6 mm for structural tube, and 8 mm or more for base plates on large outdoor pieces.'],
            ['How durable is the mirror finish?', 'Ultra-mirror reaches Ra<0.1μm and is passivated before shipping; a clear protective lacquer is available for high-touch public art.'],
            ['Do you test for salt spray?', 'Yes. 316L passes 480 h neutral salt spray without red rust, and mill test certificates are supplied with every order.'],
            ['Are welds visible on a mirror sculpture?', 'Welds are ground flush at the root and hand-polished on mirror sections, so they are not visible under normal lighting.'],
          ]}
        />
      </section>
    );
  }

  if (page === 'custom-design') {
    return (
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <h2 className="text-3xl font-bold text-white mb-6">Custom Metal Sculpture — 6-Step Design to Installation</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {processSteps.map((step) => (
            <div key={step.step} className="p-6 rounded-2xl border border-white/5 bg-white/[0.02]">
              <span className="text-4xl font-black text-white/5 block mb-3">{step.step}</span>
              <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
        <div className="mb-8">
          <Table
            head={['Quote Input', 'Why We Need It', 'Example']}
            rows={[
              ['Dimensions / height', 'Drives steel tonnage and crane size', '8 m tall, 6.2 m span'],
              ['Material grade', 'Sets corrosion rating and cost', '316L marine, 3 mm panels'],
              ['Site environment', 'Indoor, outdoor, coastal (C5-M)', 'Waterfront, 160 km/h gust'],
              ['Finish', 'Sets polishing stages and cost', 'Mirror Ra<0.1μm'],
              ['Timeline', 'Phases shipping and installation', 'Installation by Q3'],
            ]}
          />
        </div>
        <Faq
          title="Custom Sculpture FAQ"
          items={[
            ['What do you need for a quote?', 'Dimensions, material grade, site environment (indoor/outdoor/coastal), target budget, and delivery timeline.'],
            ['What is the typical lead time?', '6–12 weeks for design and fabrication depending on scale, plus shipping.'],
            ['Do you handle wind load and foundation?', 'Yes. Our structural engineers calculate wind load and design the foundation to local building codes, with seismic checks where applicable.'],
            ['How is the sculpture maintained?', 'Annual cleaning with mild detergent, occasional passivation, and refinishing for mirror surfaces.'],
            ['Is there a minimum order?', 'No hard minimum. Most commissions start from a single landmark piece.'],
          ]}
        />
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Link href="/contact" className="px-8 py-4 bg-white text-black font-semibold rounded-full text-base hover:bg-slate-200 transition-all">Send Your Brief →</Link>
          <Link href="/materials" className="px-8 py-4 border border-white/20 text-white font-semibold rounded-full text-base hover:bg-white/10 transition-all">Choose a Material Grade</Link>
        </div>
      </section>
    );
  }

  if (page === 'case-studies') {
    return (
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <h2 className="text-3xl font-bold text-white mb-6">Public Art Sculpture — Landmark Projects Worldwide</h2>
        <p className="text-white/50 text-base leading-relaxed max-w-4xl mb-8">
          Public art sculptures are usually procured through tenders issued by municipal departments, transit authorities,
          tourism bodies or large real-estate developers. We prepare the technical documentation such tenders require:
          scale drawings, material and thickness schedule, wind load calculations, foundation drawings, finish
          specification and a delivery-and-installation schedule. The four projects below are representative of what we
          deliver.
        </p>
        <Table
          head={['Project', 'Scale', 'Wind / Environment', 'Schedule', 'Country']}
          rows={caseStudies.map((c) => [
            c.title,
            c.description,
            c.challenge.split('.')[0] + '.',
            c.result.split('.')[0] + '.',
            c.location,
          ])}
        />
        <h3 className="text-2xl font-bold text-white mb-4 mt-12">Procurement Flow</h3>
        <p className="text-white/50 text-base leading-relaxed max-w-4xl">
          1. Tender or design brief review. 2. Quotation with engineering drawings and samples. 3. Design freeze and
          production. 4. Factory acceptance test with photos and certificates. 5. Crating, shipping, customs clearance.
          6. Foundation works, crane lift, installation, handover. 7. Annual maintenance visits.
        </p>
      </section>
    );
  }

  if (page === 'installation') {
    return (
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <h2 className="text-3xl font-bold text-white mb-6">Sculpture Installation &amp; Structural Engineering</h2>
        <p className="text-white/50 text-base leading-relaxed max-w-4xl mb-8">
          A stainless steel sculpture is only as reliable as its foundation. Our installation service starts on the
          drawing board and ends with an accepted, maintained artwork on site.
        </p>
        <Table
          head={['Service', 'Deliverable', 'Standard']}
          rows={installationServices.map((s) => [s.title, s.description, 'To local building code'])}
        />
        <h3 className="text-2xl font-bold text-white mb-4 mt-12">Wind Load &amp; Foundation Engineering</h3>
        <p className="text-white/50 text-base leading-relaxed max-w-4xl mb-8">
          Every outdoor stainless steel sculpture installation is engineered, not improvised. We calculate wind load for
          the project design wind speed, size the foundation to the local building code with seismic considerations where
          applicable, and document the structural calculation before fabrication begins.
        </p>
        <Table
          head={['Design Parameter', 'Value', 'Basis']}
          rows={[
            ['Design wind speed', 'Up to 160 km/h', 'Riyadh metro public art series specification'],
            ['Structural height', 'Up to 12 m', 'Dubai mall entrance sculpture'],
            ['Coastal grade', 'AISI 316L, passivated', 'Marina Bay waterfront, salt-laden air'],
            ['Foundation', 'Local building code + seismic', 'Site-specific structural calculation'],
          ]}
        />
        <h3 className="text-2xl font-bold text-white mb-4 mt-12">Maintenance Cycle</h3>
        <Table
          head={['Interval', 'Activity', 'Applies To']}
          rows={[
            ['Monthly', 'Visual inspection, debris removal', 'All outdoor pieces'],
            ['Every 6 months', 'Cleaning with mild detergent, drain check', 'Mirror and brushed surfaces'],
            ['Annual', 'Fastener torque check, anchor inspection', 'Pieces above 5 m'],
            ['Every 3 years', 'Passivation, lacquer renewal', 'Coastal / C5-M sites'],
          ]}
        />
        <h3 className="text-2xl font-bold text-white mb-4 mt-12">Outdoor vs Monumental: Choosing the Anchoring System</h3>
        <p className="text-white/50 text-base leading-relaxed max-w-4xl mb-8">
          Outdoor sculpture installation is decided by size and site, not by preference. We split projects at
          7 ft (2.1 m): below that a small crew can surface-mount or embed the piece directly; at or above it the
          sculpture is built in sections and the base becomes an engineered structure. For any stainless steel
          sculpture installation exposed to open wind or coastal salt, the anchoring choice also fixes the
          inspection interval for the life of the artwork.
        </p>
        <Table
          head={['Anchoring method', 'Typical use', 'Base preparation', 'What to watch']}
          rows={[
            ['Surface mounting — expansion or chemical anchors into existing concrete', 'Standard-size metal sculpture installation on a cured patio, plaza slab or stone platform', 'Level, sound substrate; anchor spacing matched to the base plate', 'Chemical anchors need clean, dry holes; expansion anchors need edge distance so the slab does not spall'],
            ['Direct embedment — steel frame cast into the footing', 'Garden and park pieces where no hard surface exists', 'Excavate to drawing depth; frame positioned before the pour', 'Embedment depth cannot come from a generic table — it follows weight, height and soil bearing capacity'],
            ['Concealed base plate on a project-specific foundation', 'Permanent public art needing a clean transition to concrete or stone', 'Reviewed footing with rebar and a cast-in or drilled plate', 'A decorative plinth is not the structural foundation beneath it; hidden fixing still needs a verified connection'],
            ['Two-stage pour with cast-in anchor plates', 'Monumental stainless steel sculpture installation in sections', 'First pour leaves rebar exposed; base frame welded to it; second pour covers the weld', 'Weld, grind and polish the joint to match the surrounding finish; cure fully before the upper sections are lifted'],
          ]}
        />
        <h3 className="text-2xl font-bold text-white mb-4 mt-12">Site Data to Collect Before an Installation Quote</h3>
        <p className="text-white/50 text-base leading-relaxed max-w-4xl mb-4">
          Every number below changes the foundation, the crane plan or the permit path, so we collect it before
          pricing rather than after the artwork ships.
        </p>
        <Table
          head={['Input', 'Why it decides the method', 'Typical source']}
          rows={[
            ['Height and weight of the piece', 'Sets the split between surface mounting and an engineered footing', 'Fabrication drawing'],
            ['Soil bearing capacity', 'Soft ground can require a deep or pile foundation instead of a simple pad', 'Site soil test'],
            ['Design wind speed and exposure', 'Large surface area makes wind the dominant load on open and coastal sites', 'Local code / project spec'],
            ['Seismic category', 'Adds to the footing and connection design where applicable', 'Local building code'],
            ['Crane and truck access', 'A piece that cannot be reached cannot be installed on schedule', 'Access route survey'],
            ['Permit authority', 'Public art in parks and plazas often needs a city or public-art committee approval, which can take months', 'City planning department'],
            ['Dissimilar-metal contact', 'Steel, aluminium, copper and galvanised parts need isolation to stop galvanic corrosion at the base', 'Connection detail review'],
          ]}
        />
        <Faq
          title="Outdoor and Metal Sculpture Installation FAQ"
          items={[
            ['Does a hidden fixing mean no foundation?', 'No. Concealed support is still anchored into a verified foundation; the connection and the site condition both have to be checked, and the embedment depth is project-specific.'],
            ['How deep does the foundation have to be for a large metal sculpture?', 'There is no universal figure. Depth follows the sculpture height and weight, the soil bearing capacity and the local wind and seismic load; large or tall pieces normally need a reinforced footing designed or reviewed by a structural engineer.'],
            ['Expansion anchors or chemical anchors?', 'Expansion anchors suit sound concrete with enough edge distance; chemical anchors suit closer spacing and cracked or repaired concrete, provided the holes are clean and dry. Cast-in embedded plates give the highest reliability for monumental work.'],
            ['Can a sculpture be installed on a rooftop or podium?', 'Only after the slab load-bearing limit is confirmed. The sculpture weight, the footing and the wind uplift all transfer into the structure, so the building engineer has to approve the load path.'],
            ['What is accepted at handover?', 'Foundation and anchor inspection, fastener torque check, weld and surface finish review, drainage around the base, plus a maintenance schedule; we issue the structural and wind load documentation with the artwork.'],
          ]}
        />
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Link href="/contact" className="px-8 py-4 bg-white text-black font-semibold rounded-full text-base hover:bg-slate-200 transition-all">Request a Site Assessment →</Link>
        </div>
      </section>
    );
  }

  if (page === 'about') {
    return (
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <h2 className="text-3xl font-bold text-white mb-6">Our Factory &amp; Engineering Team</h2>
        <p className="text-white/50 text-base leading-relaxed max-w-4xl mb-8">
          As a stainless steel sculpture manufacturer, ArtisanSteel operates a 25,000 m² fabrication facility in Foshan, Guangdong, equipped for large-scale
          stainless steel sculpture work: CNC plate cutting and bending, robotic and manual TIG/MIG welding, robotic
          grinding, multi-stage mirror polishing and a finishing hall kept separate from welding to protect mirror
          surfaces.
        </p>
        <Table
          head={['Capability', 'Figure', 'Scope']}
          rows={whyUsStats.map((s) => [s.label, s.value + s.suffix, 'Verified on factory tour'])}
        />
        <h3 className="text-2xl font-bold text-white mb-4 mt-12">Quality &amp; Certification</h3>
        <p className="text-white/50 text-base leading-relaxed max-w-4xl">
          Manufacturing is certified to ISO 9001, products carry CE marking and third-party inspection by BV is
          available on request. Every sculpture ships with a material mill certificate, a welding log, dimensional
          check report and, for public art, wind load and foundation documentation signed by our structural engineer.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Link href="/sculptures" className="px-8 py-4 bg-white text-black font-semibold rounded-full text-base hover:bg-slate-200 transition-all">Browse the Collection →</Link>
          <Link href="/contact" className="px-8 py-4 border border-white/20 text-white font-semibold rounded-full text-base hover:bg-white/10 transition-all">Arrange a Factory Visit</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-6 mb-20">
      <h2 className="text-3xl font-bold text-white mb-6">Request a Stainless Steel Sculpture Quote</h2>
      <p className="text-white/50 text-base leading-relaxed max-w-4xl mb-8">
        Send us dimensions, preferred material grade, the site environment and your target timeline, and our export team
        will respond within 24 hours with a quotation, engineering drawings and a recommended schedule. Responses are
        handled in English, Arabic, Spanish and French.
      </p>
      <Table
        head={['Channel', 'Details', 'Response Time']}
        rows={[
          ['Email', 'info@artisansteel.com', 'Within 24 hours'],
          ['Phone / WhatsApp', '+86 138 0000 0000', 'Within 24 hours'],
          ['Headquarters', 'No. 88 Industrial Avenue, Foshan, Guangdong, China', 'Factory visits by appointment'],
        ]}
      />
    </section>
  );
}