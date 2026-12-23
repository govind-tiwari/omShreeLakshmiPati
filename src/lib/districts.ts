/**
 * District coverage data (Phase 1, 2026-12-23).
 * Owner confirmed OSL genuinely serves all Bihar/Jharkhand/UP districts
 * for suitable project size. Add later phases by appending to DISTRICT_PAGES;
 * state hubs list every district and link pages that exist.
 * Existing blog location pages are linked, not duplicated (cannibalisation).
 */
export interface DistrictPage {
  city: string
  district: string
  state: string
  slug: string
  localities: string[]
  context: string
  problemNote: string
  nearby: { label: string; href: string }[]
  faqs: { question: string; answer: string }[]
}

export interface StateHub {
  state: string
  slug: string
  districts: string[]
  /** district name -> existing/new page href */
  links: Record<string, string>
  intro: string
}

const rateFaq = (city: string) => ({
  question: `${city} me waterproofing ka rate per sq ft kitna hai?`,
  answer: `OSL ke starting rates ${city} ke liye bhi wahi hain: terrace/chhat ₹35, bathroom ₹45, basement ₹60, wall seepage ₹30, water tank ₹40 aur brick-bat coba ₹85 per sq ft; expansion joint aur injection grouting ₹100 per running ft. Material+labour aam taur par shamil, GST extra. Final quote site inspection ke baad milta hai.`,
})
const travelFaq = (city: string) => ({
  question: `Kya OSL ki team Patna se ${city} aakar kaam karegi?`,
  answer: `Haan. OSL Patna based hai aur ${city} samet Bihar, Jharkhand aur Uttar Pradesh ke sabhi districts me suitable project size par kaam karta hai. Chhote kaam ke liye pehle call/WhatsApp 7070996655 par area aur kaam bata dein — minimum job value location aur service dekh kar pehle clear kar di jati hai.`,
})
const warrantyFaq = (city: string) => ({
  question: `${city} me waterproofing par warranty milti hai kya?`,
  answer:
    'Eligible projects par written warranty di jati hai, jo service aur treatment par depend karti hai. Warranty agreed waterproofing work ke defects ko cover karti hai; structural movement, physical damage aur scope ke bahar ka kaam excluded rehta hai. Terms quotation ke saath likhit me milte hain.',
})

export const DISTRICT_PAGES: DistrictPage[] = [
  {
    city: 'Muzaffarpur', district: 'Muzaffarpur', state: 'Bihar',
    slug: 'waterproofing-contractor-in-muzaffarpur',
    localities: ['Mithanpura', 'Aghoria Bazar', 'Kalyani', 'Motijheel', 'Brahmapura', 'Kazi Mohammadpur', 'Club Road', 'Ahiyapur'],
    context: 'Muzaffarpur North Bihar ka bada commercial aur residential sheher hai, jahan purani ghani bastiyon ke saath naye apartment aur commercial buildings bhi tezi se bane hain. Burhi Gandak ke kinare wale ilaakon me nami aur seelan aam samasya hai.',
    problemNote: 'Yahan sabse zyada enquiry chhat leakage, deewar seelan aur bathroom leakage ki aati hai — khaaskar barsaat ke baad, jab terrace par paani rukne se neeche ke kamron me seepage dikhta hai.',
    nearby: [
      { label: 'Waterproofing in Hajipur', href: '/blog/waterproofing-services-contractor-in-hajipur-bihar' },
      { label: 'Waterproofing in Darbhanga', href: '/blog/waterproofing-service-contractor-company-in-darbhanga-bihar' },
      { label: 'Waterproofing services in Bihar', href: '/waterproofing-services-in-bihar' },
    ],
    faqs: [rateFaq('Muzaffarpur'), travelFaq('Muzaffarpur'), warrantyFaq('Muzaffarpur'),
      { question: 'Muzaffarpur me chhat se paani tapak raha hai, pehle kya karun?', answer: 'Pehle drain/outlet check karein ki band to nahi, aur chhat par khada paani hata dein. Phir photo ke saath WhatsApp 7070996655 par bhejein — hum kaaran samajh kar sahi treatment (coating, crack filling ya brick-bat coba) suggest karenge. Bina kaaran jaane paint lagana paisa barbaad karta hai.' }],
  },
  {
    city: 'Begusarai', district: 'Begusarai', state: 'Bihar',
    slug: 'waterproofing-contractor-in-begusarai',
    localities: ['Barauni', 'Teghra', 'Ballia', 'Manjhaul', 'Sahebpur Kamal', 'Bakhri', 'Cheria Bariarpur'],
    context: 'Begusarai Ganga kinare ka industrial aur residential district hai — Barauni refinery/thermal belt ke aas-paas factories, godown aur staff colonies me industrial waterproofing, expansion joint aur basement seepage ka kaam aam hai.',
    problemNote: 'Industrial sheds aur godown ki chhat, RCC tank aur foundation seepage yahan ki khaas zaroorat hai; gharon me terrace aur bathroom leakage sabse common hai.',
    nearby: [
      { label: 'Waterproofing in Bhagalpur', href: '/blog/waterproofing-services-contractor-in-bhagalpur-bihar' },
      { label: 'Waterproofing contractor in Patna', href: '/#patna-waterproofing' },
      { label: 'Waterproofing services in Bihar', href: '/waterproofing-services-in-bihar' },
    ],
    faqs: [rateFaq('Begusarai'), travelFaq('Begusarai'), warrantyFaq('Begusarai'),
      { question: 'Begusarai/Barauni me factory ya godown waterproofing hota hai kya?', answer: 'Haan, industrial roof coating, expansion joint sealing, injection grouting aur water tank waterproofing suitable project size par kiya jata hai. Site details aur area WhatsApp 7070996655 par bhejein, inspection schedule kar diya jayega.' }],
  },
  {
    city: 'Chhapra', district: 'Saran', state: 'Bihar',
    slug: 'waterproofing-contractor-in-chhapra',
    localities: ['Chhapra town', 'Sonepur', 'Marhaura', 'Ekma', 'Maker', 'Parsa', 'Dighwara'],
    context: 'Chhapra Saran district ka mukhyalaya hai, Ganga-Ghaghara sangam ke paas. Nadi kinare ke ilaakon me groundwater level uncha rehta hai, isliye ground floor deewaron me rising damp aur seelan zyada dikhti hai.',
    problemNote: 'Yahan deewar ke neeche hisse me seelan (rising damp), chhat leakage aur bathroom seepage teen sabse aam samasyayein hain. Seelan ka kaaran pehchanna hi sahi ilaaj ki pehli seedhi hai.',
    nearby: [
      { label: 'Waterproofing in Hajipur', href: '/blog/waterproofing-services-contractor-in-hajipur-bihar' },
      { label: 'Waterproofing in Arrah (Ara)', href: '/blog/waterproofing-services-contractor-in-ara-bihar' },
      { label: 'Waterproofing services in Bihar', href: '/waterproofing-services-in-bihar' },
    ],
    faqs: [rateFaq('Chhapra'), travelFaq('Chhapra'), warrantyFaq('Chhapra'),
      { question: 'Chhapra me deewar ke neeche seelan kyun aati hai aur ilaaj kya hai?', answer: 'Nadi kinare groundwater uncha hone se nami deewar me upar chadhti hai (rising damp). Sirf paint se ye nahi rukti — kaaran ke hisaab se damp-proof treatment, injection grouting ya bahari waterproofing lagti hai. Inspection me kaaran confirm karke hi treatment suggest kiya jata hai.' }],
  },
  {
    city: 'Samastipur', district: 'Samastipur', state: 'Bihar',
    slug: 'waterproofing-contractor-in-samastipur',
    localities: ['Samastipur town', 'Dalsinghsarai', 'Rosera', 'Tajpur', 'Pusa', 'Sarairanjan', 'Kalyanpur'],
    context: 'Samastipur Budhi Gandak kinare ka railway aur krishi-vyapar kendra hai. Pusa ke aas-paas institutional buildings aur sheher me ghane residential mohalle hain, jahan purani chhaton par leakage aam hai.',
    problemNote: 'Terrace leakage, overhead tank seepage aur bathroom waterproofing yahan ki mukhya zarooratein hain; barsaat me chhat par paani rukna sabse bada kaaran banta hai.',
    nearby: [
      { label: 'Waterproofing in Muzaffarpur', href: '/waterproofing-contractor-in-muzaffarpur' },
      { label: 'Waterproofing in Darbhanga', href: '/blog/waterproofing-service-contractor-company-in-darbhanga-bihar' },
      { label: 'Waterproofing services in Bihar', href: '/waterproofing-services-in-bihar' },
    ],
    faqs: [rateFaq('Samastipur'), travelFaq('Samastipur'), warrantyFaq('Samastipur'),
      { question: 'Samastipur me bathroom leakage bina tiles tode band ho sakta hai kya?', answer: 'Kai cases me haan — agar leakage grout ya floor trap ke gap se hai to bina tiles tode treatment possible hai. Agar pipe leakage ya membrane fail hai to todna pad sakta hai. Pehle test karke confirm kiya jata hai, andaz se nahi.' }],
  },
  {
    city: 'Jehanabad', district: 'Jehanabad', state: 'Bihar',
    slug: 'waterproofing-contractor-in-jehanabad',
    localities: ['Jehanabad town', 'Makhdumpur', 'Ghosi', 'Kako', 'Hulasganj', 'Ratni Faridpur', 'Modanganj'],
    context: 'Jehanabad Patna se dakshin, Gaya jaane wale raste par sthit district hai. Patna ke nazdeek hone ki wajah se yahan chhote aur bade dono tarah ke project aasani se schedule ho jate hain.',
    problemNote: 'Naye gharon me bathroom/terrace waterproofing aur purane gharon me chhat leakage aur deewar seelan yahan ki aam zarooratein hain.',
    nearby: [
      { label: 'Waterproofing in Gaya', href: '/blog/waterproofing-contractor-gaya-bihar' },
      { label: 'Waterproofing in Bihar Sharif', href: '/blog/waterproofing-service-contractor-company-in-biharsharif-nalanda-bihar' },
      { label: 'Waterproofing contractor in Patna', href: '/#patna-waterproofing' },
    ],
    faqs: [rateFaq('Jehanabad'), travelFaq('Jehanabad'), warrantyFaq('Jehanabad'),
      { question: 'Jehanabad me site inspection free hai kya?', answer: 'Patna aur aas-paas ke primary service area me inspection free hai. Jehanabad ke liye project size dekh kar inspection terms pehle phone par clear kar diye jate hain — koi hidden charge nahi.' }],
  },
]

export const STATE_HUBS: StateHub[] = [
  {
    state: 'Bihar', slug: 'waterproofing-services-in-bihar',
    intro: 'OSL Waterproofing Solution & Chemicals Patna based hai (since 2014) aur Bihar ke sabhi 38 districts me suitable project size par waterproofing kaam karta hai — terrace/chhat, bathroom, basement, wall seepage, water tank, expansion joint aur injection grouting. Neeche district directory hai; jin districts ke page taiyaar hain ve linked hain, baaki ke liye call/WhatsApp 7070996655 par enquiry karein.',
    districts: ['Araria','Arwal','Aurangabad','Banka','Begusarai','Bhagalpur','Bhojpur','Buxar','Darbhanga','East Champaran','Gaya','Gopalganj','Jamui','Jehanabad','Kaimur','Katihar','Khagaria','Kishanganj','Lakhisarai','Madhepura','Madhubani','Munger','Muzaffarpur','Nalanda','Nawada','Patna','Purnia','Rohtas','Saharsa','Samastipur','Saran','Sheikhpura','Sheohar','Sitamarhi','Siwan','Supaul','Vaishali','West Champaran'],
    links: {
      Patna: '/#patna-waterproofing', Muzaffarpur: '/waterproofing-contractor-in-muzaffarpur',
      Begusarai: '/waterproofing-contractor-in-begusarai', Samastipur: '/waterproofing-contractor-in-samastipur',
      Jehanabad: '/waterproofing-contractor-in-jehanabad', Saran: '/waterproofing-contractor-in-chhapra',
      Vaishali: '/blog/waterproofing-services-contractor-in-hajipur-bihar',
      Bhojpur: '/blog/waterproofing-services-contractor-in-ara-bihar',
      Nalanda: '/blog/waterproofing-service-contractor-company-in-biharsharif-nalanda-bihar',
      Gaya: '/blog/waterproofing-contractor-gaya-bihar',
      Darbhanga: '/blog/waterproofing-service-contractor-company-in-darbhanga-bihar',
      Bhagalpur: '/blog/waterproofing-services-contractor-in-bhagalpur-bihar',
      Buxar: '/blog/waterproofing-service-contractor-company-in-buxar-bihar',
      Rohtas: '/blog/waterproofing-service-contractor-company-in-sasaram-rohtas-bihar',
      Purnia: '/blog/waterproofing-service-contractor-company-in-purnia-bihar',
    },
  },
  {
    state: 'Jharkhand', slug: 'waterproofing-services-in-jharkhand',
    intro: 'OSL Jharkhand ke sabhi 24 districts me suitable project size par waterproofing projects leta hai — Ranchi, Dhanbad, Jamshedpur (East Singhbhum), Bokaro samet. Patna se team travel karti hai, isliye door ke districts me minimum job value project dekh kar pehle discuss hoti hai. Enquiry: call/WhatsApp 7070996655.',
    districts: ['Bokaro','Chatra','Deoghar','Dhanbad','Dumka','East Singhbhum','Garhwa','Giridih','Godda','Gumla','Hazaribag','Jamtara','Khunti','Koderma','Latehar','Lohardaga','Pakur','Palamu','Ramgarh','Ranchi','Sahibganj','Seraikela-Kharsawan','Simdega','West Singhbhum'],
    links: { Ranchi: '/blog/waterproofing-services-in-ranchi-jharkhand' },
  },
  {
    state: 'Uttar Pradesh', slug: 'waterproofing-services-in-uttar-pradesh',
    intro: 'OSL Uttar Pradesh ke sabhi 75 districts me suitable project size par waterproofing kaam karta hai — Lucknow, Varanasi (Banaras), Prayagraj, Kanpur samet. Patna based team ke liye door ke districts me project size aur schedule pehle confirm hota hai. Enquiry: call/WhatsApp 7070996655.',
    districts: ['Agra','Aligarh','Ambedkar Nagar','Amethi','Amroha','Auraiya','Ayodhya','Azamgarh','Bagpat','Bahraich','Ballia','Balrampur','Banda','Barabanki','Bareilly','Basti','Bhadohi','Bijnor','Budaun','Bulandshahr','Chandauli','Chitrakoot','Deoria','Etah','Etawah','Farrukhabad','Fatehpur','Firozabad','Gautam Buddha Nagar','Ghaziabad','Ghazipur','Gonda','Gorakhpur','Hamirpur','Hapur','Hardoi','Hathras','Jalaun','Jaunpur','Jhansi','Kannauj','Kanpur Dehat','Kanpur Nagar','Kasganj','Kaushambi','Kushinagar','Lakhimpur Kheri','Lalitpur','Lucknow','Maharajganj','Mahoba','Mainpuri','Mathura','Mau','Meerut','Mirzapur','Moradabad','Muzaffarnagar','Pilibhit','Pratapgarh','Prayagraj','Raebareli','Rampur','Saharanpur','Sambhal','Sant Kabir Nagar','Shahjahanpur','Shamli','Shravasti','Siddharthnagar','Sitapur','Sonbhadra','Sultanpur','Unnao','Varanasi'],
    links: {
      Lucknow: '/blog/waterproofing-service-contractor-company-in-lucknow-uttar-pradesh',
      Varanasi: '/blog/waterproofing-service-waterproofing-contractor-waterproofing-company-in-varanasi-banaras-uttar-pradesh-osl-waterproofing-solution-chemicals',
    },
  },
]

export const districtBySlug = (slug: string) => DISTRICT_PAGES.find((d) => d.slug === slug)
export const stateHubBySlug = (slug: string) => STATE_HUBS.find((s) => s.slug === slug)
