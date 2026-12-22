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
    keywords: ['bathroom', 'toilet', 'shower', 'bathroom waterproofing', 'toilet waterproofing', 'bathroom leakage', 'toilet leakage', 'bathroom seepage', 'toilet seepage', 'bathroom waterproofing patna'],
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
    keywords: ['terrace', 'roof', 'rooftop', 'chhat', 'parapet', 'terrace leakage', 'roof leakage', 'chhat waterproofing', 'roof waterproofing bihar', 'terrace waterproofing patna'],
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
    keywords: ['basement', 'foundation', 'below-grade', 'injection grouting', 'damp wall', 'basement leakage', 'foundation waterproofing', 'basement seepage', 'injection grouting jharkhand'],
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
    keywords: ['expansion joint', 'expansion joints', 'movement joint', 'joint sealing', 'expansion joint leakage', 'joint sealing patna', 'expansion joint waterproofing bihar'],
    testimonialKeywords: ['expansion', 'joint', 'leak'],
  },
  {
    slug: 'wall-seepage-treatment',
    name: 'Wall Seepage Treatment',
    breadcrumbName: 'Wall Seepage Treatment',
    serviceType: 'Wall seepage and damp wall treatment',
    location: 'Patna, Bihar & Jharkhand',
    metaTitle: 'Wall Seepage Treatment in Patna, Bihar & Jharkhand | OSL Waterproofing',
    metaDescription:
      'Wall seepage and damp wall treatment in Patna, Bihar and Jharkhand. We trace the water source, repair cracks and apply suitable waterproof coatings. Call 7070996655.',
    h1: 'Wall Seepage Treatment in Patna, Bihar & Jharkhand',
    anchorText: 'Need wall seepage treatment in Patna, Bihar or Jharkhand? Contact our experts',
    summary:
      'Damp wall diagnosis and repair for homes, apartments and commercial buildings, with crack treatment, grouting and breathable waterproof coatings.',
    description: [
      'Wall seepage is a symptom, not the full problem. Water may enter from a terrace parapet, a bathroom on the floor above, a leaking pipe, a window sill or groundwater at the base of the wall. It then travels through the masonry and appears as a damp patch, salt deposit, peeling paint or dark line on the interior surface. Our wall seepage treatment in Patna, Bihar and Jharkhand starts by tracing the source before any coating is applied.',
      'We inspect the affected wall on both faces where possible. We check cracks, plaster condition, pipe entries, window joints and the surrounding floor or terrace. If the leak is active, we may use injection grouting to fill the path before opening and repairing the damaged plaster. For damp masonry, we remove loose finish, treat salt-affected areas, fill cracks and apply a breathable waterproof coating or cementitious system that allows the wall to dry without trapping moisture.',
      'The right repair depends on the wall type, the water source and whether the wall is exposed to rain or soil. We use Sika and Fosroc repair materials, bonding agents and flexible coatings where they suit the site, and we explain what the treatment can and cannot solve. If the source is a plumbing leak or a failed terrace, we address that first so the new wall finish is not damaged again.',
    ],
    process: [
      'Trace the water source and inspect the wall, joints and nearby wet areas.',
      'Remove loose plaster and salt-damaged finish, then open and repair cracks.',
      'Treat active leaks with grouting where needed and seal pipe or window joints.',
      'Apply the selected waterproof coating and cure it before repainting.',
    ],
    commonCauses: [
      'Water entering from a terrace, parapet, bathroom or plumbing leak above.',
      'Cracks and failed joints around windows, pipes and wall corners.',
      'Ground moisture rising through the base of the wall.',
      'Old paint or cement layers that trap moisture and push salts to the surface.',
    ],
    inspection: [
      'We inspect both sides of the wall where access allows and check nearby wet areas.',
      'We look for active seepage, salt deposits, hollow plaster and leaking pipe or window joints.',
      'We explain the likely source and whether grouting, coating or source repair is needed.',
    ],
    maintenance: [
      'Fix plumbing leaks and terrace or bathroom seepage before repainting a damp wall.',
      'Repair new cracks and damaged plaster early so water does not spread.',
      'Keep window sills, drains and pipe entries sealed and clear of water.',
      'Use a breathable paint suited to the repaired wall after the coating has cured.',
    ],
    propertyTypes: [
      'Homes and apartments',
      'Shops and offices',
      'Schools and institutions',
      'Commercial and mixed-use buildings',
    ],
    materials: [
      { name: 'Sika Latex SBR', use: 'Bonding agent for waterproof plaster and repair mortar on damp walls.' },
      { name: 'Sika Sikalatex Power', use: 'Flexible latex compound for crack bridging and waterproof coatings.' },
      { name: 'Fosroc Admixture', use: 'Concrete admixture for denser, more durable repair mortar.' },
      { name: 'Fiberglass Mesh', use: 'Reinforcement at cracks, corners and changes in wall surface.' },
    ],
    keywords: ['wall seepage', 'damp wall', 'wall waterproofing', 'seepage treatment', 'wall leakage'],
    testimonialKeywords: ['wall', 'damp', 'seepage'],
  },
  {
    slug: 'water-tank-waterproofing',
    name: 'Water Tank Waterproofing',
    breadcrumbName: 'Water Tank Waterproofing',
    serviceType: 'Water tank waterproofing and leakage repair',
    location: 'Patna, Bihar & Jharkhand',
    metaTitle: 'Water Tank Waterproofing in Patna, Bihar & Jharkhand | OSL Waterproofing',
    metaDescription:
      'Water tank waterproofing and leakage repair for overhead and underground tanks in Patna, Bihar and Jharkhand. Surface preparation, joint sealing and suitable coatings. Call 7070996655.',
    h1: 'Water Tank Waterproofing in Patna, Bihar & Jharkhand',
    anchorText: 'Need water tank waterproofing in Patna, Bihar or Jharkhand? Contact our experts',
    summary:
      'Leak-proof overhead and underground water tanks with surface preparation, joint sealing and coatings selected for the tank’s intended use.',
    description: [
      'A leaking water tank wastes water and can damage the slab, walls and electrical points around it. Overhead tanks often leak at the base, pipe entries or construction joints, while underground tanks can draw in groundwater through cracks and cold joints. Our water tank waterproofing service in Patna, Bihar and Jharkhand inspects the tank inside and outside where access allows, then recommends a repair method for the actual leak path.',
      'The tank is drained and cleaned before work. Loose plaster and damaged concrete are removed, cracks and joints are opened and filled, and pipe sleeves are sealed. The selected coating must suit the tank’s intended use. For potable water storage, we discuss coatings rated for that use and follow the manufacturer’s instructions for application, curing and flushing. For non-potable tanks, a suitable cementitious or flexible waterproofing system can be used.',
      'We use Sika and Fosroc repair materials, grouts and waterproof coatings where they fit the site. After the coating cures, we check the tank for leaks where possible and explain how long to wait before refilling. If the tank has structural cracks or a badly damaged base, we explain the limitation of a coating-only repair and suggest the next step.',
    ],
    process: [
      'Drain, clean and inspect the tank, joints, pipe entries and base.',
      'Remove loose plaster and repair cracks, cold joints and damaged concrete.',
      'Seal pipe sleeves and corners, then apply the selected tank coating.',
      'Cure and check for leaks before refilling the tank.',
    ],
    commonCauses: [
      'Cracks and cold joints in the tank walls or base.',
      'Leaking pipe entries, overflow pipes and outlet sleeves.',
      'Failed old coatings or loose plaster inside the tank.',
      'Groundwater pressure around underground tanks.',
    ],
    inspection: [
      'We inspect the tank interior, base, walls, joints and pipe entries where access allows.',
      'We check for active leaks, hollow plaster, cracks and failed old coatings.',
      'We confirm whether the tank is for potable or non-potable use before recommending a coating.',
    ],
    maintenance: [
      'Clean the tank on a regular schedule and remove silt or debris.',
      'Check pipe entries and outlet joints after plumbing work.',
      'Repair cracks and loose plaster before they spread.',
      'Do not refill the tank until the coating has cured for the recommended time.',
    ],
    propertyTypes: [
      'Homes and apartments',
      'Hotels and guest houses',
      'Schools and hospitals',
      'Commercial and industrial buildings',
    ],
    materials: [
      { name: 'Sika Latex SBR', use: 'Bonding agent for repair mortar and waterproof plaster in water tanks.' },
      { name: 'Fosroc crystalline waterproofing', use: 'Cementitious treatment for cracks and damp concrete where suitable.' },
      { name: 'Sika Grout-214', use: 'Non-shrink grout for filling cavities and repairing damaged tank sections.' },
      { name: 'Fiberglass Mesh', use: 'Reinforcement at corners, joints and pipe entries.' },
    ],
    keywords: ['water tank', 'water tank waterproofing', 'tank leakage', 'overhead water tank', 'underground water tank'],
    testimonialKeywords: ['tank', 'water tank', 'leak'],
  },
  {
    slug: 'injection-grouting',
    name: 'Injection Grouting',
    breadcrumbName: 'Injection Grouting',
    serviceType: 'Injection grouting and crack repair',
    location: 'Patna, Bihar & Jharkhand',
    metaTitle: 'Injection Grouting for Leakage Repair in Patna, Bihar & Jharkhand | OSL Waterproofing',
    metaDescription:
      'Injection grouting for active leaks, cracks and joints in basements, walls, roofs and water tanks across Patna, Bihar and Jharkhand. Call 7070996655.',
    h1: 'Injection Grouting for Leakage Repair in Patna, Bihar & Jharkhand',
    anchorText: 'Need injection grouting for a leaking crack or joint? Contact our experts',
    summary:
      'Targeted injection grouting for active leaks, cracks and construction joints in basements, walls, roofs and water-retaining structures.',
    description: [
      'Injection grouting fills a leak path from inside the crack or joint. It is useful when water is coming through a basement wall, a construction joint, a roof crack or a tank wall and a surface coating alone will not stop the flow. Our injection grouting service in Patna, Bihar and Jharkhand starts by finding the active leak and checking whether the crack is stable enough for grouting.',
      'We clean the surface, expose the crack or joint and install injection ports along the leak path. Depending on the site, we use a polyurethane grout that reacts with water or a cementitious grout for wider voids. The grout is injected under controlled pressure so it fills the crack without damaging the surrounding concrete. After the leak stops, we remove the ports, seal the surface and apply a suitable protective coating where needed.',
      'Grouting works best when the water path is clear and the structure is sound. If the wall is crumbling, the crack is moving or the leak comes from a pipe, we explain the limitation and suggest the right repair first. We use Fosroc and Sika grouting materials where suitable and follow the product instructions for mixing, pressure and curing.',
    ],
    process: [
      'Find the active leak and inspect the crack, joint and surrounding structure.',
      'Clean the surface and install injection ports along the leak path.',
      'Inject the selected grout under controlled pressure to fill the void.',
      'Remove ports, seal the surface and apply a protective coating if needed.',
    ],
    commonCauses: [
      'Active leaks through cracks, construction joints and cold joints.',
      'Water entering around pipe sleeves and wall-to-floor junctions.',
      'Voids behind basement walls or under water-retaining structures.',
      'Failed surface repairs that did not reach the water path.',
    ],
    inspection: [
      'We inspect the crack or joint, water flow and condition of the surrounding concrete.',
      'We check whether the leak is active and whether the structure is sound enough for grouting.',
      'We explain whether injection grouting is suitable or whether another repair is needed first.',
    ],
    maintenance: [
      'Check treated cracks and joints after heavy rain or water pressure changes.',
      'Repair new cracks early before they become active leaks.',
      'Keep drains and outlets clear so water does not build up behind the wall.',
      'Avoid drilling or cutting through a treated joint without checking the repair.',
    ],
    propertyTypes: [
      'Basements and retaining walls',
      'Roofs and terraces',
      'Water tanks and water-retaining structures',
      'Commercial and residential buildings',
    ],
    materials: [
      { name: 'GP2 Fosroc', use: 'Two-component polyurethane grout for sealing active cracks and joints.' },
      { name: 'Sika Grout-214', use: 'Non-shrink cementitious grout for wider voids and cavities.' },
      { name: 'Sika Latex SBR', use: 'Bonding agent for repair mortar after grouting.' },
      { name: 'Fosroc Admixture', use: 'Concrete admixture for durable repair mortar around treated areas.' },
    ],
    keywords: ['injection grouting', 'grouting', 'crack repair', 'leakage repair', 'pu grouting'],
    testimonialKeywords: ['grouting', 'crack', 'leak'],
  },
  {
    slug: 'waterproofing-contractor-bihar',
    name: 'Waterproofing Contractor',
    breadcrumbName: 'Waterproofing Contractor in Bihar',
    serviceType: 'Waterproofing contractor services',
    location: 'Bihar',
    metaTitle: 'Waterproofing Contractor in Bihar | OSL Waterproofing',
    metaDescription:
      'Waterproofing contractor in Bihar for roofs, terraces, bathrooms, basements, walls and water tanks. Site inspection, clear scope and Sika/Fosroc systems. Call 7070996655.',
    h1: 'Waterproofing Contractor in Bihar',
    anchorText: 'Need a waterproofing contractor in Bihar? Contact our experts',
    summary:
      'Waterproofing contractor for homes, apartments, shops and commercial buildings across Bihar, with site inspection and a clear repair scope.',
    description: [
      'OSL Waterproofing Solution & Chemicals works as a waterproofing contractor for homes, apartments, shops, schools and commercial buildings across Bihar. Our main office is in Patna, and projects outside Patna are accepted after we confirm the location, site condition and team availability. We handle terrace and roof leaks, bathroom seepage, basement dampness, wall seepage, water tank leakage and expansion joint repairs.',
      'Every project starts with a site inspection. We check where the water enters, how far it has spread and whether the source is a crack, a joint, a pipe or a failed old coating. Then we explain the repair options, the materials we plan to use and the sequence of work. This helps the building owner compare a spot repair with a longer-lasting treatment and avoid painting over an active leak.',
      'Our team uses Sika and Fosroc systems where they suit the site, including repair mortars, bonding agents, flexible coatings, sealants and grouting materials. We serve Patna, Rajgir, Gaya, Sasaram, Biharsharif, Purnia, Darbhanga, Ara, Buxar, Hajipur, Bhagalpur and other locations in Bihar subject to project confirmation. Call or WhatsApp 7070996655 with the property location and a short description of the problem.',
    ],
    process: [
      'Share the property location, photos and a short description of the leak.',
      'Confirm service availability for the location in Bihar.',
      'Inspect the site and identify the water source and repair scope.',
      'Share a clear quote, complete the work and test the treated area.',
    ],
    commonCauses: [
      'Terrace and roof leakage after monsoon or long dry spells.',
      'Bathroom, toilet and pipe-joint seepage.',
      'Basement and foundation dampness from groundwater or poor drainage.',
      'Wall cracks, expansion joints and failed old waterproofing.',
    ],
    inspection: [
      'We inspect the affected area, nearby walls and the likely water source.',
      'We check cracks, joints, pipe entries and failed old coatings.',
      'We confirm service availability for your location in Bihar before booking.',
    ],
    maintenance: [
      'Clear terrace drains and check parapet joints before the monsoon.',
      'Repair plumbing leaks and cracked tile joints early.',
      'Keep basement drains and sumps clear of water.',
      'Schedule an inspection after heavy rain if damp patches return.',
    ],
    propertyTypes: [
      'Homes and apartments',
      'Shops and offices',
      'Schools and institutions',
      'Commercial and industrial buildings',
    ],
    materials: [
      { name: 'Sika Latex SBR', use: 'Bonding agent for repair mortar and waterproof plaster.' },
      { name: 'Sika Sikalatex Power', use: 'Flexible latex compound for crack bridging and waterproof coatings.' },
      { name: 'GP2 Fosroc', use: 'Polyurethane grout for active cracks and joints where suitable.' },
      { name: 'Fosroc Admixture', use: 'Concrete admixture for durable repair mortar.' },
    ],
    keywords: ['waterproofing contractor in bihar', 'waterproofing company in bihar', 'waterproofing services in bihar', 'waterproofing in bihar', 'waterproofing contractor bihar'],
    testimonialKeywords: ['bihar', 'patna', 'waterproofing'],
  },
  {
    slug: 'waterproofing-contractor-jharkhand',
    name: 'Waterproofing Contractor',
    breadcrumbName: 'Waterproofing Contractor in Jharkhand',
    serviceType: 'Waterproofing contractor services',
    location: 'Jharkhand',
    metaTitle: 'Waterproofing Contractor in Jharkhand | OSL Waterproofing',
    metaDescription:
      'Waterproofing contractor in Jharkhand for basement, roof, terrace, bathroom and wall seepage. Site inspection and clear scope. Call 7070996655.',
    h1: 'Waterproofing Contractor in Jharkhand',
    anchorText: 'Need a waterproofing contractor in Jharkhand? Contact our experts',
    summary:
      'Waterproofing contractor for homes, shops, apartments and commercial buildings in Jharkhand, with practical repair for seepage, damp walls and leaking joints.',
    description: [
      'OSL Waterproofing Solution & Chemicals accepts waterproofing projects in Jharkhand for homes, shops, apartments, hospitals and commercial buildings. Our main office is in Patna, Bihar, and projects in Jharkhand are confirmed after we review the location, site condition and team availability. We handle basement seepage, roof and terrace leakage, bathroom dampness, wall cracks and expansion joint repairs.',
      'Basements and ground-floor walls in Jharkhand often face water pressure from soil and rainwater. We inspect the walls, floor, construction joints, pipe sleeves and drainage before recommending a repair. Where water is actively entering a crack or joint, injection grouting may be used first, followed by a suitable cementitious or flexible waterproofing system. Surface painting alone will not stop an active leak.',
      'Our team uses Sika and Fosroc repair materials where they suit the site. We serve Ranchi and nearby areas, and project locations such as Bokaro, Deoghar, Hazaribagh and other parts of Jharkhand are subject to confirmation. Call or WhatsApp 7070996655 with the property location and details of the leakage so we can discuss the next step.',
    ],
    process: [
      'Share the property location, photos and details of the leakage.',
      'Confirm service availability for the location in Jharkhand.',
      'Inspect the site and identify the water source and repair scope.',
      'Share a clear quote, complete the work and test the treated area.',
    ],
    commonCauses: [
      'Basement and foundation seepage from soil moisture or poor drainage.',
      'Roof and terrace leakage at parapet joints and cracks.',
      'Bathroom and toilet seepage through tile joints and pipe entries.',
      'Wall cracks and failed expansion joint seals.',
    ],
    inspection: [
      'We inspect the affected walls, floor, joints and drainage.',
      'We check whether the moisture is active seepage, condensation or a plumbing leak.',
      'We confirm service availability for your location in Jharkhand before booking.',
    ],
    maintenance: [
      'Keep basement drains and sumps clear so water does not collect.',
      'Repair cracks and damaged plaster before the next monsoon.',
      'Check terrace parapet joints and pipe entries for damaged sealant.',
      'Fix plumbing leaks promptly so moisture does not spread into walls.',
    ],
    propertyTypes: [
      'Homes and apartments',
      'Shops and warehouses',
      'Hospitals and institutions',
      'Commercial and mixed-use buildings',
    ],
    materials: [
      { name: 'GP2 Fosroc', use: 'Polyurethane grout for active cracks and construction joints where suitable.' },
      { name: 'Sika Latex SBR', use: 'Bonding agent for repair mortar and waterproof plaster.' },
      { name: 'Sika Grout-214', use: 'Non-shrink cementitious grout for filling cavities and voids.' },
      { name: 'Fosroc Admixture', use: 'Concrete admixture for durable repair mortar.' },
    ],
    keywords: ['waterproofing contractor in jharkhand', 'waterproofing company in jharkhand', 'waterproofing services in jharkhand', 'waterproofing in jharkhand', 'waterproofing contractor jharkhand'],
    testimonialKeywords: ['jharkhand', 'ranchi', 'basement'],
  },
  {
    slug: 'waterproofing-contractor-uttar-pradesh',
    name: 'Waterproofing Contractor',
    breadcrumbName: 'Waterproofing Contractor in Uttar Pradesh',
    serviceType: 'Waterproofing contractor services',
    location: 'Uttar Pradesh',
    metaTitle: 'Waterproofing Contractor in Uttar Pradesh | OSL Waterproofing',
    metaDescription:
      'Waterproofing contractor in Uttar Pradesh for roof, terrace, bathroom, basement and wall seepage. Site inspection and clear scope. Call 7070996655.',
    h1: 'Waterproofing Contractor in Uttar Pradesh',
    anchorText: 'Need a waterproofing contractor in Uttar Pradesh? Contact our experts',
    summary:
      'Waterproofing contractor for homes, shops, apartments and commercial buildings in Uttar Pradesh, with inspection-led repair for leakage and dampness.',
    description: [
      'OSL Waterproofing Solution & Chemicals accepts waterproofing projects in Uttar Pradesh for homes, shops, apartments, offices and commercial buildings. Our main office is in Patna, Bihar, and projects in Uttar Pradesh are confirmed after we review the location, site condition and team availability. We handle terrace and roof leakage, bathroom seepage, basement dampness, wall cracks and expansion joint repairs.',
      'We inspect the site before recommending a repair. For a terrace leak, we check the slab, parapet, slope, drains and existing waterproofing. For a bathroom or wall leak, we trace the water source and check pipe joints, tile joints and cracks. Then we explain the repair options and the materials we plan to use, so the scope is clear before work begins.',
      'Our team uses Sika and Fosroc repair materials where they suit the site. We serve Lucknow, Varanasi and nearby areas subject to project confirmation, and other locations in Uttar Pradesh are reviewed case by case. Call or WhatsApp 7070996655 with the property location and details of the leakage so we can discuss the next step.',
    ],
    process: [
      'Share the property location, photos and details of the leakage.',
      'Confirm service availability for the location in Uttar Pradesh.',
      'Inspect the site and identify the water source and repair scope.',
      'Share a clear quote, complete the work and test the treated area.',
    ],
    commonCauses: [
      'Terrace and roof leakage at parapet joints and cracks.',
      'Bathroom and toilet seepage through tile joints and pipe entries.',
      'Wall seepage from failed joints, cracks or plumbing leaks.',
      'Basement dampness from groundwater or poor drainage.',
    ],
    inspection: [
      'We inspect the affected area, nearby walls and the likely water source.',
      'We check cracks, joints, pipe entries and failed old coatings.',
      'We confirm service availability for your location in Uttar Pradesh before booking.',
    ],
    maintenance: [
      'Clear terrace drains and check parapet joints before the monsoon.',
      'Repair plumbing leaks and cracked tile joints early.',
      'Keep basement drains and sumps clear of water.',
      'Schedule an inspection after heavy rain if damp patches return.',
    ],
    propertyTypes: [
      'Homes and apartments',
      'Shops and offices',
      'Schools and institutions',
      'Commercial and industrial buildings',
    ],
    materials: [
      { name: 'Sika Latex SBR', use: 'Bonding agent for repair mortar and waterproof plaster.' },
      { name: 'Sika Sikalatex Power', use: 'Flexible latex compound for crack bridging and waterproof coatings.' },
      { name: 'GP2 Fosroc', use: 'Polyurethane grout for active cracks and joints where suitable.' },
      { name: 'Fosroc Admixture', use: 'Concrete admixture for durable repair mortar.' },
    ],
    keywords: ['waterproofing contractor in uttar pradesh', 'waterproofing company in uttar pradesh', 'waterproofing services in uttar pradesh', 'waterproofing in uttar pradesh', 'waterproofing contractor uttar pradesh'],
    testimonialKeywords: ['uttar pradesh', 'lucknow', 'varanasi'],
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
  'wall-seepage-treatment': [
    {
      question: 'How do you find the source of wall seepage?',
      answer:
        'We inspect both faces of the wall where access allows, check nearby terraces, bathrooms, pipe joints and window joints, and trace the damp path before recommending a repair.',
    },
    {
      question: 'Can you treat a damp wall without breaking the whole wall?',
      answer:
        'Sometimes. It depends on the water source, salt damage and plaster condition. We remove only the damaged areas, repair cracks and apply a coating suited to the wall.',
    },
    {
      question: 'Do you handle wall seepage in Bihar and Jharkhand?',
      answer:
        'Yes, subject to site and location confirmation. Our main office is in Patna, and we accept projects in nearby areas after reviewing the scope.',
    },
  ],
  'water-tank-waterproofing': [
    {
      question: 'Can you waterproof an overhead water tank without removing it?',
      answer:
        'Yes. The tank is drained and cleaned, then repaired from inside and outside where access allows. The method depends on the tank condition and the leak path.',
    },
    {
      question: 'Do you use coatings suitable for drinking water storage?',
      answer:
        'For potable water tanks, we discuss coatings rated for that use and follow the manufacturer instructions for application, curing and flushing. Confirm the intended use before work starts.',
    },
    {
      question: 'How long should I wait before refilling the tank?',
      answer:
        'Wait until the coating has cured for the time recommended for the selected product. We explain the waiting period and check for leaks before refilling where possible.',
    },
  ],
  'injection-grouting': [
    {
      question: 'When is injection grouting needed?',
      answer:
        'Injection grouting is useful for active leaks through cracks, construction joints or cold joints where a surface coating alone will not stop the water.',
    },
    {
      question: 'Can grouting stop a basement leak?',
      answer:
        'Often it can help when the leak path is clear and the structure is sound. If the leak comes from a pipe or the wall is crumbling, we address that source first.',
    },
    {
      question: 'Do you provide injection grouting in Bihar and Jharkhand?',
      answer:
        'Yes, subject to site and location confirmation. We use polyurethane or cementitious grout depending on the crack, void and water flow.',
    },
  ],
  'waterproofing-contractor-bihar': [
    {
      question: 'Do you have an office in every city in Bihar?',
      answer:
        'No. Our main office is in Patna. We accept projects across Bihar after confirming the location, site condition and team availability.',
    },
    {
      question: 'Which waterproofing services do you handle in Bihar?',
      answer:
        'We handle terrace and roof leakage, bathroom and toilet seepage, basement and foundation dampness, wall seepage, water tank leakage and expansion joint repairs.',
    },
    {
      question: 'How do I book a waterproofing inspection in Bihar?',
      answer:
        'Call or WhatsApp 7070996655 with the property location, photos and a short description of the leak. We will confirm availability and discuss the next step.',
    },
  ],
  'waterproofing-contractor-jharkhand': [
    {
      question: 'Do you serve Ranchi and other parts of Jharkhand?',
      answer:
        'Yes, subject to project confirmation. Our main office is in Patna, Bihar, and we review the location, site condition and team availability before booking.',
    },
    {
      question: 'How do you treat basement seepage in Jharkhand?',
      answer:
        'We inspect the walls, floor, joints and drainage first. Active leaks may need injection grouting, followed by a suitable cementitious or flexible waterproofing system.',
    },
    {
      question: 'Do you have a local office in Jharkhand?',
      answer:
        'No. We do not claim a local office or branch in Jharkhand. Projects are handled from our Patna office subject to site and location confirmation.',
    },
  ],
  'waterproofing-contractor-uttar-pradesh': [
    {
      question: 'Do you serve Lucknow and Varanasi in Uttar Pradesh?',
      answer:
        'Yes, subject to project confirmation. Our main office is in Patna, Bihar, and we review the location, site condition and team availability before booking.',
    },
    {
      question: 'Which services are available in Uttar Pradesh?',
      answer:
        'We handle terrace and roof leakage, bathroom and toilet seepage, basement dampness, wall seepage, water tank leakage and expansion joint repairs.',
    },
    {
      question: 'Do you have a local office in Uttar Pradesh?',
      answer:
        'No. We do not claim a local office or branch in Uttar Pradesh. Projects are handled from our Patna office subject to site and location confirmation.',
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
