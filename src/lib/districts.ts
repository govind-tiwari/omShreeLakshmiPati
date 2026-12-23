/**
 * District coverage data (Phase 1+2, 2026-12-23).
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
  {
    city: 'Katihar', district: 'Katihar', state: 'Bihar',
    slug: 'waterproofing-contractor-in-katihar',
    localities: ['Katihar town', 'Manihari', 'Barsoi', 'Kadwa', 'Kursela', 'Pranpur', 'Falka'],
    context: 'Katihar Seemanchal ka pramukh sheher hai, Mahananda aur Kosi ke prabhav wale ilaake me. Zyada baarish aur uncha groundwater yahan gharon ki deewaron aur ground floor me nami ki badi wajah hai.',
    problemNote: 'Barsaat ke baad deewar seelan, chhat leakage aur farsh se uthne wali nami (rising damp) Katihar ki sabse aam shikayatein hain.',
    nearby: [
      { label: 'Waterproofing in Purnia', href: '/blog/waterproofing-service-contractor-company-in-purnia-bihar' },
      { label: 'Waterproofing in Bhagalpur', href: '/blog/waterproofing-services-contractor-in-bhagalpur-bihar' },
      { label: 'Waterproofing services in Bihar', href: '/waterproofing-services-in-bihar' },
    ],
    faqs: [rateFaq('Katihar'), travelFaq('Katihar'), warrantyFaq('Katihar'),
      { question: 'Katihar me baarish ke baad deewar me seelan kyun badh jati hai?', answer: 'Uncha groundwater aur lagatar baarish se nami deewar ke andar ghus jati hai. Sirf paint upar se lagane se seelan wapas aa jati hai — pehle kaaran (bahari deewar, chhat ya zameen se uthne wali nami) pehchan kar usi hisaab se treatment hota hai.' }],
  },
  {
    city: 'Munger', district: 'Munger', state: 'Bihar',
    slug: 'waterproofing-contractor-in-munger',
    localities: ['Munger town', 'Jamalpur', 'Kharagpur', 'Tarapur', 'Bariarpur', 'Sangrampur'],
    context: 'Munger Ganga kinare ka aitihasik aur industrial sheher hai; Jamalpur railway workshop aur aas-paas ke industrial ilaakon me bade RCC structure, godown aur staff quarter aam hain.',
    problemNote: 'Purani imaraton me chhat leakage, industrial shed ki roof seepage aur bathroom waterproofing yahan ki mukhya zarooratein hain.',
    nearby: [
      { label: 'Waterproofing in Bhagalpur', href: '/blog/waterproofing-services-contractor-in-bhagalpur-bihar' },
      { label: 'Waterproofing in Begusarai', href: '/waterproofing-contractor-in-begusarai' },
      { label: 'Waterproofing services in Bihar', href: '/waterproofing-services-in-bihar' },
    ],
    faqs: [rateFaq('Munger'), travelFaq('Munger'), warrantyFaq('Munger'),
      { question: 'Munger/Jamalpur me bade godown ya workshop ki chhat waterproofing hoti hai kya?', answer: 'Haan, industrial roof coating, expansion joint sealing aur injection grouting suitable project size par kiya jata hai. Area aur chhat ki photo WhatsApp 7070996655 par bhejein, inspection schedule hoga.' }],
  },
  {
    city: 'Bettiah', district: 'West Champaran', state: 'Bihar',
    slug: 'waterproofing-contractor-in-bettiah',
    localities: ['Bettiah town', 'Chanpatia', 'Narkatiaganj', 'Ramnagar', 'Bagaha', 'Lauriya', 'Mainatand'],
    context: 'Bettiah Paschim Champaran ka mukhyalaya hai, Nepal seema ke nazdeek. Yahan baarish zyada hoti hai aur purane gharon ki chhaton par barsaat me leakage aam hai.',
    problemNote: 'Chhat/chhajja leakage, deewar seelan aur bathroom waterproofing Bettiah-Bagaha belt ki sabse zyada aane wali enquiry hain.',
    nearby: [
      { label: 'Waterproofing in Motihari', href: '/waterproofing-contractor-in-motihari' },
      { label: 'Waterproofing in Muzaffarpur', href: '/waterproofing-contractor-in-muzaffarpur' },
      { label: 'Waterproofing services in Bihar', href: '/waterproofing-services-in-bihar' },
    ],
    faqs: [rateFaq('Bettiah'), travelFaq('Bettiah'), warrantyFaq('Bettiah'),
      { question: 'Bettiah me chhat waterproofing ke liye kaun sa treatment sahi rahega?', answer: 'Ye chhat ki haalat par nirbhar hai — halki cracks par coating, zyada kharab satah par membrane ya brick-bat coba. Inspection me pond test aur crack check ke baad hi sahi option aur kharcha clear hota hai.' }],
  },
  {
    city: 'Saharsa', district: 'Saharsa', state: 'Bihar',
    slug: 'waterproofing-contractor-in-saharsa',
    localities: ['Saharsa town', 'Simri Bakhtiarpur', 'Sonbarsa', 'Mahishi', 'Sattar Kataiya', 'Nauhatta'],
    context: 'Saharsa Kosi kshetra ka kendra hai, jahan baadh aur uncha jal-star gharon ke liye sthayi chunauti hai. Ground floor aur neev ke aas-paas nami sabse zyada nuksan karti hai.',
    problemNote: 'Rising damp, basement/ground floor seepage aur chhat leakage Saharsa me sabse aam samasyayein hain.',
    nearby: [
      { label: 'Waterproofing in Darbhanga', href: '/blog/waterproofing-service-contractor-company-in-darbhanga-bihar' },
      { label: 'Waterproofing in Purnia', href: '/blog/waterproofing-service-contractor-company-in-purnia-bihar' },
      { label: 'Waterproofing services in Bihar', href: '/waterproofing-services-in-bihar' },
    ],
    faqs: [rateFaq('Saharsa'), travelFaq('Saharsa'), warrantyFaq('Saharsa'),
      { question: 'Saharsa me zameen se uthne wali nami (rising damp) ka ilaaj kya hai?', answer: 'Deewar ke neeche hisse me damp-proof treatment ya injection grouting se nami ka rasta roka jata hai, phir kharab plaster hata kar sahi material se dobara hota hai. Bina kaaran roke sirf putty-paint karna bekar hai.' }],
  },
  {
    city: 'Dehri', district: 'Rohtas', state: 'Bihar',
    slug: 'waterproofing-contractor-in-dehri',
    localities: ['Dehri-on-Sone', 'Dalmianagar', 'Akbarpur', 'Indrapuri', 'Nasriganj', 'Karakat'],
    context: 'Dehri Sone nadi kinare ka industrial kasba hai; Dalmianagar belt me factory, godown aur purani colony buildings me industrial aur residential dono tarah ka waterproofing kaam aata hai.',
    problemNote: 'Industrial roof seepage, RCC tank leakage aur gharon me terrace/bathroom waterproofing yahan ki khaas zaroorat hai.',
    nearby: [
      { label: 'Waterproofing in Sasaram (Rohtas)', href: '/blog/waterproofing-service-contractor-company-in-sasaram-rohtas-bihar' },
      { label: 'Waterproofing in Arrah (Ara)', href: '/blog/waterproofing-services-contractor-in-ara-bihar' },
      { label: 'Waterproofing services in Bihar', href: '/waterproofing-services-in-bihar' },
    ],
    faqs: [rateFaq('Dehri'), travelFaq('Dehri'), warrantyFaq('Dehri'),
      { question: 'Dehri/Dalmianagar me pani ki tanki leakage band ho sakti hai kya?', answer: 'Haan, RCC water tank ke andar food-grade suitable coating aur crack treatment se leakage band hoti hai. Tank khali karke inspection hota hai, phir area ke hisaab se ₹40 per sq ft starting rate par estimate milta hai.' }],
  },
  {
    city: 'Siwan', district: 'Siwan', state: 'Bihar',
    slug: 'waterproofing-contractor-in-siwan',
    localities: ['Siwan town', 'Maharajganj', 'Mairwa', 'Guthni', 'Raghunathpur', 'Hasanpura', 'Ziradei'],
    context: 'Siwan Uttar Pradesh seema se laga ghana aabadi wala district hai, jahan naye pakke gharon ke saath purane makaan bhi badi sankhya me hain.',
    problemNote: 'Naye gharon me bathroom/terrace waterproofing aur purane gharon me chhat leakage aur deewar seelan Siwan ki aam zarooratein hain.',
    nearby: [
      { label: 'Waterproofing in Chhapra (Saran)', href: '/waterproofing-contractor-in-chhapra' },
      { label: 'Waterproofing in Gorakhpur', href: '/waterproofing-contractor-in-gorakhpur' },
      { label: 'Waterproofing services in Bihar', href: '/waterproofing-services-in-bihar' },
    ],
    faqs: [rateFaq('Siwan'), travelFaq('Siwan'), warrantyFaq('Siwan'),
      { question: 'Siwan me naya ghar ban raha hai, waterproofing kab karwayein?', answer: 'Bathroom aur terrace waterproofing tiles/plaster se pehle karwana sabse sahi aur sasta padta hai. Baad me leakage aane par tod-phod ka kharcha badh jata hai. Construction stage par hi call kar lein.' }],
  },
  {
    city: 'Motihari', district: 'East Champaran', state: 'Bihar',
    slug: 'waterproofing-contractor-in-motihari',
    localities: ['Motihari town', 'Raxaul', 'Dhaka', 'Chakia', 'Pakridayal', 'Areraj', 'Kesaria'],
    context: 'Motihari Purvi Champaran ka mukhyalaya hai; Raxaul seema-vyapar kendra hai jahan godown aur commercial buildings me roof waterproofing ki maang rehti hai.',
    problemNote: 'Chhat leakage, godown roof seepage aur deewar seelan Motihari-Raxaul belt ki mukhya samasyayein hain.',
    nearby: [
      { label: 'Waterproofing in Bettiah', href: '/waterproofing-contractor-in-bettiah' },
      { label: 'Waterproofing in Muzaffarpur', href: '/waterproofing-contractor-in-muzaffarpur' },
      { label: 'Waterproofing services in Bihar', href: '/waterproofing-services-in-bihar' },
    ],
    faqs: [rateFaq('Motihari'), travelFaq('Motihari'), warrantyFaq('Motihari'),
      { question: 'Motihari me godown ki tin/RCC chhat se paani aata hai, ilaaj hai kya?', answer: 'RCC chhat par coating/membrane aur joint sealing se leakage band hoti hai; tin shed me joint aur screw points ka treatment hota hai. Chhat ki photo aur area bhejein, sahi ilaaj aur estimate milega.' }],
  },
  {
    city: 'Arwal', district: 'Arwal', state: 'Bihar',
    slug: 'waterproofing-contractor-in-arwal',
    localities: ['Arwal town', 'Kurtha', 'Kaler', 'Karpi', 'Sonbhadra Banshi Suryapur'],
    context: 'Arwal Sone kinare, Patna ke nazdeek ka chhota district hai. Patna se doori kam hone ki wajah se yahan chhote project bhi aasani se schedule ho jate hain.',
    problemNote: 'Terrace leakage, bathroom waterproofing aur deewar seelan Arwal ki aam zarooratein hain.',
    nearby: [
      { label: 'Waterproofing in Jehanabad', href: '/waterproofing-contractor-in-jehanabad' },
      { label: 'Waterproofing contractor in Patna', href: '/#patna-waterproofing' },
      { label: 'Waterproofing services in Bihar', href: '/waterproofing-services-in-bihar' },
    ],
    faqs: [rateFaq('Arwal'), travelFaq('Arwal'), warrantyFaq('Arwal'),
      { question: 'Arwal me chhota kaam (ek bathroom) bhi hota hai kya?', answer: 'Patna ke nazdeek hone se Arwal me chhote kaam bhi sambhav hain, lekin minimum job value service dekh kar pehle clear hoti hai. Call/WhatsApp 7070996655 par kaam aur area bata dein.' }],
  },
  {
    city: 'Aurangabad', district: 'Aurangabad', state: 'Bihar',
    slug: 'waterproofing-contractor-in-aurangabad-bihar',
    localities: ['Aurangabad town', 'Daudnagar', 'Rafiganj', 'Obra', 'Nabinagar', 'Kutumba', 'Barun'],
    context: 'Aurangabad (Bihar) GT Road par sthit district hai — ye Maharashtra wale Aurangabad se alag hai. Daudnagar aur Nabinagar belt me residential ke saath commercial buildings badh rahi hain.',
    problemNote: 'Chhat leakage, bathroom waterproofing aur side-wall seepage yahan ki sabse aam enquiry hain.',
    nearby: [
      { label: 'Waterproofing in Gaya', href: '/blog/waterproofing-contractor-gaya-bihar' },
      { label: 'Waterproofing in Dehri', href: '/waterproofing-contractor-in-dehri' },
      { label: 'Waterproofing services in Bihar', href: '/waterproofing-services-in-bihar' },
    ],
    faqs: [rateFaq('Aurangabad'), travelFaq('Aurangabad'), warrantyFaq('Aurangabad'),
      { question: 'Kya ye Aurangabad Bihar ke liye hai, Maharashtra wala to nahi?', answer: 'Haan, ye page Aurangabad, Bihar (Daudnagar, Rafiganj, Nabinagar samet) ke liye hai. OSL Patna based hai aur Bihar ke sabhi districts me suitable project size par kaam karta hai.' }],
  },
  {
    city: 'Nawada', district: 'Nawada', state: 'Bihar',
    slug: 'waterproofing-contractor-in-nawada',
    localities: ['Nawada town', 'Rajauli', 'Hisua', 'Warisaliganj', 'Pakribarawan', 'Akbarpur', 'Kauakol'],
    context: 'Nawada dakshin Bihar ka district hai, Rajgir-Bodh Gaya belt ke nazdeek. Yahan purane gharon me chhat aur deewar ki samasya barsaat me sabse zyada ubharti hai.',
    problemNote: 'Terrace leakage, deewar seelan aur overhead tank seepage Nawada ki mukhya zarooratein hain.',
    nearby: [
      { label: 'Waterproofing in Rajgir', href: '/blog/waterproofing-contractor-rajgir' },
      { label: 'Waterproofing in Gaya', href: '/blog/waterproofing-contractor-gaya-bihar' },
      { label: 'Waterproofing services in Bihar', href: '/waterproofing-services-in-bihar' },
    ],
    faqs: [rateFaq('Nawada'), travelFaq('Nawada'), warrantyFaq('Nawada'),
      { question: 'Nawada me purani chhat par baar-baar leakage aati hai, sthayi ilaaj kya hai?', answer: 'Baar-baar patch karne ke bajaye poori chhat ka sahi system (crack treatment + coating/membrane, zaroorat par brick-bat coba) lagana sthayi ilaaj hai. Inspection me chhat ki haalat dekh kar option diye jate hain.' }],
  },
  {
    city: 'Jamui', district: 'Jamui', state: 'Bihar',
    slug: 'waterproofing-contractor-in-jamui',
    localities: ['Jamui town', 'Jhajha', 'Sikandra', 'Chakai', 'Sono', 'Khaira', 'Barhat'],
    context: 'Jamui Jharkhand seema se laga pahadi-kshetra district hai; Jhajha railway kendra hai. Pathrila ilaaka hone se yahan neev aur basement me seepage ke case bhi aate hain.',
    problemNote: 'Chhat leakage, basement/foundation seepage aur bathroom waterproofing Jamui ki aam zarooratein hain.',
    nearby: [
      { label: 'Waterproofing in Munger', href: '/waterproofing-contractor-in-munger' },
      { label: 'Waterproofing in Deoghar', href: '/waterproofing-contractor-in-deoghar' },
      { label: 'Waterproofing services in Bihar', href: '/waterproofing-services-in-bihar' },
    ],
    faqs: [rateFaq('Jamui'), travelFaq('Jamui'), warrantyFaq('Jamui'),
      { question: 'Jamui me basement me paani bhar jata hai, kya ilaaj hai?', answer: 'Basement waterproofing me andar/bahar ki deewar treatment, injection grouting aur drainage sudhaar shamil hota hai — kaaran dekh kar. Starting rate ₹60 per sq ft hai, final quote inspection ke baad.' }],
  },
  {
    city: 'Banka', district: 'Banka', state: 'Bihar',
    slug: 'waterproofing-contractor-in-banka',
    localities: ['Banka town', 'Amarpur', 'Belhar', 'Bounsi', 'Katoria', 'Shambhuganj', 'Dhoraiya'],
    context: 'Banka Bhagalpur ke dakshin ka district hai, Mandar kshetra ke liye jana jata hai. Yahan gharon ke saath dharamshala aur chhote hotelon me bhi waterproofing ki zaroorat padti hai.',
    problemNote: 'Terrace/bathroom leakage aur deewar seelan Banka-Amarpur belt ki aam samasyayein hain.',
    nearby: [
      { label: 'Waterproofing in Bhagalpur', href: '/blog/waterproofing-services-contractor-in-bhagalpur-bihar' },
      { label: 'Waterproofing in Deoghar', href: '/waterproofing-contractor-in-deoghar' },
      { label: 'Waterproofing services in Bihar', href: '/waterproofing-services-in-bihar' },
    ],
    faqs: [rateFaq('Banka'), travelFaq('Banka'), warrantyFaq('Banka'),
      { question: 'Banka me hotel/dharamshala ke bathroom waterproofing ka kaam hota hai kya?', answer: 'Haan, commercial bathroom/toilet waterproofing suitable project size par kiya jata hai. Kamron ki sankhya aur area bata dein, schedule aur estimate clear ho jayega.' }],
  },
  {
    city: 'Kishanganj', district: 'Kishanganj', state: 'Bihar',
    slug: 'waterproofing-contractor-in-kishanganj',
    localities: ['Kishanganj town', 'Thakurganj', 'Bahadurganj', 'Kochadhaman', 'Pothia', 'Dighalbank'],
    context: 'Kishanganj Bihar ke sabse zyada baarish wale Seemanchal ilaakon me se hai. Lagatar nami ki wajah se yahan deewar aur chhat dono par seelan tezi se failti hai.',
    problemNote: 'Deewar seelan, chhat leakage aur farsh ki nami Kishanganj ki sabse badi samasyayein hain.',
    nearby: [
      { label: 'Waterproofing in Katihar', href: '/waterproofing-contractor-in-katihar' },
      { label: 'Waterproofing in Purnia', href: '/blog/waterproofing-service-contractor-company-in-purnia-bihar' },
      { label: 'Waterproofing services in Bihar', href: '/waterproofing-services-in-bihar' },
    ],
    faqs: [rateFaq('Kishanganj'), travelFaq('Kishanganj'), warrantyFaq('Kishanganj'),
      { question: 'Kishanganj me zyada baarish me waterproofing kitne din tikti hai?', answer: 'Sahi system aur sahi application par waterproofing lambe samay tak kaam karti hai; eligible projects par written warranty bhi milti hai. Sasta paint-type jugaad yahan ki baarish me jaldi fail hota hai.' }],
  },
  {
    city: 'Madhubani', district: 'Madhubani', state: 'Bihar',
    slug: 'waterproofing-contractor-in-madhubani',
    localities: ['Madhubani town', 'Jainagar', 'Jhanjharpur', 'Benipatti', 'Pandaul', 'Rajnagar', 'Bisfi'],
    context: 'Madhubani Mithila kshetra ka pramukh district hai; Kamla-Balan nadiyon ke prabhav se baadh-prone ilaakon me gharon ki neev aur deewaron me nami aam hai.',
    problemNote: 'Rising damp, chhat leakage aur bathroom waterproofing Madhubani-Jainagar belt ki mukhya zarooratein hain.',
    nearby: [
      { label: 'Waterproofing in Darbhanga', href: '/blog/waterproofing-service-contractor-company-in-darbhanga-bihar' },
      { label: 'Waterproofing in Sitamarhi', href: '/waterproofing-contractor-in-sitamarhi' },
      { label: 'Waterproofing services in Bihar', href: '/waterproofing-services-in-bihar' },
    ],
    faqs: [rateFaq('Madhubani'), travelFaq('Madhubani'), warrantyFaq('Madhubani'),
      { question: 'Madhubani me baadh ke baad deewaron me nami reh jati hai, kya karein?', answer: 'Pehle deewar ko poori tarah sukhne dein, phir kharab plaster hata kar damp treatment ke saath dobara plaster/paint karein. Geeli deewar par seedha paint karne se seelan aur badhti hai.' }],
  },
  {
    city: 'Sitamarhi', district: 'Sitamarhi', state: 'Bihar',
    slug: 'waterproofing-contractor-in-sitamarhi',
    localities: ['Sitamarhi town', 'Pupri', 'Belsand', 'Riga', 'Dumra', 'Runnisaidpur', 'Bajpatti'],
    context: 'Sitamarhi Bagmati kinare, Nepal seema ke nazdeek ka district hai. Baadh aur zyada baarish ki wajah se yahan ground floor ki deewaron me seelan aam hai.',
    problemNote: 'Deewar seelan, chhat leakage aur bathroom waterproofing Sitamarhi ki sabse aam enquiry hain.',
    nearby: [
      { label: 'Waterproofing in Muzaffarpur', href: '/waterproofing-contractor-in-muzaffarpur' },
      { label: 'Waterproofing in Madhubani', href: '/waterproofing-contractor-in-madhubani' },
      { label: 'Waterproofing services in Bihar', href: '/waterproofing-services-in-bihar' },
    ],
    faqs: [rateFaq('Sitamarhi'), travelFaq('Sitamarhi'), warrantyFaq('Sitamarhi'),
      { question: 'Sitamarhi me side wall se baarish ka paani andar aata hai, ilaaj kya hai?', answer: 'Bahari deewar (external wall) waterproofing coating aur crack sealing se baarish ka paani rukta hai. Agar padosi ki deewar se gap hai to joint treatment bhi lag sakta hai — inspection me confirm hota hai.' }],
  },
  {
    city: 'Jamshedpur', district: 'East Singhbhum', state: 'Jharkhand',
    slug: 'waterproofing-contractor-in-jamshedpur',
    localities: ['Bistupur', 'Kadma', 'Sonari', 'Mango', 'Telco', 'Sakchi', 'Adityapur', 'Gamharia'],
    context: 'Jamshedpur (Tatanagar) Jharkhand ka sabse bada industrial sheher hai; Adityapur-Gamharia industrial belt me factory, godown aur housing colony teeno me waterproofing ki badi maang hai.',
    problemNote: 'Industrial roof/expansion joint, basement seepage aur apartment terrace-bathroom leakage Jamshedpur ki khaas zarooratein hain.',
    nearby: [
      { label: 'Waterproofing in Ranchi', href: '/blog/waterproofing-services-in-ranchi-jharkhand' },
      { label: 'Waterproofing in Bokaro', href: '/waterproofing-contractor-in-bokaro' },
      { label: 'Waterproofing services in Jharkhand', href: '/waterproofing-services-in-jharkhand' },
    ],
    faqs: [rateFaq('Jamshedpur'), travelFaq('Jamshedpur'), warrantyFaq('Jamshedpur'),
      { question: 'Jamshedpur/Adityapur me factory expansion joint sealing hota hai kya?', answer: 'Haan, expansion joint treatment ₹100 per running ft starting rate par suitable project size me kiya jata hai. Joint ki lambai aur photo bhejein, estimate milega.' }],
  },
  {
    city: 'Dhanbad', district: 'Dhanbad', state: 'Jharkhand',
    slug: 'waterproofing-contractor-in-dhanbad',
    localities: ['Hirapur', 'Saraidhela', 'Jharia', 'Katras', 'Sindri', 'Govindpur', 'Bank More'],
    context: 'Dhanbad koyla-kshetra ka pramukh sheher hai; mining belt ki buildings me crack, basement seepage aur chhat leakage aam samasyayein hain.',
    problemNote: 'Basement/foundation seepage, crack se leakage aur terrace waterproofing Dhanbad ki mukhya zarooratein hain.',
    nearby: [
      { label: 'Waterproofing in Bokaro', href: '/waterproofing-contractor-in-bokaro' },
      { label: 'Waterproofing in Ranchi', href: '/blog/waterproofing-services-in-ranchi-jharkhand' },
      { label: 'Waterproofing services in Jharkhand', href: '/waterproofing-services-in-jharkhand' },
    ],
    faqs: [rateFaq('Dhanbad'), travelFaq('Dhanbad'), warrantyFaq('Dhanbad'),
      { question: 'Dhanbad me deewar/chhat ke crack se paani aata hai, kya ilaaj hai?', answer: 'Crack filling aur injection grouting (₹100 per running ft starting) se crack ke raste band hote hain, phir upar coating hoti hai. Agar crack structural movement se hai to pehle uska kaaran samajhna zaroori hai.' }],
  },
  {
    city: 'Bokaro', district: 'Bokaro', state: 'Jharkhand',
    slug: 'waterproofing-contractor-in-bokaro',
    localities: ['Bokaro Steel City', 'Chas', 'Balidih', 'Bermo', 'Sector areas', 'City Centre'],
    context: 'Bokaro Steel City planned industrial sheher hai; sector quarters, apartment aur Balidih industrial area me terrace, bathroom aur tank waterproofing ka kaam aam hai.',
    problemNote: 'Apartment terrace leakage, bathroom seepage aur RCC tank waterproofing Bokaro-Chas ki aam zarooratein hain.',
    nearby: [
      { label: 'Waterproofing in Dhanbad', href: '/waterproofing-contractor-in-dhanbad' },
      { label: 'Waterproofing in Ranchi', href: '/blog/waterproofing-services-in-ranchi-jharkhand' },
      { label: 'Waterproofing services in Jharkhand', href: '/waterproofing-services-in-jharkhand' },
    ],
    faqs: [rateFaq('Bokaro'), travelFaq('Bokaro'), warrantyFaq('Bokaro'),
      { question: 'Bokaro me society/apartment ki poori chhat waterproofing ka estimate kaise milega?', answer: 'Chhat ka approx area (sq ft) aur photo WhatsApp 7070996655 par bhejein. Starting rate ₹35 per sq ft hai; final quote inspection ke baad, material+labour shamil, GST extra.' }],
  },
  {
    city: 'Deoghar', district: 'Deoghar', state: 'Jharkhand',
    slug: 'waterproofing-contractor-in-deoghar',
    localities: ['Deoghar town', 'Baidyanath Dham area', 'Jasidih', 'Mohanpur', 'Sarath', 'Madhupur'],
    context: 'Deoghar Baba Baidyanath Dham ke karan saal bhar shraddhaluon ka kendra hai; hotel, dharamshala aur lodge buildings me bathroom aur terrace waterproofing ki lagatar zaroorat rehti hai.',
    problemNote: 'Hotel bathroom leakage, terrace seepage aur deewar nami Deoghar ki mukhya samasyayein hain.',
    nearby: [
      { label: 'Waterproofing in Banka', href: '/waterproofing-contractor-in-banka' },
      { label: 'Waterproofing in Jamui', href: '/waterproofing-contractor-in-jamui' },
      { label: 'Waterproofing services in Jharkhand', href: '/waterproofing-services-in-jharkhand' },
    ],
    faqs: [rateFaq('Deoghar'), travelFaq('Deoghar'), warrantyFaq('Deoghar'),
      { question: 'Deoghar me hotel ke kai bathroom ek saath waterproof ho sakte hain kya?', answer: 'Haan, commercial project ke roop me schedule karke kai bathroom/toilet ek saath hote hain, taaki hotel band kam se kam samay rahe. Kamron ki sankhya bata kar estimate lein.' }],
  },
  {
    city: 'Hazaribagh', district: 'Hazaribag', state: 'Jharkhand',
    slug: 'waterproofing-contractor-in-hazaribagh',
    localities: ['Hazaribagh town', 'Barhi', 'Ichak', 'Katkamsandi', 'Chouparan', 'Barkagaon'],
    context: 'Hazaribagh pathari mausam wala shikshan-kendra sheher hai; school, college aur hostel buildings ke saath residential ilaakon me chhat leakage aam hai.',
    problemNote: 'Terrace leakage, hostel bathroom waterproofing aur deewar seelan Hazaribagh ki aam zarooratein hain.',
    nearby: [
      { label: 'Waterproofing in Ranchi', href: '/blog/waterproofing-services-in-ranchi-jharkhand' },
      { label: 'Waterproofing in Bokaro', href: '/waterproofing-contractor-in-bokaro' },
      { label: 'Waterproofing services in Jharkhand', href: '/waterproofing-services-in-jharkhand' },
    ],
    faqs: [rateFaq('Hazaribagh'), travelFaq('Hazaribagh'), warrantyFaq('Hazaribagh'),
      { question: 'Hazaribagh me school/hostel building ka waterproofing project hota hai kya?', answer: 'Haan, institutional buildings ke terrace, bathroom aur tank waterproofing suitable project size par hote hain. Chhuttiyon ke schedule ke hisaab se kaam plan kiya ja sakta hai.' }],
  },
  {
    city: 'Kanpur', district: 'Kanpur Nagar', state: 'Uttar Pradesh',
    slug: 'waterproofing-contractor-in-kanpur',
    localities: ['Kakadeo', 'Kalyanpur', 'Kidwai Nagar', 'Barra', 'Panki', 'Jajmau', 'Civil Lines'],
    context: 'Kanpur UP ka bada industrial sheher hai; Jajmau-Panki belt ki factories aur ghane residential ilaakon me industrial aur ghar dono tarah ka waterproofing kaam aata hai.',
    problemNote: 'Industrial roof/expansion joint, basement seepage aur terrace-bathroom leakage Kanpur ki khaas zarooratein hain.',
    nearby: [
      { label: 'Waterproofing in Lucknow', href: '/blog/waterproofing-service-contractor-company-in-lucknow-uttar-pradesh' },
      { label: 'Waterproofing in Prayagraj', href: '/waterproofing-contractor-in-prayagraj' },
      { label: 'Waterproofing services in Uttar Pradesh', href: '/waterproofing-services-in-uttar-pradesh' },
    ],
    faqs: [rateFaq('Kanpur'), travelFaq('Kanpur'), warrantyFaq('Kanpur'),
      { question: 'Kanpur me factory ke liye waterproofing team Patna se aayegi kya?', answer: 'Haan, suitable project size par team travel karti hai. Project ka area, kaam ki prakriti aur samay-seema pehle discuss hokar quotation 15 din valid rehta hai.' }],
  },
  {
    city: 'Prayagraj', district: 'Prayagraj', state: 'Uttar Pradesh',
    slug: 'waterproofing-contractor-in-prayagraj',
    localities: ['Civil Lines', 'Naini', 'Jhusi', 'Phaphamau', 'Kareli', 'Rajapur', 'Katra'],
    context: 'Prayagraj sangam-nagari hai; purane mohallon ki imaraton aur Naini industrial area dono me waterproofing ki alag-alag zarooratein hain. Nadi kinare ke ilaakon me nami zyada rehti hai.',
    problemNote: 'Purani chhaton ka leakage, deewar seelan aur bathroom waterproofing Prayagraj ki aam samasyayein hain.',
    nearby: [
      { label: 'Waterproofing in Varanasi (Banaras)', href: '/blog/waterproofing-service-waterproofing-contractor-waterproofing-company-in-varanasi-banaras-uttar-pradesh-osl-waterproofing-solution-chemicals' },
      { label: 'Waterproofing in Kanpur', href: '/waterproofing-contractor-in-kanpur' },
      { label: 'Waterproofing services in Uttar Pradesh', href: '/waterproofing-services-in-uttar-pradesh' },
    ],
    faqs: [rateFaq('Prayagraj'), travelFaq('Prayagraj'), warrantyFaq('Prayagraj'),
      { question: 'Prayagraj me purane makan ki chhat leakage ka sthayi ilaaj kya hai?', answer: 'Purani chhat par pehle kharab parat aur crack ki jaanch hoti hai, phir coating/membrane ya brick-bat coba me se sahi system chuna jata hai. Upar-upar patch karne se leakage har barsaat laut aati hai.' }],
  },
  {
    city: 'Gorakhpur', district: 'Gorakhpur', state: 'Uttar Pradesh',
    slug: 'waterproofing-contractor-in-gorakhpur',
    localities: ['Golghar', 'Rustampur', 'Basharatpur', 'Gorakhnath', 'Shahpur', 'Khalilabad road area'],
    context: 'Gorakhpur Purvanchal ka pramukh sheher hai, Rapti kinare. Baadh-prabhavit ilaakon me ground floor ki deewaron aur neev me nami ki samasya aam hai.',
    problemNote: 'Rising damp, chhat leakage aur bathroom waterproofing Gorakhpur ki mukhya zarooratein hain.',
    nearby: [
      { label: 'Waterproofing in Siwan', href: '/waterproofing-contractor-in-siwan' },
      { label: 'Waterproofing in Lucknow', href: '/blog/waterproofing-service-contractor-company-in-lucknow-uttar-pradesh' },
      { label: 'Waterproofing services in Uttar Pradesh', href: '/waterproofing-services-in-uttar-pradesh' },
    ],
    faqs: [rateFaq('Gorakhpur'), travelFaq('Gorakhpur'), warrantyFaq('Gorakhpur'),
      { question: 'Gorakhpur me baadh ke baad ghar ki deewaron ka kya ilaaj karein?', answer: 'Deewar sukhne ke baad kharab plaster hata kar damp-proof treatment aur sahi plaster-paint system lagta hai. Neeche ke hisse me injection grouting se nami ka rasta bhi roka ja sakta hai.' }],
  },
  {
    city: 'Agra', district: 'Agra', state: 'Uttar Pradesh',
    slug: 'waterproofing-contractor-in-agra',
    localities: ['Tajganj', 'Kamla Nagar', 'Dayalbagh', 'Sikandra', 'Bodla', 'Shahganj', 'Fatehabad Road'],
    context: 'Agra paryatan-nagari hai; Tajganj-Fatehabad Road belt ke hotelon aur residential colonies me bathroom, terrace aur tank waterproofing ki lagatar maang hai.',
    problemNote: 'Hotel bathroom leakage, terrace seepage aur water tank waterproofing Agra ki khaas zarooratein hain.',
    nearby: [
      { label: 'Waterproofing in Kanpur', href: '/waterproofing-contractor-in-kanpur' },
      { label: 'Waterproofing in Lucknow', href: '/blog/waterproofing-service-contractor-company-in-lucknow-uttar-pradesh' },
      { label: 'Waterproofing services in Uttar Pradesh', href: '/waterproofing-services-in-uttar-pradesh' },
    ],
    faqs: [rateFaq('Agra'), travelFaq('Agra'), warrantyFaq('Agra'),
      { question: 'Agra me hotel project ke liye waterproofing ka quotation kaise milega?', answer: 'Kamron/chhat ka area aur kaam ki details WhatsApp 7070996655 par bhejein. Suitable project size par inspection aur likhit quotation (15 din valid) diya jata hai.' }],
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
      Katihar: '/waterproofing-contractor-in-katihar', Munger: '/waterproofing-contractor-in-munger',
      'West Champaran': '/waterproofing-contractor-in-bettiah', Saharsa: '/waterproofing-contractor-in-saharsa',
      Siwan: '/waterproofing-contractor-in-siwan', 'East Champaran': '/waterproofing-contractor-in-motihari',
      Arwal: '/waterproofing-contractor-in-arwal', Aurangabad: '/waterproofing-contractor-in-aurangabad-bihar',
      Nawada: '/waterproofing-contractor-in-nawada', Jamui: '/waterproofing-contractor-in-jamui',
      Banka: '/waterproofing-contractor-in-banka', Kishanganj: '/waterproofing-contractor-in-kishanganj',
      Madhubani: '/waterproofing-contractor-in-madhubani', Sitamarhi: '/waterproofing-contractor-in-sitamarhi',
    },
  },
  {
    state: 'Jharkhand', slug: 'waterproofing-services-in-jharkhand',
    intro: 'OSL Jharkhand ke sabhi 24 districts me suitable project size par waterproofing projects leta hai — Ranchi, Dhanbad, Jamshedpur (East Singhbhum), Bokaro samet. Patna se team travel karti hai, isliye door ke districts me minimum job value project dekh kar pehle discuss hoti hai. Enquiry: call/WhatsApp 7070996655.',
    districts: ['Bokaro','Chatra','Deoghar','Dhanbad','Dumka','East Singhbhum','Garhwa','Giridih','Godda','Gumla','Hazaribag','Jamtara','Khunti','Koderma','Latehar','Lohardaga','Pakur','Palamu','Ramgarh','Ranchi','Sahibganj','Seraikela-Kharsawan','Simdega','West Singhbhum'],
    links: {
      Ranchi: '/blog/waterproofing-services-in-ranchi-jharkhand',
      'East Singhbhum': '/waterproofing-contractor-in-jamshedpur',
      Dhanbad: '/waterproofing-contractor-in-dhanbad', Bokaro: '/waterproofing-contractor-in-bokaro',
      Deoghar: '/waterproofing-contractor-in-deoghar', Hazaribag: '/waterproofing-contractor-in-hazaribagh',
    },
  },
  {
    state: 'Uttar Pradesh', slug: 'waterproofing-services-in-uttar-pradesh',
    intro: 'OSL Uttar Pradesh ke sabhi 75 districts me suitable project size par waterproofing kaam karta hai — Lucknow, Varanasi (Banaras), Prayagraj, Kanpur samet. Patna based team ke liye door ke districts me project size aur schedule pehle confirm hota hai. Enquiry: call/WhatsApp 7070996655.',
    districts: ['Agra','Aligarh','Ambedkar Nagar','Amethi','Amroha','Auraiya','Ayodhya','Azamgarh','Bagpat','Bahraich','Ballia','Balrampur','Banda','Barabanki','Bareilly','Basti','Bhadohi','Bijnor','Budaun','Bulandshahr','Chandauli','Chitrakoot','Deoria','Etah','Etawah','Farrukhabad','Fatehpur','Firozabad','Gautam Buddha Nagar','Ghaziabad','Ghazipur','Gonda','Gorakhpur','Hamirpur','Hapur','Hardoi','Hathras','Jalaun','Jaunpur','Jhansi','Kannauj','Kanpur Dehat','Kanpur Nagar','Kasganj','Kaushambi','Kushinagar','Lakhimpur Kheri','Lalitpur','Lucknow','Maharajganj','Mahoba','Mainpuri','Mathura','Mau','Meerut','Mirzapur','Moradabad','Muzaffarnagar','Pilibhit','Pratapgarh','Prayagraj','Raebareli','Rampur','Saharanpur','Sambhal','Sant Kabir Nagar','Shahjahanpur','Shamli','Shravasti','Siddharthnagar','Sitapur','Sonbhadra','Sultanpur','Unnao','Varanasi'],
    links: {
      Lucknow: '/blog/waterproofing-service-contractor-company-in-lucknow-uttar-pradesh',
      Varanasi: '/blog/waterproofing-service-waterproofing-contractor-waterproofing-company-in-varanasi-banaras-uttar-pradesh-osl-waterproofing-solution-chemicals',
      'Kanpur Nagar': '/waterproofing-contractor-in-kanpur',
      Prayagraj: '/waterproofing-contractor-in-prayagraj',
      Gorakhpur: '/waterproofing-contractor-in-gorakhpur', Agra: '/waterproofing-contractor-in-agra',
    },
  },
]

export const districtBySlug = (slug: string) => DISTRICT_PAGES.find((d) => d.slug === slug)
export const stateHubBySlug = (slug: string) => STATE_HUBS.find((s) => s.slug === slug)
