import type { Blog, Service } from './types'
import { isPublishableBlog } from '../utils/seo'

export interface ServiceMaterial {
  name: string
  use: string
}

export interface ServiceFaq {
  question: string
  answer: string
}

export interface ServiceLanding {
  slug: string
  name: string
  breadcrumbName: string
  serviceType: string
  location: string
  metaTitle: string
  metaDescription: string
  h1: string
  anchorText: string
  summary: string
  description: string[]
  process: string[]
  commonCauses: string[]
  inspection: string[]
  maintenance: string[]
  propertyTypes: string[]
  materials: ServiceMaterial[]
  keywords: string[]
  testimonialKeywords: string[]
}

export const SERVICE_PAGES: ServiceLanding[] = [
  {
    slug: 'bathroom-waterproofing-patna',
    name: 'Bathroom & Toilet Waterproofing',
    breadcrumbName: 'Bathroom Waterproofing in Patna',
    serviceType: 'Bathroom and toilet waterproofing',
    location: 'Patna, Bihar',
    metaTitle: 'Bathroom & Toilet Waterproofing in Patna | OSL Waterproofing',
    metaDescription:
      'Bathroom and toilet waterproofing in Patna, Bihar. We stop seepage, pipe-joint leaks and damp walls with trusted Sika and Fosroc systems. Call 7070996655.',
    h1: 'Bathroom & Toilet Waterproofing in Patna, Bihar',
    anchorText: 'Need professional bathroom waterproofing in Patna? Contact our experts',
    summary:
      'Leak-proof bathrooms and toilets for homes, hotels and offices across Patna, with careful surface preparation and proven Sika and Fosroc systems.',
    description: [
      'Bathroom leaks rarely stay inside one room. Water finds its way through tile joints, pipe penetrations, floor drains and damaged plaster, then shows up as damp patches on ceilings, peeling paint or seepage on the floor below. Our bathroom and toilet waterproofing service in Patna treats the cause of the leak instead of hiding the stain. We inspect the wet area, check the down slab and identify weak points before recommending a repair plan.',
      'The work starts with removing loose tiles or damaged plaster where needed, cleaning the substrate and opening cracks so the repair material can bond properly. We seal pipe joints, drain outlets and corners with suitable sealants and reinforcing mesh, then apply a flexible cementitious or liquid waterproofing coating. On floors and walls, the right build-up depends on the surface, water pressure and finish you plan to install, so our team selects the system after the site inspection.',
      "We use trusted products from Sika and Fosroc, including latex-modified mortars, bonding agents and flexible coatings, and we follow the manufacturer's curing and application instructions. After waterproofing, we carry out a ponding or water-spray check where the site allows, then protect the membrane before tiling or finishing. This step matters because most bathroom failures come from skipped preparation, thin corners or punctured coatings during tiling.",
      'Our team handles complete bathroom waterproofing, toilet leakage repair, shower area sealing, pipe-joint treatment and damp-wall repair for homes, hotels, hostels, hospitals and offices in Patna and nearby areas of Bihar. If you are planning a renovation, we can coordinate with your plumber and tiler so the waterproofing layer is not damaged. For existing leaks, we explain the possible source, the repair scope and the expected sequence before work begins.',
      'Call or WhatsApp 7070996655 with your location in Patna and a description of the seepage. We will discuss the site, arrange an inspection and share a clear quote. You can also ask about suitable Sika and Fosroc products for your bathroom, toilet or shower area.',
    ],
    process: [
      'Inspect the bathroom, down slab and plumbing points.',
      'Remove loose finish, clean the surface and seal cracks and pipe joints.',
      'Apply flexible waterproofing and reinforcing mesh at corners and junctions.',
      'Cure the coating and test water tightness before tiles or final finish.',
    ],
    commonCauses: [
      'Cracked or missing tile joints and grout that let water into the screed.',
      'Leaking pipe joints, floor drains and shower outlets.',
      'Failed waterproofing at corners, wall-to-floor junctions and pipe penetrations.',
      'Old or thin coatings that have worn away under regular use.',
    ],
    inspection: [
      'We check the wet area, nearby walls and the ceiling below for damp patches and seepage paths.',
      'We inspect tile joints, drain outlets, pipe joints and corners for damage.',
      'We explain the likely source, the repair scope and what must be removed before work starts.',
    ],
    maintenance: [
      'Keep floor drains clear of hair and debris so water does not stand.',
      'Repair cracked grout or loose tiles quickly to protect the waterproofing layer.',
      'Check pipe joints and seals after any plumbing work, then re-test the wet area.',
      'Avoid puncturing the waterproofing layer during deep tile or fixture installation.',
    ],
    propertyTypes: [
      'Homes and apartments',
      'Hotels and guest houses',
      'Hostels and hospitals',
      'Offices and commercial buildings',
    ],
    materials: [
      {
        name: 'Sika Latex SBR',
        use: 'Polymer bonding agent for repair mortar and waterproof plaster around wet areas.',
      },
      {
        name: 'Sika Sikalatex Power',
        use: 'Flexible latex compound for crack bridging and waterproof coatings on bathroom floors and walls.',
      },
      {
        name: 'Fosroc Admixture',
        use: 'Concrete admixture for denser, more durable repair mortar around wet zones.',
      },
      {
        name: 'Fiberglass Mesh',
        use: 'Reinforcement at corners, pipe joints and changes in surface plane.',
      },
    ],
    keywords: ['bathroom', 'toilet', 'shower', 'bathroom waterproofing', 'toilet waterproofing'],
    testimonialKeywords: ['bathroom', 'toilet', 'shower'],
  },
  {
    slug: 'terrace-waterproofing-bihar',
    name: 'Terrace & Roof Waterproofing',
    breadcrumbName: 'Terrace Waterproofing in Bihar',
    serviceType: 'Terrace and roof waterproofing',
    location: 'Bihar',
    metaTitle: 'Terrace & Roof Waterproofing in Bihar | OSL Waterproofing',
    metaDescription:
      'Terrace and roof waterproofing in Bihar. OSL Waterproofing treats roof leaks, cracks and ponding with trusted Sika and Fosroc systems. Call 7070996655.',
    h1: 'Terrace & Roof Waterproofing in Bihar',
    anchorText: 'Need terrace waterproofing in Bihar? Contact our experts',
    summary:
      'Terrace waterproofing for homes, apartments and commercial buildings across Bihar, designed to control cracks, leakage and monsoon seepage.',
    description: [
      'A terrace takes the full force of sun, rain and temperature change. Over time the waterproofing layer ages, cracks open at parapet junctions and water starts entering the slab. From inside, that appears as damp patches on top-floor ceilings, peeling paint or water dripping near light fittings. Our terrace and roof waterproofing service in Bihar looks at the drainage, slope, parapet, cracks and existing layers first, so the repair addresses the real path of water rather than only the visible stain.',
      'We begin by cleaning the terrace and checking the surface for hollow plaster, open joints and blocked drains. Cracks are cut and filled, pipe penetrations and parapet corners are sealed, and a reinforcement mesh is laid into the waterproofing system where movement is likely. Depending on the site, we recommend a cementitious coating, flexible acrylic or polyurethane coating, or a membrane system. The choice considers the current slab condition, foot traffic, future use of the terrace and the budget you want to work within.',
      "Sika and Fosroc materials are central to our terrace work. These include latex-modified bonding agents and repair mortars, flexible waterproofing coatings and joint sealants. Each layer must be applied at the correct thickness and allowed to cure before the next step. We pay close attention to slopes, outlets and water ponding because standing water is the fastest way to find a weak spot. Where a terrace is used regularly, we can discuss a protective screed or tiling layer after the waterproofing passes inspection.",
      'Our team handles terrace waterproofing, roof leakage repair, chhat treatment, crack filling, expansion-joint sealing and old membrane replacement for homes, apartments, schools, offices and industrial buildings in Patna and across Bihar. We work with building owners, contractors and housing societies, and we explain the sequence of work so residents know what to expect. We can also inspect a terrace after heavy rain to trace hidden leakage paths.',
      'Call or WhatsApp 7070996655 with the property location in Bihar and details of the roof leak. We can discuss the site, arrange a visit and provide a clear scope and quote. Ask us which Sika and Fosroc terrace systems suit your roof condition and how long the work is expected to take.',
    ],
    process: [
      'Inspect the terrace slab, parapet, slope, drains and existing layers.',
      'Clean the surface, open cracks and repair hollow or damaged plaster.',
      'Seal joints and corners, then apply the chosen waterproofing system.',
      'Cure the system and test ponding before adding any protective finish.',
    ],
    commonCauses: [
      'Aged or worn waterproofing layers that have lost flexibility.',
      'Cracks in the slab, parapet and parapet-to-floor junctions.',
      'Blocked drains and standing water that finds weak points.',
      'Failed seals around pipe penetrations and construction joints.',
    ],
    inspection: [
      'We inspect the slab, parapet, slope, drains and existing waterproofing layers.',
      'We look for hollow plaster, open cracks and low spots where water ponds.',
      'Where needed, we check the terrace after heavy rain to trace hidden leakage paths.',
    ],
    maintenance: [
      'Clear drains and outlets before the monsoon so rainwater flows off quickly.',
      'Fill cracks and repair loose or hollow plaster as soon as they appear.',
      'Check parapet corners, pipe entries and joints for damaged sealant.',
      'Schedule a terrace inspection after long dry or rainy spells.',
    ],
    propertyTypes: [
      'Homes and apartments',
      'Housing societies',
      'Schools and offices',
      'Industrial and commercial buildings',
    ],
    materials: [
      {
        name: 'Sika Latex SBR',
        use: 'Bonding agent for repair mortar and cementitious waterproof coating on roof slabs.',
      },
      {
        name: 'Sika Sikalatex Power',
        use: 'Flexible latex compound for crack-bridging and weather-exposed terrace coatings.',
      },
      {
        name: 'Fosroc Admixture',
        use: 'Concrete admixture to improve density and durability of repair mortar on roof surfaces.',
      },
      {
        name: 'Fiberglass Mesh',
        use: 'Reinforcement used at parapet corners, joints and repair areas.',
      },
    ],
    keywords: ['terrace', 'roof', 'rooftop', 'chhat', 'parapet'],
    testimonialKeywords: ['terrace', 'roof', 'chhat', 'seepage'],
  },
  {
    slug: 'basement-waterproofing-jharkhand',
    name: 'Basement Waterproofing',
    breadcrumbName: 'Basement Waterproofing in Jharkhand',
    serviceType: 'Basement and foundation waterproofing',
    location: 'Jharkhand',
    metaTitle: 'Basement Waterproofing in Jharkhand | OSL Waterproofing',
    metaDescription:
      'Basement waterproofing in Jharkhand. We treat wall seepage, dampness and leaks with injection grouting and trusted Sika, Fosroc systems. Call 7070996655.',
    h1: 'Basement Waterproofing in Jharkhand',
    anchorText: 'Need basement waterproofing in Jharkhand? Contact our experts',
    summary:
      'Basement and foundation waterproofing for homes, shops and commercial buildings in Jharkhand, with practical solutions for damp walls, seepage and leaking joints.',
    description: [
      'Basements sit below ground level, where soil moisture and rainwater pressure constantly push against walls and floors. If the waterproofing is weak, water enters through cold joints, construction joints, cracks and pipe entries. The result is dampness, salt deposits, peeling paint and a space that cannot be used properly. Our basement waterproofing service in Jharkhand starts with a careful inspection of the walls, floor, joints and drainage so we can decide whether the issue is active seepage, condensation or a plumbing leak.',
      'The repair approach depends on the source of water and whether we can work from the outside or inside. Positive-side treatment stops water before it reaches the structure, while negative-side systems work on the interior face of walls and floors. For active leaks, we may use injection grouting to fill cracks and joints before applying a waterproof coating or crystalline mortar. Where water pressure is high, we also look at drainage, sump management and any failed old coating that is trapping moisture.',
      'We use Sika and Fosroc systems for basement repair, including injection grouting materials, crystalline or cementitious waterproofing mortars, bonding agents and flexible joint sealants. Surfaces are cleaned and opened so the material can reach the leaking path instead of stopping at the paint. Our team treats wall-to-floor junctions, construction joints, lift holes, pipe sleeves and cracks as separate details because these are the places water usually enters. A single coating over an untreated joint will not last.',
      'We serve homes, shops, warehouses, hospitals, apartments and commercial buildings in Jharkhand, including owners who need basement leakage repair, foundation seepage treatment, wall dampness control or a waterproofing system for a new below-grade structure. We explain the likely cause, the repair steps and the limitations of each option before work starts. Where necessary, we coordinate with plumbers, contractors and structural teams so the waterproofing and building work do not clash.',
      'Call or WhatsApp 7070996655 with your location in Jharkhand and a short description of the dampness or leakage. We will discuss the basement, arrange a site inspection where needed and share a clear quote. Ask us about Sika and Fosroc materials for walls, floors and joints, and whether injection grouting is suitable for your leak.',
    ],
    process: [
      'Inspect walls, floors, joints, drainage and the source of moisture.',
      'Clean and open cracks and joints so repair materials can bond.',
      'Treat active leaks with grouting where needed, then apply the waterproofing system.',
      'Protect wall-to-floor junctions, pipe sleeves and construction joints.',
    ],
    commonCauses: [
      'Water pressure from soil moisture and rainwater against below-grade walls and floors.',
      'Leaks at construction joints, cold joints and wall-to-floor junctions.',
      'Cracks, lift holes and pipe sleeves without proper sealing.',
      'Failed old coatings or drainage problems that keep moisture trapped.',
    ],
    inspection: [
      'We inspect walls, floors, joints, pipe entries and drainage for the source of moisture.',
      'We check whether the problem is active seepage, condensation or a plumbing leak.',
      'We explain whether inside or outside treatment suits the site and what it can achieve.',
    ],
    maintenance: [
      'Keep drains, sumps and outlets clear so water does not collect.',
      'Repair cracks and damaged plaster before water finds a new path.',
      'Check wall-to-floor junctions, pipe sleeves and joints after heavy rain.',
      'Address plumbing leaks promptly so moisture does not spread.',
    ],
    propertyTypes: [
      'Homes and apartments',
      'Shops and warehouses',
      'Hospitals and institutions',
      'Commercial and mixed-use buildings',
    ],
    materials: [
      {
        name: 'GP2 Fosroc',
        use: 'Two-component polyurethane grout for precision filling and sealing of cracks and joints.',
      },
      {
        name: 'Sika Latex SBR',
        use: 'Bonding agent for waterproof plaster and repair mortar on basement walls and floors.',
      },
      {
        name: 'Sika Grout-214',
        use: 'Non-shrink cementitious grout for filling cavities and supporting repairs.',
      },
      {
        name: 'Fosroc Admixture',
        use: 'Concrete admixture to improve density and durability of basement repair mortar.',
      },
    ],
    keywords: ['basement', 'foundation', 'below-grade', 'injection grouting', 'damp wall'],
    testimonialKeywords: ['basement', 'damp', 'seepage'],
  },
  {
    slug: 'expansion-joint-waterproofing',
    name: 'Expansion Joint Waterproofing',
    breadcrumbName: 'Expansion Joint Waterproofing in Patna',
    serviceType: 'Expansion and movement joint waterproofing',
    location: 'Patna, Bihar',
    metaTitle: 'Expansion Joint Waterproofing in Patna | OSL Waterproofing',
    metaDescription:
      'Expansion joint waterproofing in Patna, Bihar. We seal movement joints on roofs, terraces and basements with flexible systems to stop leakage. Call 7070996655.',
    h1: 'Expansion Joint Waterproofing in Patna, Bihar',
    anchorText: 'Need expansion joint waterproofing in Patna? Contact our experts',
    summary:
      'Flexible expansion-joint sealing for roofs, terraces, basements and building structures in Patna, designed to move with the building while keeping water out.',
    description: [
      'Expansion joints allow a building to move with temperature changes and settlement. That movement is essential for the structure, but it also creates a direct path for water if the joint is not sealed correctly. Leaks often appear at roof joints, terrace junctions, basement walls and car-park slabs, and they can be difficult to trace because water travels inside the joint before showing up far from the source. Our expansion joint waterproofing service in Patna treats the whole joint assembly rather than covering it with a rigid patch.',
      'We inspect the joint width, depth, movement, backing material and condition of the adjacent concrete or masonry. Old sealant is removed where it has lost adhesion, and the joint faces are cleaned, primed and dried. A flexible sealant or membrane is then installed with a suitable backing rod so the material can stretch and compress without tearing. On roofs and terraces, the joint is integrated with the waterproofing layer so water cannot slip underneath the edge.',
      'Sika and Fosroc products are used across our joint repairs, including flexible sealants, primers, bonding agents and repair mortars. The correct product depends on whether the joint is indoors or outdoors, how wide it moves and whether it will be exposed to standing water or traffic. We also repair damaged concrete edges around the joint before sealing, because a good seal cannot hold on loose or crumbling material. Details at corners, changes of direction and pipe crossings are treated separately.',
      'Our team handles expansion joint waterproofing, joint sealing, leakage repair and movement-joint treatment for roofs, terraces, basements, podium slabs, car parks and commercial buildings in Patna and across Bihar. We work with builders, housing societies, facility teams and homeowners, and we can coordinate with other trades when a joint repair forms part of a larger waterproofing or renovation project. Every repair starts with a clear explanation of the joint condition and the proposed method.',
      'Call or WhatsApp 7070996655 with the location in Patna or elsewhere in Bihar and details of the joint or leak. We will discuss the site, arrange an inspection and share a clear scope and quote. Ask us which Sika and Fosroc sealant and joint system suits the movement expected at your building.',
    ],
    process: [
      'Inspect the joint, movement, backing material and nearby concrete.',
      'Remove failed sealant and repair damaged joint edges.',
      'Clean, prime and install the backing rod and flexible sealant.',
      'Check adhesion and water tightness, then protect the joint if needed.',
    ],
    commonCauses: [
      'Building movement from temperature change or settlement that stretches the joint.',
      'Aged, cracked or detached sealant that has lost adhesion.',
      'Damaged concrete edges beside the joint.',
      'Water trapped around the joint or a failed connection with the waterproofing layer.',
    ],
    inspection: [
      'We inspect joint width, depth, movement, backing material and the adjacent concrete.',
      'We check sealant adhesion, joint edges and surrounding waterproofing for leak paths.',
      'We explain whether the joint needs resealing, edge repair or a new membrane detail.',
    ],
    maintenance: [
      'Inspect joints before the monsoon and after any sign of movement.',
      'Replace cracked or detached sealant early before water reaches the structure.',
      'Keep roof joints clear of debris and standing water.',
      'Repair damaged concrete edges next to the joint before resealing.',
    ],
    propertyTypes: [
      'Roofs and terraces',
      'Basements and podium slabs',
      'Car parks and industrial floors',
      'Commercial and residential buildings',
    ],
    materials: [
      {
        name: 'Sika flexible sealant system',
        use: 'Movement-tolerant sealing for expansion joints exposed to weather and water.',
      },
      {
        name: 'Sika Latex SBR',
        use: 'Bonding agent for repair mortar around damaged joint edges.',
      },
      {
        name: 'GP2 Fosroc',
        use: 'Polyurethane grout for filling joint cavities and sealing active leaks.',
      },
      {
        name: 'Fosroc Admixture',
        use: 'Concrete admixture for durable repair mortar beside movement joints.',
      },
    ],
    keywords: ['expansion joint', 'expansion joints', 'movement joint', 'joint sealing'],
    testimonialKeywords: ['expansion', 'joint', 'leak'],
  },
]

export const SERVICE_FAQS: Record<string, ServiceFaq[]> = {
  'bathroom-waterproofing-patna': [
    {
      question: 'How long does bathroom waterproofing take in Patna?',
      answer:
        'Typically 2-3 days for a standard bathroom, including surface preparation, Sika/Fosroc coating application and curing time. Larger bathrooms or extra repairs may take longer.',
    },
    {
      question: 'Do you offer a warranty on toilet leakage repair?',
      answer:
        'Warranty terms depend on the scope, materials and site condition. We explain any applicable terms in writing before work begins.',
    },
    {
      question: 'Do you repair pipe-joint leaks and damp walls in Patna bathrooms?',
      answer:
        'Yes. We inspect the wet area, seal pipe joints and floor drains, repair damaged plaster, and apply a flexible waterproofing system before tiling.',
    },
  ],
  'terrace-waterproofing-bihar': [
    {
      question: 'How long does terrace waterproofing take in Bihar?',
      answer:
        'Most terrace waterproofing projects take 3-5 days, including surface preparation, crack repair, coating application and curing. The exact schedule depends on the terrace area and site conditions.',
    },
    {
      question: 'Which waterproofing system is best for a terrace in Bihar?',
      answer:
        'The right system depends on the slab condition, drainage, cracks and exposure. After inspection, we recommend a suitable cementitious, acrylic, polyurethane or membrane system.',
    },
    {
      question: 'Do you repair roof leakage and parapet seepage in Patna?',
      answer:
        'Yes. We handle roof leakage repair, parapet junction sealing, crack filling and old waterproofing replacement for homes and buildings across Patna and Bihar.',
    },
  ],
  'basement-waterproofing-jharkhand': [
    {
      question: 'How do you stop basement seepage in Jharkhand?',
      answer:
        'We inspect the walls, floor, joints and drainage first. Active leaks may need injection grouting, followed by a suitable cementitious or crystalline waterproofing system.',
    },
    {
      question: 'How long does basement waterproofing take in Jharkhand?',
      answer:
        'The duration depends on the basement size, water pressure and number of leaking joints. Most residential repairs take several days, and we share a clear schedule after inspection.',
    },
    {
      question: 'Can you repair damp basement walls and construction joints?',
      answer:
        'Yes. We treat wall-to-floor junctions, construction joints, pipe sleeves and cracks separately, then apply the repair mortar and waterproof coating suited to the site.',
    },
  ],
  'expansion-joint-waterproofing': [
    {
      question: 'How do you waterproof expansion joints in Patna?',
      answer:
        'We inspect the joint width, movement and condition, remove failed sealant, repair damaged edges, then install a backing rod and flexible sealant or membrane.',
    },
    {
      question: 'What causes leakage at expansion joints?',
      answer:
        'Building movement, aged or cracked sealant, damaged concrete edges and water trapped around the joint can all create leakage paths. Correct preparation and a flexible sealant help control it.',
    },
    {
      question: 'Do you seal expansion joints on roofs and terraces in Bihar?',
      answer:
        'Yes. We repair movement joints on roofs, terraces, basements and commercial buildings in Patna and across Bihar, and integrate them with the surrounding waterproofing layer.',
    },
  ],
}

export function getServicePage(slug: string): ServiceLanding | undefined {
  return SERVICE_PAGES.find((service) => service.slug === slug)
}

// Point each CMS service card at the closest static service page, or the directory.
export function serviceLinkFor(service: Pick<Service, 'name' | 'description'>): string {
  const text = `${service.name ?? ''} ${service.description ?? ''}`.toLowerCase()
  let best: { slug: string; score: number } | undefined
  for (const page of SERVICE_PAGES) {
    const score = page.keywords.reduce(
      (total, keyword) => total + (text.includes(keyword.toLowerCase()) ? 1 : 0),
      0,
    )
    if (score > 0 && (!best || score > best.score)) best = { slug: page.slug, score }
  }
  return best ? `/services/${best.slug}` : '/services'
}

export function relatedServicePagesForBlog(
  blog: Pick<Blog, 'title' | 'slug' | 'content' | 'meta_desc'>,
): ServiceLanding[] {
  const text = `${blog.title} ${blog.slug} ${blog.meta_desc ?? ''} ${blog.content ?? ''}`.toLowerCase()
  const scored = SERVICE_PAGES.map((service) => ({
    service,
    score: service.keywords.reduce(
      (total, keyword) => total + (text.includes(keyword.toLowerCase()) ? 1 : 0),
      0,
    ),
  }))

  const matched = scored
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .map(({ service }) => service)

  const fallback = SERVICE_PAGES.filter((service) => !matched.includes(service))
  return [...matched, ...fallback].slice(0, 3)
}

export function relatedBlogsForService(service: ServiceLanding, blogs: Blog[]): Blog[] {
  return blogs
    .filter(isPublishableBlog)
    .map((blog) => {
      const text = `${blog.title} ${blog.slug} ${blog.meta_desc ?? ''} ${blog.content ?? ''}`.toLowerCase()
      const score = service.keywords.reduce(
        (total, keyword) => total + (text.includes(keyword.toLowerCase()) ? 1 : 0),
        0,
      )
      return { blog, score }
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ blog }) => blog)
}
