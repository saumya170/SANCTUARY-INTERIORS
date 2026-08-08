import {
  Project,
  Service,
  Testimonial,
  ProcessStep,
  FAQItem,
  StudioBenefit,
  InspirationTile,
} from '../types';

export const STUDIO_INFO = {
  name: 'SANCTUARY INTERIORS',
  tagline: 'Architectural Interior Design Studio',
  heroEyebrow: 'INTERIOR DESIGN STUDIO',
  heroHeading: 'Spaces Designed Around You.',
  heroSubheading:
    'We create timeless, functional, and deeply personal interiors that transform everyday living into an experience.',
  aboutTitle: 'We believe great interiors should feel as good as they look.',
  aboutParagraphs: [
    'Sanctuary Interiors is a multidisciplinary interior design and spatial planning studio. Founded on the principle that architecture and interior design must coexist in seamless harmony, we sculpt environments that elevate daily rituals through tactile materiality and poetic natural light.',
    'Over the last decade, our studio has delivered over 150 bespoke private residences, luxury penthouses, corporate headquarters, and boutique hospitality spaces across India and internationally.',
    'From initial architectural layout to handcrafted bespoke joinery and final art curation, our detail-obsessed team ensures each project reflects the unique soul and lifestyle of its occupants.',
  ],
  stats: [
    { value: '10+', label: 'Years Experience' },
    { value: '150+', label: 'Projects Completed' },
    { value: '25+', label: 'Design Awards' },
    { value: '12', label: 'Cities Served' },
  ],
  contact: {
    email: 'hello@sanctuaryinteriors.com',
    phone: '+91 98765 43210',
    address: 'Suite 402, The Architectural Quarter, Worli, Mumbai 400018',
    cities: 'Mumbai • Goa • Bangalore • Delhi • Pune • International',
    responseNotice: 'We typically respond within 1–2 business days.',
  },
};

export const SERVICES: Service[] = [
  {
    id: 'residential',
    number: '01',
    title: 'Residential Interiors',
    shortDesc:
      'Complete interior design solutions for apartments, villas, penthouses, and luxury private estates.',
    fullDesc:
      'We craft bespoke living environments tailored to individual lifestyles. Our residential work balances refined architectural proportions, rich organic textures, custom built-ins, and layered lighting to create homes that feel intimate, expansive, and timeless.',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80',
    keyHighlights: [
      'Tailored Spatial Planning',
      'Custom Millwork & Cabinetry',
      'Architectural Lighting Design',
      'Art & Antique Curation',
    ],
    deliverables: [
      '3D Photorealistic Renderings',
      'Comprehensive Material Boards',
      'Custom Furniture Specifications',
      'On-site Execution Supervision',
    ],
  },
  {
    id: 'commercial',
    number: '02',
    title: 'Commercial Interiors',
    shortDesc:
      'Thoughtfully designed offices, retail flagships, restaurants, studios, and hospitality environments.',
    fullDesc:
      'Commercial spaces designed to reinforce brand narrative while optimizing ergonomic movement and acoustic clarity. We convert workplaces and hospitality venues into memorable destinations that foster collaboration and engagement.',
    image:
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1000&q=80',
    keyHighlights: [
      'Brand Identity Integration',
      'Acoustic & Environmental Comfort',
      'High-Traffic Durability',
      'Flexible Agile Layouts',
    ],
    deliverables: [
      'Concept Moodboards & Layouts',
      'MEP & HVAC Coordination',
      'Bespoke Retail Fixtures',
      'Turnkey Execution Management',
    ],
  },
  {
    id: 'space-planning',
    number: '03',
    title: 'Space Planning',
    shortDesc:
      'Efficient architectural layouts that balance circulation, functionality, comfort, and proportions.',
    fullDesc:
      'Spatial layout is the invisible geometry of comfort. We re-engineer floor plans to maximize natural daylight, optimize sightlines, and establish fluid transitions between private retreat and social entertaining zones.',
    image:
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1000&q=80',
    keyHighlights: [
      'Demolition & Partition Analysis',
      'Zoning & Circulation Flow',
      'Ergonomic Proportioning',
      'Daylight Maximization',
    ],
    deliverables: [
      'CAD Architectural Plans',
      'Elevation & Section Drawings',
      'Door/Window Opening Schedules',
      'Civil Structural Recommendations',
    ],
  },
  {
    id: 'furniture-styling',
    number: '04',
    title: 'Furniture & Styling',
    shortDesc:
      'Custom furniture, ambient lighting, curated textiles, accessories, and final artistic styling.',
    fullDesc:
      'We collaborate with master artisans and heritage furniture houses across Milan, Kyoto, and Rajasthan to source or custom-craft bespoke tables, lounge seating, handwoven rugs, and statement light sculptures.',
    image:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1000&q=80',
    keyHighlights: [
      'Bespoke Joinery & Upholstery',
      'Imported & Local Sourcing',
      'Textile Layering & Drapery',
      'Art Curation & Accessories',
    ],
    deliverables: [
      'Furniture Specification Catalogs',
      'Fabric & Material Swatch Samples',
      'Vendor Procurement Schedule',
      'White-Glove Styling Installation',
    ],
  },
  {
    id: 'renovation',
    number: '05',
    title: 'Renovation & Remodeling',
    shortDesc:
      'Transform existing homes and structural heritage spaces through thoughtful architectural intervention.',
    fullDesc:
      'Breathe new life into historic or outdated properties. We preserve structural charm while upgrading electrical, plumbing, thermal insulation, and spatial flow to contemporary luxury standards.',
    image:
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
    keyHighlights: [
      'Adaptive Reuse Engineering',
      'Structural Wall Removal',
      'Modern Infrastructure Retrofitting',
      'Heritage Element Restoration',
    ],
    deliverables: [
      'Existing Structure Condition Report',
      'Phased Demolition & Reconstruction Plan',
      'Consolidated Budget Estimates',
      'Quality Control Audits',
    ],
  },
  {
    id: 'turnkey',
    number: '06',
    title: 'Turnkey Interiors',
    shortDesc:
      'End-to-end execution from concept and engineering to sourcing, contractor oversight, and final handover.',
    fullDesc:
      'A hassle-free single-point-of-contact service. We assume full fiscal, technical, and artistic responsibility for your project from raw shell structure to the moment you step inside your fully prepared space.',
    image:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80',
    keyHighlights: [
      'Dedicated Project Manager',
      'Fixed Timeline Guarantee',
      'Vendor & Craftspeople Oversight',
      'Move-in Ready Handover',
    ],
    deliverables: [
      'Full Turnkey Contract',
      'Weekly Progress Dashboards',
      'Comprehensive Quality Certification',
      'Post-Handover Warranty Support',
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'serene-residence',
    title: 'Serene Residence',
    category: 'Residential',
    location: 'Mumbai',
    style: 'Contemporary Minimal',
    year: '2026',
    area: '3,400 sq.ft.',
    heroImage:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85',
    summary:
      'A sanctuary in the sky overlooking the Arabian Sea, emphasizing continuous travertine floor planes, soft microcement walls, and curved oak joinery.',
    clientRequirement:
      'The client requested a soothing, uncluttered family residence that maximized ocean views while providing private study pockets and seamless entertainment spaces for hosting guests.',
    designChallenge:
      'Balancing low ceiling beams with open floor planning while integrating concealed HVAC and acoustic dampening without compromising architectural height.',
    designConcept:
      'Monolithic warm minimalism. Using a continuous palette of honed silver travertine, raw oak, fluted glass, and muted bronze accents to reflect natural sea light throughout the day.',
    materials: [
      'Honed Silver Travertine',
      'White Oak Veneer',
      'Tactile Bouclé Upholstery',
      'Patinated Bronze Fittings',
      'Lime-based Microcement',
    ],
    colorPalette: [
      { name: 'Warm Ivory', hex: '#F7F4EE' },
      { name: 'Oatmeal Travertine', hex: '#D8D0C3' },
      { name: 'Smoked Oak', hex: '#8C7A6B' },
      { name: 'Deep Bronze', hex: '#3B322B' },
    ],
    lightingStrategy:
      'Architectural warm LED channels hidden behind ceiling coves paired with custom monolithic alabaster wall sconces for soft glare-free illumination.',
    furnitureSelection:
      'Custom curved sofas upholstered in textured Pierre Frey bouclé, sculptural travertine coffee tables, and bespoke dining furniture in solid Japanese oak.',
    result:
      'A serene, light-filled haven that feels disconnected from urban bustle, lauded in Architectural Digest India for its masterful handling of natural light and material restraint.',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
        caption: 'Open plan living area with panoramic ocean view backdrop',
        isWide: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
        caption: 'Bespoke reading lounge featuring curved oak built-in shelves',
      },
      {
        url: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80',
        caption: 'Master ensuite with monolithic travertine bath island',
      },
      {
        url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
        caption: 'Minimalist kitchen with fluted marble island counter',
        isWide: true,
      },
    ],
    specs: {
      area: '3,400 sq.ft.',
      location: 'Mumbai, India',
      year: '2026',
      scope: 'Full Architecture & Interior Execution',
      style: 'Contemporary Minimal',
    },
  },
  {
    id: 'casa-verde',
    title: 'Casa Verde',
    category: 'Villas',
    location: 'Goa',
    style: 'Tropical Modern',
    year: '2025',
    area: '5,200 sq.ft.',
    heroImage:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=85',
    summary:
      'A tropical luxury villa enveloped by lush foliage, featuring open-air courtyards, local Kota stone flooring, and hand-carved teak timber louvers.',
    clientRequirement:
      'Create a vacation estate where outdoor nature dissolves into interior living rooms, maintaining cool ambient temperatures during humid coastal seasons.',
    designChallenge:
      'Designing weather-durable interior treatments that withstand monsoon humidity while preserving a sophisticated, high-end luxury finish.',
    designConcept:
      'Biophilic Luxury. Merging indoor and outdoor living via deep roof overhangs, internal garden courtyards, natural slate water features, and breathable linen textiles.',
    materials: [
      'Green Kota Stone',
      'Reclaimed Teak Wood',
      'Terrazzo Tiles',
      'Woven Rattan Cane',
      'Brushed Brass Accents',
    ],
    colorPalette: [
      { name: 'Sage Green', hex: '#7A8B7B' },
      { name: 'Terracotta Earth', hex: '#B86F52' },
      { name: 'Warm Teak', hex: '#8B5A2B' },
      { name: 'Sand Shell', hex: '#EAE3D2' },
    ],
    lightingStrategy:
      'Low-voltage landscape uplighting highlighting tropical trees, complemented by woven rattan pendant lamps casting artistic shadows across stone corridors.',
    furnitureSelection:
      'Custom weather-treated outdoor daybeds, handcrafted teak dining tables, and mid-century lounge chairs with outdoor canvas cushions.',
    result:
      'An award-winning sanctuary featured in luxury design publications, praised for its sustainable cooling techniques and seamless connection with nature.',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
        caption: 'Living pavillion opening onto infinity pool and garden',
        isWide: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=80',
        caption: 'Central courtyard featuring tropical garden and water fountain',
      },
      {
        url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=80',
        caption: 'Open pavilion dining set with solid teak table',
      },
    ],
    specs: {
      area: '5,200 sq.ft.',
      location: 'Goa, India',
      year: '2025',
      scope: 'Turnkey Architectural Interior & Landscape',
      style: 'Tropical Modern',
    },
  },
  {
    id: 'urban-retreat',
    title: 'Urban Retreat',
    category: 'Apartments',
    location: 'Bangalore',
    style: 'Modern Luxury',
    year: '2025',
    area: '2,800 sq.ft.',
    heroImage:
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85',
    summary:
      'A refined urban apartment featuring warm walnut wood paneling, Italian Statuario marble, and tailored smart-home lighting technology.',
    clientRequirement:
      'A tech entrepreneur couple wanted an elegant space that functioned seamlessly as an executive entertaining lounge and a quiet evening sanctuary.',
    designChallenge:
      'Maximizing storage without creating heavy visual clutter or reducing the sense of spaciousness in key circulation pathways.',
    designConcept:
      'Tailored Architectural Warmth. Integrating hidden push-to-open walnut wardrobe doors, floating stone consoles, and integrated smart scenes.',
    materials: [
      'American Walnut',
      'Statuario Italian Marble',
      'Champagne Gold Anodized Metal',
      'Velvet Textiles',
      'Smoked Mirror Paneling',
    ],
    colorPalette: [
      { name: 'Warm Walnut', hex: '#5A4636' },
      { name: 'Statuario White', hex: '#F0F2F1' },
      { name: 'Champagne Gold', hex: '#D4B886' },
      { name: 'Charcoal Accent', hex: '#2B2B2B' },
    ],
    lightingStrategy:
      'Dali-controlled smart scene lighting allowing instant shifts from focused work lighting to intimate dinner party warmth.',
    furnitureSelection:
      'Italian imported modular seating, custom brass and marble coffee tables, and ergonomic high-backed dining chairs.',
    result:
      'A high-performance modern residence that seamlessly balances cutting-edge automation with plush tactile luxury.',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        caption: 'Main living area with integrated walnut wall paneling',
        isWide: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=80',
        caption: 'Private home office corner with tailored cabinetry',
      },
    ],
    specs: {
      area: '2,800 sq.ft.',
      location: 'Bangalore, India',
      year: '2025',
      scope: 'Interior Design & Smart Home Automation',
      style: 'Modern Luxury',
    },
  },
  {
    id: 'the-oak-house',
    title: 'The Oak House',
    category: 'Residential',
    location: 'Delhi',
    style: 'Warm Minimalism',
    year: '2026',
    area: '4,100 sq.ft.',
    heroImage:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85',
    summary:
      'An expansive family residence centered around light-filled double-height volumes, exposed white oak rafters, and textured plaster walls.',
    clientRequirement:
      'Create a warm, light-flooded home that celebrates natural timber, provides display areas for art collections, and accommodates multi-generational living.',
    designChallenge:
      'Softening the immense acoustics of a double-height living room without adding heavy curtains or carpet tile grid patterns.',
    designConcept:
      'Warm Japandi-European crossover. Textured acoustic plaster ceilings, slatted wood ceiling baffles, and custom felt wall hangings.',
    materials: [
      'European White Oak',
      'Textured Lime Plaster',
      'Beige Sandstone',
      'Linen Sheers',
      'Matte Black Steel',
    ],
    colorPalette: [
      { name: 'Natural Oak', hex: '#CBB296' },
      { name: 'Plaster Sand', hex: '#EBE5DA' },
      { name: 'Charcoal Iron', hex: '#232220' },
      { name: 'Soft Cream', hex: '#FAF6EE' },
    ],
    lightingStrategy:
      'Recessed linear LED channels emphasizing timber ceiling beams, paired with low floor lamps for cozy evening light.',
    furnitureSelection:
      'Low-slung minimalist seating, organic freeform oak dining table, and custom Scandinavian-inspired lounge chairs.',
    result:
      'A serene, soul-soothing family dwelling that feels expansive yet deeply comfortable.',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
        caption: 'Double height living lounge with natural oak roof structure',
        isWide: true,
      },
      {
        url: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1000&q=80',
        caption: 'Art gallery corridor with custom warm spotlighting',
      },
    ],
    specs: {
      area: '4,100 sq.ft.',
      location: 'Delhi NCR, India',
      year: '2026',
      scope: 'Architecture & Full Interior Design',
      style: 'Warm Minimalism',
    },
  },
  {
    id: 'atelier-27',
    title: 'Atelier 27',
    category: 'Commercial',
    location: 'Pune',
    style: 'Industrial Contemporary',
    year: '2024',
    area: '6,500 sq.ft.',
    heroImage:
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85',
    summary:
      'A high-end design agency headquarters combining exposed concrete columns, polished terrazzo, glass pod meeting rooms, and lush indoor planters.',
    clientRequirement:
      'An inspiring workspace that encourages collaborative energy, projects prestige to visiting enterprise clients, and supports flexible acoustic zoning.',
    designChallenge:
      'Converting a dark former industrial warehouse into a light-filled office while maintaining acoustic privacy for video conference pods.',
    designConcept:
      'Refined Industrial Elegance. Raw structural elements juxtaposed against sleek double-glazed bronze glass partitions, velvet phone booths, and tailored lighting.',
    materials: [
      'Architectural Concrete',
      'Custom Terrazzo',
      'Fluted Glass',
      'Black Powder-coated Steel',
      'Acoustic Felt Panels',
    ],
    colorPalette: [
      { name: 'Raw Concrete Gray', hex: '#9E9E9E' },
      { name: 'Matte Jet Black', hex: '#1C1C1C' },
      { name: 'Brass Highlight', hex: '#CBB279' },
      { name: 'Terracotta Pod', hex: '#A85742' },
    ],
    lightingStrategy:
      'Custom industrial linear pendants over workstations paired with dimmable architectural track lights for art and display walls.',
    furnitureSelection:
      'Ergonomic Herman Miller office seating, bespoke long concrete conference table, and plush breakout lounge furniture.',
    result:
      'Named "Best Workplace Design 2024" by Design India Magazine, boosting employee satisfaction and productivity metrics by 40%.',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80',
        caption: 'Central open-plan collaborative floor with polished terrazzo',
        isWide: true,
      },
    ],
    specs: {
      area: '6,500 sq.ft.',
      location: 'Pune, India',
      year: '2024',
      scope: 'Commercial Interior Design & Execution',
      style: 'Industrial Contemporary',
    },
  },
  {
    id: 'solstice-penthouse',
    title: 'Solstice Penthouse',
    category: 'Apartments',
    location: 'Mumbai',
    style: 'Minimalist Sophistication',
    year: '2026',
    area: '4,800 sq.ft.',
    heroImage:
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1600&q=85',
    summary:
      'A duplex sky penthouse with a private roof terrace, featuring seamless marble floors, floor-to-ceiling glass, and custom brass fireplaces.',
    clientRequirement:
      'Uncompromised ultra-luxury penthouse design for an international art collector requiring museum-grade lighting and state-of-the-art security systems.',
    designChallenge:
      'Integrating museum-grade climate and humidity control unobtrusively into ultra-thin minimalist wall detailing.',
    designConcept:
      'Curated Gallery Home. Architectural white surfaces paired with rich Nero Marquina marble, custom bronze artwork niches, and automated solar shades.',
    materials: [
      'Calacatta Viola Marble',
      'Nero Marquina Marble',
      'Brushed Bronze Metalwork',
      'Silk Carpet Runners',
    ],
    colorPalette: [
      { name: 'Calacatta White', hex: '#F5F5F3' },
      { name: 'Midnight Marquina', hex: '#1C1D21' },
      { name: 'Deep Ochre', hex: '#B58742' },
    ],
    lightingStrategy:
      'Museum-spec 98 CRI adjustable spot luminaires highlighting rotating art collections with zero ultraviolet radiation.',
    furnitureSelection:
      'Collector-grade furniture including iconic B&B Italia sofas, Minotti armchairs, and limited-edition brass side tables.',
    result:
      'An international masterpiece offering unparalleled views of the city skyline and sunset reflections.',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
        caption: 'Penthouse main gallery lounge with ocean sunset view',
        isWide: true,
      },
    ],
    specs: {
      area: '4,800 sq.ft.',
      location: 'Mumbai, India',
      year: '2026',
      scope: 'Architecture & Fine Art Curation',
      style: 'Minimalist Sophistication',
    },
  },
  {
    id: 'lumiere-hotel',
    title: 'Lumière Boutique Hotel',
    category: 'Hospitality',
    location: 'Udaipur',
    style: 'Heritage Modern',
    year: '2025',
    area: '12,000 sq.ft.',
    heroImage:
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=85',
    summary:
      'A 16-suite luxury boutique hotel overlooking Lake Pichola, reinterpreting traditional Rajasthani arches and lime plaster craft in a contemporary idiom.',
    clientRequirement:
      'Transform a historic lakefront property into an ultra-exclusive boutique destination with world-class dining and wellness facilities.',
    designChallenge:
      'Preserving heritage masonry and stone arches while installing modern acoustic insulation and concealed luxury plumbing systems.',
    designConcept:
      'Royal Modernism. Hand-carved sandstone screen jalis, copper soaking tubs, handwoven local textiles, and ambient candlelit courtyards.',
    materials: [
      'Jaisalmer Yellow Stone',
      'Hand-cast Copper',
      'Thikri Mirror Inlay',
      'Organic Indigo Dye Textiles',
    ],
    colorPalette: [
      { name: 'Jaisalmer Gold', hex: '#DDB25D' },
      { name: 'Lake Indigo', hex: '#2A4365' },
      { name: 'Pure Chalk White', hex: '#FAFAFA' },
    ],
    lightingStrategy:
      'Hand-crafted brass lantern fixtures paired with warm architectural uplighting highlighting hand-carved stone arches.',
    furnitureSelection:
      'Custom four-poster teak bed frames, traditional carved low divans, and modern minimalist leather armchairs.',
    result:
      'Featured on Condé Nast Traveler’s Hot List 2025 as one of Asia’s finest new boutique hotels.',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80',
        caption: 'Heritage suite living area overlooking Lake Pichola',
        isWide: true,
      },
    ],
    specs: {
      area: '12,000 sq.ft.',
      location: 'Udaipur, Rajasthan',
      year: '2025',
      scope: 'Full Hospitality Architecture & Interior',
      style: 'Heritage Modern',
    },
  },
  {
    id: 'the-glass-villa',
    title: 'The Glass Villa',
    category: 'Villas',
    location: 'Alibaug',
    style: 'Coastal Modernism',
    year: '2025',
    area: '6,000 sq.ft.',
    heroImage:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85',
    summary:
      'A pavilion-style coastal estate surrounded by coconut groves, featuring cantilevering concrete roofs and floor-to-ceiling glass walls.',
    clientRequirement:
      'A weekend retreat designed for slow living, seamless outdoor dining, and effortless hosting for extended family.',
    designChallenge:
      'Engineered glass facades that withstand coastal salt spray and high winds while preventing thermal heat build-up.',
    designConcept:
      'Transparent Sanctuary. Low-profile horizontal lines that dissolve into the landscape, with stone pool decks and teak louvered sunshades.',
    materials: [
      'Low-iron Structural Glass',
      'Board-formed Concrete',
      'Teak Louvers',
      'Sandstone Paving',
    ],
    colorPalette: [
      { name: 'Coastal Gray', hex: '#717D7E' },
      { name: 'Warm Teak', hex: '#8C5A34' },
      { name: 'Ocean Sand', hex: '#E2D3C1' },
    ],
    lightingStrategy:
      'Concealed step lights, warm floor washers, and dramatic illuminated palm trees reflecting in the lap pool.',
    furnitureSelection:
      'Custom teak sun loungers, outdoor weather-resistant sofas, and a 14-seater solid suar wood outdoor dining table.',
    result:
      'A peaceful coastal sanctuary where indoor and outdoor boundary lines cease to exist.',
    galleryImages: [
      {
        url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
        caption: 'Glass pavilion glowing at dusk by the infinity edge lap pool',
        isWide: true,
      },
    ],
    specs: {
      area: '6,000 sq.ft.',
      location: 'Alibaug, India',
      year: '2025',
      scope: 'Architectural Design & Turnkey Interiors',
      style: 'Coastal Modernism',
    },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    tagline: 'Understanding your soul & spatial vision',
    description:
      'We begin with an in-depth consultation to understand your lifestyle, aesthetic aspirations, functional routines, budget expectations, and site conditions.',
    deliverables: [
      'In-person / Virtual Lifestyle Assessment',
      'Site Measurement & Architectural Audit',
      'Project Scope & Feasibility Brief',
    ],
  },
  {
    number: '02',
    title: 'Concept',
    tagline: 'Sculpting the design direction & spatial narrative',
    description:
      'Our team translates your requirements into visual moodboards, spatial zoning diagrams, material tactile trays, and preliminary 3D volumetric ideas.',
    deliverables: [
      'Visual Concept Moodboards',
      'Initial Floor Plan Zoning Layouts',
      'Material & Color Palette Tray',
    ],
  },
  {
    number: '03',
    title: 'Design',
    tagline: 'Precise engineering, 3D visuals & specifications',
    description:
      'We refine the chosen direction into photorealistic 3D renders, working CAD drawings, millwork details, electrical lighting layouts, and custom furniture schedules.',
    deliverables: [
      'Photorealistic 3D Renders',
      'Comprehensive Construction Drawings (CAD/BIM)',
      'Detailed Bill of Quantities (BOQ)',
    ],
  },
  {
    number: '04',
    title: 'Execute',
    tagline: 'Master craft, vendor coordination & site perfection',
    description:
      'Our project managers direct site execution, supervising contractors, custom joinery fabrication, MEP installations, and quality control checks at every stage.',
    deliverables: [
      'Weekly Site Audit Reports',
      'Vendor & Artisan Quality Control',
      'Milestone Payment Tracking',
    ],
  },
  {
    number: '05',
    title: 'Reveal',
    tagline: 'White-glove styling & key handover',
    description:
      'We complete deep cleaning, final art placement, textile drapery, and furniture white-glove setup. We hand over a pristine, move-in-ready space created specifically around you.',
    deliverables: [
      'Final Art & Textile Styling',
      'Deep Cleaning & Handover',
      'Post-Occupancy Maintenance Guide',
    ],
  },
];

export const STUDIO_BENEFITS: StudioBenefit[] = [
  {
    id: 'personalized',
    title: 'Personalized Design',
    description:
      'No copy-paste templates. Every floor plan, detail, and material selection is custom tailored to your distinct lifestyle and architectural vision.',
    icon: 'Compass',
  },
  {
    id: 'detail',
    title: 'Detail-Driven Approach',
    description:
      'From 1mm reveal joints in cabinetry to glare-free architectural lighting ratios, we obsess over subtle details that define true luxury.',
    icon: 'Ruler',
  },
  {
    id: 'materials',
    title: 'Premium Materials',
    description:
      'Direct sourcing relationships with quarry owners in Italy, timber mills in Europe, and master artisans in India ensure uncompromised quality.',
    icon: 'Sparkles',
  },
  {
    id: 'transparent',
    title: 'Transparent Process',
    description:
      'Clear itemized bill of quantities, milestone-based timeline tracking, and zero hidden costs ensure complete peace of mind throughout execution.',
    icon: 'ShieldCheck',
  },
  {
    id: 'project-mgmt',
    title: 'Dedicated Management',
    description:
      'A senior project manager acts as your single point of contact, coordinating architects, contractors, engineers, and suppliers.',
    icon: 'Clock',
  },
  {
    id: 'end-to-end',
    title: 'End-to-End Execution',
    description:
      'From initial spatial sketch to final art styling and key handover, we manage every technical and artistic layer under one roof.',
    icon: 'CheckCircle2',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    quote:
      'From the first concept to the final installation, the team understood exactly what we wanted. The result feels sophisticated, warm, and completely ours. The way they manipulated natural ocean light in our penthouse is nothing short of artistic.',
    name: 'Ananya Mehta',
    location: 'Mumbai',
    projectType: 'Serene Residence (Residential)',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: '2',
    quote:
      'They transformed our apartment into a home that is both incredibly functional and beautiful. Every detail feels intentional — from the hidden wardrobe handles to the custom alabaster sconces.',
    name: 'Rahul Sharma',
    location: 'Bangalore',
    projectType: 'Urban Retreat (Apartment)',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: '3',
    quote:
      'Designing a 6,500 sq.ft. commercial headquarters could have been stressful, but Sanctuary Interiors delivered on time and within budget. Our employees love working here, and visiting clients are consistently blown away.',
    name: 'Vikramaditya Singhania',
    location: 'Pune',
    projectType: 'Atelier 27 (Commercial HQ)',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
  },
  {
    id: '4',
    quote:
      'Our villa in Goa posed tough monsoon humidity challenges. Their choice of local Kota stone, teak louvers, and open courtyard circulation was brilliant. It remains cool and pristine year-round.',
    name: 'Priya & Siddharth Roy',
    location: 'Goa',
    projectType: 'Casa Verde (Luxury Villa)',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How does the interior design process work?',
    answer:
      'Our process follows 5 structured steps: Discover (lifestyle analysis & site audit), Concept (moodboards & spatial layouts), Design (photorealistic 3D renders & CAD drawings), Execute (contractor supervision & custom joinery), and Reveal (white-glove styling & handover). You are involved at key approval milestones.',
    category: 'Process',
  },
  {
    id: 'faq-2',
    question: 'What types of projects do you undertake?',
    answer:
      'We specialize in high-end private residential homes, penthouses, luxury villas, boutique commercial headquarters, hospitality venues, and retail flagships. We undertake both full new builds and comprehensive renovation projects.',
    category: 'Scope',
  },
  {
    id: 'faq-3',
    question: 'Do you provide turnkey execution?',
    answer:
      'Yes! We offer complete turnkey services where we manage civil contractors, MEP engineers, custom millwork fabricators, lighting specialists, and white-glove styling under a single unified contract.',
    category: 'Services',
  },
  {
    id: 'faq-4',
    question: 'What is the typical project timeline?',
    answer:
      'Design phase typically takes 4–8 weeks depending on project scale. Execution timelines range from 3–5 months for luxury apartments, and 6–10 months for large private villas or commercial headquarters. We provide a guaranteed milestone schedule during contracting.',
    category: 'Timeline',
  },
  {
    id: 'faq-5',
    question: 'Can you work with an existing contractor or architect?',
    answer:
      'Absolutely. While we offer full in-house execution, we frequently collaborate with client-appointed architects, civil builders, or project management consultants as specialist interior designers.',
    category: 'Collaboration',
  },
  {
    id: 'faq-6',
    question: 'Do you provide custom furniture?',
    answer:
      'Yes. Over 60% of furniture in our projects is custom designed by our studio and crafted by our master joiners and metal artisans, ensuring unmatched uniqueness and exact spatial fit.',
    category: 'Products',
  },
  {
    id: 'faq-7',
    question: 'Do you work outside your home city?',
    answer:
      'Yes. We have completed projects in 12+ cities across India (including Mumbai, Delhi NCR, Bangalore, Goa, Pune, Hyderabad, Udaipur) as well as international vacation homes. Our senior team travels for key site audits.',
    category: 'Location',
  },
  {
    id: 'faq-8',
    question: 'How do we start a project with you?',
    answer:
      'Simply fill out our consultation form on this website or email us at hello@sanctuaryinteriors.com. Our design team will schedule an initial consultation call to review your layout drawings and project vision.',
    category: 'Getting Started',
  },
];

export const INSPIRATION_TILES: InspirationTile[] = [
  {
    id: 'insp-1',
    title: 'Travertine & Fluted Oak Study',
    category: 'Material Palette',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    likes: 420,
  },
  {
    id: 'insp-2',
    title: 'Minimalist Monolithic Kitchen',
    category: 'Joinery Detail',
    image:
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80',
    likes: 612,
  },
  {
    id: 'insp-3',
    title: 'Sunlit Living Room Shadow Play',
    category: 'Lighting Story',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
    likes: 835,
  },
  {
    id: 'insp-4',
    title: 'Curved Bouclé Lounge Chair',
    category: 'Furniture Styling',
    image:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
    likes: 389,
  },
  {
    id: 'insp-5',
    title: 'Tropical Courtyard Reflection',
    category: 'Outdoor Living',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80',
    likes: 742,
  },
  {
    id: 'insp-6',
    title: 'Custom Alabaster Wall Sconce',
    category: 'Lighting Detail',
    image:
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=800&q=80',
    likes: 518,
  },
];
