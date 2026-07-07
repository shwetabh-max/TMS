export const agent = {
  name: 'Rohit Sharma',
  firstName: 'Rohit',
  posp: 'POSP ID UK/HLD/4207',
  city: 'Haldwani',
  locality: 'Rajpur Road area, near Clock Tower',
  languages: ['English', 'Hindi', 'Kumaoni'],
  expYears: '10+',
  policiesBand: '300+',
  clubTier: 'Gold Club',
  rating: 4.9,
  reviewCount: 23,
  pulse: 78,
  pulseDelta: 4,
}

export const todayStats = [
  { label: 'Page views', value: 46, delta: '+12' },
  { label: 'Calls', value: 3, delta: '+1' },
  { label: 'WhatsApp', value: 5, delta: '+2' },
  { label: 'New reviews', value: 1, delta: '' },
]

export const viewsSpark = [18, 22, 15, 28, 24, 31, 26, 35, 29, 41, 38, 44, 39, 46]
export const callsSpark = [1, 0, 2, 1, 1, 3, 2, 2, 1, 3, 2, 4, 2, 3]

export const queryClasses = [
  { q: 'bike insurance agent haldwani', n: 12 },
  { q: 'rohit sharma insurance', n: 9 },
  { q: 'insurance agent near me', n: 7 },
  { q: 'car insurance renewal haldwani', n: 5 },
]

export const leads = [
  { name: 'Suresh V.', product: 'Two Wheeler renewal · Activa 5G', src: 'bike insurance agent haldwani', time: '9:40 AM', status: 'New', kind: 'call', dur: '2:14' },
  { name: 'Meena T.', product: 'Health · family of 4', src: 'insurance agent near me', time: 'Yesterday', status: 'Contacted', kind: 'wa' },
  { name: 'Arif K.', product: 'Car · Baleno 2022', src: 'rohit sharma insurance', time: 'Yesterday', status: 'Quoted', kind: 'call', dur: '4:02' },
]

export const eligibleAsks = [
  { name: 'Vaibhav Jhanji', policy: 'Two Wheeler issued 2 days ago', state: 'ready' },
  { name: 'Saket Masta', policy: 'Car renewal issued 4 days ago', state: 'ready' },
  { name: 'Pooja R.', policy: 'Health issued 6 days ago', state: 'sent' },
]

export const reviews = [
  { name: 'Suresh Verma', stars: 5, when: '2 days ago', lang: null, voice: false, text: 'Rohit ji renewed my Activa policy in 10 minutes on call. Very patient with all my questions about zero-dep.' },
  { name: 'Kamla Devi', stars: 5, when: '1 week ago', lang: 'Hindi', voice: true, dur: '0:38', text: 'क्लेम के समय पूरा साथ दिया, बहुत भरोसेमंद हैं।' },
  { name: 'Deepak Bisht', stars: 4, when: '2 weeks ago', lang: null, voice: false, text: 'Got my commercial vehicle insured at a good premium. Quick responses on WhatsApp.' },
]

export const updates = [
  { kind: 'pinned', tag: 'PB Update · Pinned', title: 'Third-party premium rates revised from 1 July', body: 'New IRDAI-notified TP rates now apply to all two wheelers.', when: '4 days ago', state: 'published' },
  { kind: 'own', tag: 'Your post', title: 'Office photo', body: 'Serving customers this Saturday near Clock Tower — call anytime.', when: '3 days ago', state: 'published', views: 214 },
  { kind: 'own', tag: 'Your post', title: 'Customer felicitation', body: 'Handed over claim cheque to Bisht ji today.', when: '1 hr ago', state: 'review', eta: '~20 min', reason: 'Image quality check' },
  { kind: 'own', tag: 'Your post', title: 'New office board', body: 'Visit us at 12/4 Awas Vikas Colony…', when: 'Yesterday', state: 'rejected', reason: 'Door address detected — replaced with “Near Clock Tower”. Tap to repost safely.' },
]

export const hqDraft = {
  title: 'Diwali greetings tile',
  body: '“इस दिवाली, सुरक्षा का उपहार” — your name, photo & call button included.',
  goesLive: 'Goes live 29 Oct, 9 AM',
}

export const tones = ['Empathetic', 'Energetic', 'Polite', 'Friendly', 'Professional', 'Responsive']

export const toneDrafts = {
  Empathetic: [
    'I know insurance decisions can feel heavy — that is exactly why I am here. For 10+ years I have helped families across Haldwani protect what matters, one honest conversation at a time.',
    'Behind every policy is a family I have promised to stand by. 300+ Haldwani households trust me for that promise — in English, Hindi or Kumaoni, I am one call away.',
  ],
  Energetic: [
    'Bike, car, health or life — let’s get you covered today! 10+ years, 300+ policies and counting across Haldwani. One call and your renewal is done before your chai gets cold.',
    'Haldwani, your insurance is my mission! Fast quotes, faster renewals, zero confusion — that is my promise, backed by 300+ happy policyholders.',
  ],
  Polite: [
    'May I help you choose the right insurance? It would be my privilege. I have served Haldwani for over 10 years and assisted with 300+ policies, always at your convenience.',
    'Thank you for visiting my page. I humbly offer guidance on motor, health and life insurance, and would be honoured to assist your family as I have 300+ others in Haldwani.',
  ],
  Friendly: [
    'Hi, I am Rohit — your insurance friend in Haldwani! From your first bike to your family’s health cover, I have spent 10+ years making insurance simple for 300+ neighbours like you.',
    'Namaste! Think of me as the neighbour who happens to know insurance inside-out. 10+ years, 300+ policies, and always time for your questions — in Hindi, English or Kumaoni.',
  ],
  Professional: [
    'PBPartners-certified advisor with 10+ years of experience and 300+ policies serviced across motor, health and life insurance in Haldwani. Structured advice, transparent process, documented support at claim time.',
    'I provide end-to-end insurance advisory in Haldwani — needs assessment, quote comparison across 51+ insurers, and claim-time assistance. 10+ years of practice, 300+ policies serviced.',
  ],
  Responsive: [
    'Message me and expect a reply in minutes, not days. 10+ years in Haldwani, 300+ policies, and a simple rule: your renewal, quote or claim query never waits overnight.',
    'Quick question? Quick answer. That is how I have served 300+ Haldwani customers for 10+ years — on call and WhatsApp, in your language, when you need it.',
  ],
}

export const aiStaff = [
  { role: 'Sourcing Executive', desc: 'Greets page visitors 24×7, qualifies their need & books callbacks', tonight: 'Qualified 2 leads · booked 1 callback for 6 PM' },
  { role: 'Advisory Executive', desc: 'Suggests the right plan from PB-approved product matrix', tonight: 'Shared 3 recommendations (2W zero-dep, health top-up)' },
  { role: 'Service Executive', desc: 'Handles existing customers — endorsements, claim status, documents', tonight: 'Created 2 tickets · claim status shared with Bisht ji' },
]

export const botChat = [
  { who: 'c', text: 'Bike insurance renew karna hai' },
  { who: 'b', text: 'Sure! Which bike is it, and when does the policy expire?' },
  { who: 'c', text: 'Activa 5G, 12 July' },
  { who: 'b', text: 'Noted — Activa 5G, expiring 12 Jul. Rohit ji will call you today at 6 PM with the best quotes. Your number stays private.' },
]

export const gmbPhotos = [
  { label: 'Shopfront with signage', state: 'done', note: 'AI check passed' },
  { label: 'Office interior', state: 'done', note: 'AI check passed' },
  { label: 'You at your desk', state: 'pending', note: 'Required for verification' },
]

export const cityAgents = [
  { name: 'Rohit Sharma', area: 'Rajpur Road area', rating: 4.9, reviews: 23, lobs: 'Car · 2W · Health', tier: 'Gold' },
  { name: 'Anita Joshi', area: 'Kusumkhera', rating: 4.8, reviews: 31, lobs: 'Health · Life', tier: 'Platinum' },
  { name: 'Mohd. Faisal', area: 'Mandi Chowk area', rating: 4.7, reviews: 12, lobs: 'Commercial · Car', tier: 'Silver' },
  { name: 'Prakash Rawat', area: 'Kathgodam side', rating: 4.8, reviews: 18, lobs: '2W · Car · Life', tier: 'Gold' },
]

export const otherCities = ['Sikar', 'Jaipur', 'Indore', 'Nashik', 'Rudrapur']

export const faqs = [
  { q: 'My bike policy expired last month. Can I still renew?', a: 'Yes — expired two wheeler policies can be renewed after a quick inspection. Rohit arranges this in Haldwani, usually within a day. Riding uninsured is illegal, so call before you ride.' },
  { q: 'Which insurers can Rohit quote from?', a: 'As a PBPartners advisor he compares plans across 51+ insurers for motor, health, life and commercial vehicles, and recommends from a PB-approved product list.' },
]

/* ---------- Content engine v2 (customer page depth) ---------- */

export const planSections = [
  {
    lob: 'Two Wheeler', icon: 'two_wheeler', color: '#0065ff',
    plans: ['Comprehensive', 'Third-Party', 'Zero-Dep add-on'],
    hook: 'Renew in 10 minutes on call — even if your policy expired.',
  },
  {
    lob: 'Car', icon: 'directions_car', color: '#7c5cd4',
    plans: ['Comprehensive', 'Zero-Dep', 'Engine Protect', 'NCB Protect'],
    hook: 'Monsoon tip: engine-protect matters in Haldwani. Ask Rohit.',
  },
  {
    lob: 'Health', icon: 'ecg_heart', color: '#e2571f',
    plans: ['Family Floater', 'Top-up Cover', 'Senior Citizen'],
    hook: 'Cashless network hospitals across Nainital district.',
  },
  {
    lob: 'Term Life', icon: 'family_restroom', color: '#04693f',
    plans: ['Term Plan', 'Return of Premium', 'Life + Critical Illness'],
    hook: 'Income protection for your family, in your language.',
  },
  {
    lob: 'Commercial Vehicle', icon: 'local_shipping', color: '#b07508',
    plans: ['Goods Carrier', 'Passenger Carrier', 'Tractor'],
    hook: 'Fleet or single truck — permits and claims handled.',
  },
]

export const articles = [
  { title: 'Bike insurance expired? Here is exactly what to do', cat: 'Two Wheeler', read: '4 min', pick: true },
  { title: 'Zero-dep vs comprehensive: what actually pays at claim time', cat: 'Car', read: '6 min' },
  { title: 'How much health cover does a family of 4 need in 2026?', cat: 'Health', read: '5 min' },
]

export const cityPulse = {
  month: 'July',
  rows: [
    { icon: 'two_wheeler', text: '2,400+ bike policies come up for renewal in Haldwani this month' },
    { icon: 'rainy', text: 'Monsoon season: engine-protect queries are rising across Uttarakhand' },
    { icon: 'ecg_heart', text: 'Health top-up interest in Nainital district is up 18% this quarter' },
  ],
}

export const claimStories = [
  { amount: '₹48,000', type: 'Two wheeler accident claim', insurer: 'settled in 6 days', when: 'May 2026' },
  { amount: '₹2.1 L', type: 'Health hospitalisation (cashless)', insurer: 'approved in 4 hours', when: 'Mar 2026' },
]

/* ---------- Partner launch journey ---------- */

export const launchSteps = [
  { t: 'Claim your page', s: 'Your details are pre-filled from KYC', state: 'done', time: '' },
  { t: 'Add your photo', s: 'Pages with a real photo get 2× more calls', state: 'done', time: '' },
  { t: 'Pick your intro voice', s: 'Friendly · chosen in AI Studio', state: 'done', time: '' },
  { t: 'Verify your call number', s: 'Test call from PB telephony — 30 seconds', state: 'done', time: '' },
  { t: 'Get your first review', s: '2 asks sent · Vaibhav usually replies by evening', state: 'active', time: '1 tap' },
  { t: 'Go live on Google', s: 'Unlocks when your first review lands', state: 'locked', time: '' },
]

export const weeklyRhythm = [
  { icon: 'campaign', t: 'Monday · approve the PB post', s: 'One tap. Keeps your page active for Google.', time: '1 min' },
  { icon: 'rate_review', t: 'After every sale · ask for a review', s: 'The app reminds you the moment a policy is issued.', time: '1 tap' },
  { icon: 'call', t: 'Same day · return missed page calls', s: 'Leads called back within 4 hours convert 3× better.', time: '5 min' },
  { icon: 'photo_camera', t: 'Monthly · add one office photo', s: 'Fresh photos boost your Google Maps ranking.', time: '2 min' },
]
