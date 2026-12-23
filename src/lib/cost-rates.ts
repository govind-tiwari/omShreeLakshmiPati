export interface CostRate {
  slug: string
  service: string
  hindi: string
  rate: number
  unit: 'sq ft' | 'running ft'
  unitLabel: string
  serviceHref?: string
  note: string
}

/** Owner-confirmed starting rates (2026-12-23). Final quote after site inspection. */
export const COST_RATES: CostRate[] = [
  {
    slug: 'terrace-roof',
    service: 'Terrace / Roof Waterproofing',
    hindi: 'Chhat waterproofing',
    rate: 35,
    unit: 'sq ft',
    unitLabel: '₹35 per sq ft',
    serviceHref: '/services/terrace-waterproofing-bihar',
    note: 'Chhat leakage, terrace seepage aur roof coating ke liye starting rate. Cracks, purani coating ki halat aur drain points dekh kar final rate tay hota hai.',
  },
  {
    slug: 'bathroom',
    service: 'Bathroom Waterproofing',
    hindi: 'Bathroom leakage waterproofing',
    rate: 45,
    unit: 'sq ft',
    unitLabel: '₹45 per sq ft',
    serviceHref: '/services/bathroom-waterproofing-patna',
    note: 'Bathroom/toilet floor aur wall waterproofing ka starting rate. Tiles todna padega ya bina tode hoga, ye inspection me clear hota hai.',
  },
  {
    slug: 'basement',
    service: 'Basement Waterproofing',
    hindi: 'Basement seepage waterproofing',
    rate: 60,
    unit: 'sq ft',
    unitLabel: '₹60 per sq ft',
    serviceHref: '/services/basement-waterproofing-jharkhand',
    note: 'Basement aur foundation seepage ke liye starting rate. Paani ka pressure aur treatment method (coating/grouting) rate badal sakta hai.',
  },
  {
    slug: 'wall-seepage',
    service: 'Wall Seepage Treatment',
    hindi: 'Deewar seelan ka ilaaj',
    rate: 30,
    unit: 'sq ft',
    unitLabel: '₹30 per sq ft',
    serviceHref: '/services/wall-seepage-treatment',
    note: 'Deewar me seelan/dampness treatment ka starting rate. Seelan ka kaaran (baarish, pipe leakage ya rising damp) pehle pehchana jata hai.',
  },
  {
    slug: 'water-tank',
    service: 'Water Tank Waterproofing',
    hindi: 'Pani tanki waterproofing',
    rate: 40,
    unit: 'sq ft',
    unitLabel: '₹40 per sq ft',
    serviceHref: '/services/water-tank-waterproofing',
    note: 'Underground/overhead water tank waterproofing ka starting rate. Tank ka size aur andar ki surface condition final quote tay karti hai.',
  },
  {
    slug: 'brick-bat-coba',
    service: 'Brick-Bat Coba',
    hindi: 'Brick bat coba waterproofing',
    rate: 85,
    unit: 'sq ft',
    unitLabel: '₹85 per sq ft',
    note: 'Terrace par brick-bat coba (slope + waterproofing layer) ka starting rate. Slope aur thickness ke hisaab se final rate banta hai.',
  },
  {
    slug: 'expansion-joint',
    service: 'Expansion Joint Treatment',
    hindi: 'Expansion joint sealing',
    rate: 100,
    unit: 'running ft',
    unitLabel: '₹100 per running ft',
    serviceHref: '/services/expansion-joint-waterproofing',
    note: 'Expansion/movement joint sealing ka starting rate per running foot. Joint ki width aur purana sealant hatana rate ko affect karta hai.',
  },
  {
    slug: 'injection-grouting',
    service: 'Injection Grouting',
    hindi: 'PU injection grouting',
    rate: 100,
    unit: 'running ft',
    unitLabel: '₹100 per running ft',
    serviceHref: '/services/injection-grouting',
    note: 'Crack aur leakage points me injection grouting ka starting rate per running foot. Points ki sankhya inspection ke baad confirm hoti hai.',
  },
]

export const COST_FAQS = [
  {
    question: 'Patna me waterproofing ka rate per sq ft kitna hai?',
    answer:
      'OSL ke starting rates: terrace/chhat ₹35, bathroom ₹45, basement ₹60, wall seepage ₹30, water tank ₹40 aur brick-bat coba ₹85 per sq ft. Expansion joint aur injection grouting ₹100 per running ft se shuru hote hain. Ye starting rates hain — final quote site inspection ke baad milta hai.',
  },
  {
    question: 'Kya rate me material aur labour dono shamil hain?',
    answer:
      'Haan, rates me aam taur par material aur labour dono shamil hote hain. GST alag se lagta hai, jaisa applicable ho. Koi extra kaam (jaise tiles todna ya plaster repair) ho to woh quote me pehle bata diya jata hai.',
  },
  {
    question: 'Chhat waterproofing price Patna me kitna padega?',
    answer:
      'Chhat/terrace waterproofing ₹35 per sq ft se shuru hoti hai. Example: 1000 sq ft chhat ka starting estimate lagbhag ₹35,000 banta hai. Asli rate chhat ki condition, cracks aur chune gaye material par depend karta hai — free inspection ke baad final quotation milta hai.',
  },
  {
    question: 'Site inspection ka charge kitna hai?',
    answer:
      'Patna aur aas-paas ke primary service area me site inspection free hai. Door ke locations par minimum job value aur inspection terms location aur project size dekh kar pehle discuss kar liye jate hain.',
  },
  {
    question: 'Quotation kitne din valid rehta hai?',
    answer:
      'Hamari quotation 15 din tak valid rehti hai. Final price site condition, area, material aur treatment method par depend karti hai, isliye inspection ke baad diya gaya quote hi final mana jata hai.',
  },
  {
    question: 'Minimum job size kitna hai?',
    answer:
      'Minimum job value service aur location par depend karti hai. Patna ke andar chhote kaam bhi liye jate hain; door ke shehron ke liye project size dekh kar pehle baat kar li jati hai. Call/WhatsApp 7070996655 par apna area aur kaam batayein.',
  },
]
