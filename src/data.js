/* ==========================================================================
   DECK DATA — every statistic, claim and illustrative example in one place.
   Evidence status: "published" | "preliminary" | "illustrative" | "proposed".
   Nothing here is invented: published figures cite their source; preliminary
   figures come from the original Steel MART presentation and are NOT verified.
   ========================================================================== */
/* Slide 12 sources: each page directly supports the cells that cite it (reviewed 7 Dec 2026). */
const NV = 'Not confirmed in the public sources reviewed. This does not mean the feature is absent.';
const SRC = {
  jsw: 'https://www.jswsteel.in/?p=4593',
  jswHome: 'https://www.jswonemsme.com/',
  jswCredit: 'https://www.jswonemsme.com/credit',
  sb: 'https://www.steelbazaar.com/',
  sbFin: 'https://www.steelbazaar.com/supply-chain-finance/?component=sbmax',
  mogRfq: 'https://www.moglix.com/blog/moglix-rfq-process-order-in-bulk/',
  mogHome: 'https://corporate.moglix.com/',
  mogSol: 'https://corporate.moglix.com/our-solutions',
  mogP2p: 'https://corporate.moglix.com/our-solutions/procure-to-pay',
  imBuy: 'https://help.indiamart.com/?p=4615',
  imTrust: 'https://help.indiamart.com/knowledge-base/trustseal-pro/',
};
window.DECK = {
  reviewed: '26 Nov 2026',

  /* ---- Slide 3: published (Ministry of Steel, An Overview of Steel Sector, July 2026, Table 2; data: Joint Plant Committee) ---- */
  market: {
    consumption: {
      unit: 'million tonnes',
      series: [
        { fy: '2021-22', v: 105.75 },
        { fy: '2022-23', v: 119.89 },
        { fy: '2023-24', v: 136.29 },
        { fy: '2024-25', v: 152.13 },
        { fy: '2025-26', v: 164.36 },
      ],
    },
    crudeProduction: 170.15,   // FY 2025-26, Table 2
    capacity: 220.4,           // installed crude steel capacity 2025-26, same document
    capacityTarget: 300,       // National Steel Policy 2017 target for 2030-31 (steel.gov.in/node/42)
    preliminary: [             // original Steel MART deck. NOT verified.
      { label: 'Steel material traders', ncr: '1,000–1,800', india: '20,000–35,000' },
      { label: 'Steel building manufacturers', ncr: '400', india: '2,500' },
      { label: 'Steel accessories and component traders', ncr: '600', india: null },
    ],
  },

  /* ---- Slide 5: ecosystem as a beam. hub = beam centre; parties are its supports at y = hub.y,
          flows hang above the beam, partners below. x/y are slide coordinates of each joint. ---- */
  /* ---- Proposed initial focus (a hypothesis to validate, not a decision). Slides 5-9, 15 and 16 read from it. ---- */
  focus: {
    region: 'Delhi NCR',
    buyer: 'Contractors and project owners building warehouses and industrial sheds',
    supplier: 'Structural steel traders and stockists',
    useCase: 'One structured RFQ that returns comparable quotes',
    short: 'Warehouse and industrial-shed buyers and structural steel traders, connected through one structured RFQ',
  },

  ecosystem: {
    hub: { x: 960, y: 600, x0: 300, x1: 1620 },
    nodes: [
      { id: 'buyers', phase: 'initial',    label: 'Buyers',            icon: 'search',     x: 300,  y: 600, r: 58, kind: 'party',
        gets: 'Plain-language search, structured requirements and an explained shortlist.',
        brings: 'Requirements, tenders and project briefs.', pair: 'sellers' },
      { id: 'sellers', phase: 'initial',   label: 'Sellers',           icon: 'factory',    x: 1620, y: 600, r: 58, kind: 'party',
        gets: 'A structured profile and relevant enquiries matched to their capability.',
        brings: 'Catalogues, capacity, credentials and quotations.', pair: 'buyers' },
      { id: 'tenders', phase: 'initial',   label: 'Tenders',           icon: 'file-text',  x: 760,  y: 430, r: 46, kind: 'flow',
        gets: 'Requirements structured into reviewable RFQs, with missing details flagged.',
        brings: 'A common format that makes quotations comparable.', pair: 'sellers' },
      { id: 'projects', phase: 'later',  label: 'Projects',          icon: 'building-2', x: 1160, y: 430, r: 46, kind: 'flow',
        gets: 'A project brief turned into a coordinated shortlist of partners.',
        brings: 'Scope, location and timeline for matching.', pair: 'services' },
      { id: 'logistics', phase: 'later', label: 'Logistics',         icon: 'truck',      x: 700,  y: 780, r: 46, kind: 'partner',
        gets: 'Visibility to projects that need haulage, cranes, hydras and scaffolding.',
        brings: 'Transport and equipment capacity.', pair: 'buyers' },
      { id: 'finance', phase: 'later',   label: 'Finance',           icon: 'landmark',   x: 960,  y: 780, r: 46, kind: 'partner',
        gets: 'Introductions to businesses and projects that need finance or insurance.',
        brings: 'Finance and insurance offers. No payment handling by the platform.', pair: 'buyers' },
      { id: 'services', phase: 'later',  label: 'Service providers', icon: 'pencil-ruler', x: 1220, y: 780, r: 46, kind: 'partner',
        gets: 'Discovery by project fit: architects, designers, engineers, MEP and civil contractors.',
        brings: 'Expertise and project experience.', pair: 'projects' },
    ],
  },

  /* ---- Slide 12: competitor matrix. state: s=stated, p=partly stated, n=not verified, x=out of initial scope, h=proposed ---- */
  competitors: {
    reviewed: '7 Dec 2026',
    cols: [
      { id: 'jsw', name: 'JSW One' },
      { id: 'sb',  name: 'SteelBazaar' },
      { id: 'mog', name: 'Moglix' },
      { id: 'im',  name: 'IndiaMART' },
      { id: 'us',  name: 'This platform', sub: 'proposed' },
    ],
    /* Each "s" (publicly stated) or "p" (partly stated) cell is [status, note, source URL]: the page that
       directly supports that specific feature. "n" = not confirmed in the public sources reviewed,
       which does not mean the feature is absent. */
    groups: [
      { title: 'What each platform publicly states', rows: [
        { label: 'Post a requirement or RFQ', cells: {
          jsw: ['p', 'Shows a "Get a quote for your material requirement" option. How a request is handled is not described.', SRC.jswHome],
          sb:  ['s', 'States that sourcing "starts with a simple RFQ".', SRC.sb],
          mog: ['p', 'A 2018 blog post describes an RFQ ("Bulk Order Query") that Moglix executives review and quote within 24 hours. Not a multi-supplier RFQ.', SRC.mogRfq],
          im:  ['s', 'Buyers post a requirement and IndiaMART "will connect you with relevant suppliers".', SRC.imBuy],
          us:  ['h', 'Guided or free-text requirement, structured by AI and confirmed by the buyer before it is sent.'] } },
        { label: 'Business verification', cells: {
          jsw: ['n', NV],
          sb:  ['p', 'Refers to a "verified database of sources". The verification method is not stated.', SRC.sb],
          mog: ['n', NV],
          im:  ['p', 'TrustSEAL Pro, a paid seller programme, lists GST validation via OTP, bank account name verification and a video verification call.', SRC.imTrust],
          us:  ['h', 'GST plus additional business verification. GST confirms registration information only.'] } },
        { label: 'Quote or price comparison', cells: {
          jsw: ['n', NV],
          sb:  ['s', 'States that the platform "compares pricing data from different suppliers".', SRC.sb],
          mog: ['n', NV],
          im:  ['n', NV],
          us:  ['h', 'Side-by-side quotes that surface differences in scope, price, freight, taxes, lead time, validity and exclusions.'] } },
        { label: 'Credit or financing', cells: {
          jsw: ['s', 'Its credit page describes channel finance and buy-now-pay-later credit facilities.', SRC.jswCredit],
          sb:  ['s', 'Its SB InstaFin page lists sales invoice discounting and purchase invoice financing.', SRC.sbFin],
          mog: ['s', 'Lists supply-chain financing: EXIM, channel financing and invoice discounting.', SRC.mogSol],
          im:  ['p', 'Its TrustSEAL Pro page lists "Business Loans" among the programme features. No terms or providers are given.', SRC.imTrust],
          us:  ['h', 'Finance and insurance partners are discoverable. The platform does not handle payments.'] } },
        { label: 'AI assistance', cells: {
          jsw: ['n', NV],
          sb:  ['p', 'Calls itself an "AI-powered B2B steel marketplace" whose AI reviews its supplier database for discovery and price evaluation. No method or results are shown.', SRC.sb],
          mog: ['p', 'Lists Cognilix under "AI-Led Solutions", including Spend and RFQ Analytics. The detail is on a separate site that was not reviewed.', SRC.mogHome],
          im:  ['n', NV],
          us:  ['h', 'Requirement understanding and supplier matching, with the evidence behind each recommendation.'] } },
        { label: 'Delivery or order tracking', cells: {
          jsw: ['s', 'States that JSW One MSME offers "order tracking".', SRC.jsw],
          sb:  ['s', 'States location-based delivery and "tracking of the entire process".', SRC.sb],
          mog: ['s', 'Lists "Shipment & Logistics Tracking" in its procure-to-pay solution.', SRC.mogP2p],
          im:  ['n', NV],
          us:  ['x', 'Outside the initial scope. Buyers and sellers handle delivery themselves.'] } },
      ] },
      { title: 'Where we propose to differentiate (hypotheses to test)', rows: [
        { label: 'Steel and PEB-specific taxonomy', gap: 'Listings are noisy and every enquiry arrives in a different shape, so few results match the actual requirement.', cells: {
          jsw: ['n', NV],
          sb:  ['p', 'Lists structural steel, girders, trusses, purlins and roofing systems. PEB is not a product category on the pages reviewed.', SRC.sb],
          mog: ['n', NV],
          im:  ['n', NV],
          us:  ['h', 'Technical categories, grades, sections and PEB components captured as structured data.'] } },
        { label: 'Explainable AI matching', gap: 'Profiles describe a company, not what it can supply or build.', cells: {
          jsw: ['n', NV],
          sb:  ['n', NV],
          mog: ['n', NV],
          im:  ['n', NV],
          us:  ['h', 'Each recommendation shows its evidence and flags missing or stale information.'] } },
        { label: 'Project-level partner discovery', gap: 'Each partner is found and coordinated separately.', cells: {
          jsw: ['p', 'Describes JSW One Platforms as offering "turnkey construction solutions". Multi-vendor partner discovery is not stated.', SRC.jsw],
          sb:  ['n', NV],
          mog: ['n', NV],
          im:  ['n', NV],
          us:  ['h', 'A project brief becomes a coordinated shortlist across PEB, steel, design, execution and logistics.'] } },
        { label: 'Evidence-based trust', gap: 'Hard to tell which businesses are real, current and capable.', cells: {
          jsw: ['n', NV],
          sb:  ['n', NV],
          mog: ['n', NV],
          im:  ['p', 'TrustSEAL Pro checks identity, documents, bank details, location and open disputes. No capability or performance evidence is described.', SRC.imTrust],
          us:  ['h', 'Three layers: identity, capability evidence and observed marketplace performance.'] } },
      ] },
    ],
  },

  /* ---- Slide 6: stakeholder groups (product-vision.md) ---- */
  stakeholders: [
    { id: 'materials', initial: true, title: 'Steel and material suppliers', icon: 'package',
      roles: ['Traders, stockists and distributors', 'Steel manufacturers', 'Plates, coils and structural sections', 'Fasteners, anchor bolts and sag rods', 'Insulation and welding consumables'] },
    { id: 'peb', title: 'PEB manufacturers', icon: 'warehouse',
      roles: ['PEB manufacturers', 'Turnkey PEB providers', 'Fabricators and roll-formers', 'Roofing, cladding and PUF panels', 'Purlins and related components'] },
    { id: 'design', title: 'Design and engineering', icon: 'pencil-ruler',
      roles: ['Architects', 'Structural designers and detailers', 'MEP consultants', 'Specialist engineering services'] },
    { id: 'exec', title: 'Contractors and execution', icon: 'hard-hat',
      roles: ['Construction companies and EPC contractors', 'Civil contractors', 'MEP and fire-line contractors', 'ACP and installation contractors', 'Labour and site-work providers'] },
    { id: 'logistics', title: 'Logistics and equipment', icon: 'truck',
      roles: ['Transport agencies', 'Crane, hydra and scaffolding providers', 'Machinery and equipment suppliers', 'Safety and tools providers'] },
    { id: 'finance', title: 'Finance and insurance', icon: 'landmark',
      roles: ['Finance companies', 'Insurance companies'] },
  ],

  /* ---- Slide 14: research workstreams (industry-research.md) ---- */
  research: [
    { id: 'supplier', name: 'Supplier universe', learn: 'Unique businesses by category, geography and size', how: 'Deduplicated directory build, GST and MCA data where appropriate, associations, field calls' },
    { id: 'sku', name: 'Product and SKU depth', learn: 'Product type, grade, dimensions, MOQ, stock status, lead time', how: 'Supplier catalogue audit and structured interviews' },
    { id: 'capability', name: 'Business capabilities', learn: 'Monthly tonnage, machine capability, project size, service radius', how: 'Supplier interviews with supporting evidence' },
    { id: 'demand', name: 'Buyer demand', learn: 'Categories, frequency, spend bands, urgency, project type', how: 'Buyer interviews and sample tender or BOQ review' },
    { id: 'workflow', name: 'Workflow and economics', learn: 'How enquiries, quotes and selection work today; willingness to pay', how: 'Process walkthroughs, pricing interviews, concept tests, controlled pilot' },
    { id: 'trust', name: 'Trust and risk', learn: 'Identity checks, certifications, references, ratings, disputes', how: 'Buyer and seller interviews and legal review' },
  ],

  /* ---- Slide 15: phased roadmap (no dates: timing depends on validation) ---- */
  roadmap: [
    { id: 'p1', name: 'Delhi NCR foundation and demand', milestones: ['Map and verify structural steel traders and stockists', 'Guided RFQs for warehouse and industrial-shed buyers', 'Comparable quotes and lead-quality measurement'], gate: 'Verified, active suppliers and qualified leads per requirement' },
    { id: 'p2', name: 'Ecosystem expansion', milestones: ['Add PEB manufacturers, designers, contractors, logistics, finance and insurance partners', 'Project-level partner matching', 'Test monetisation options'], gate: 'Shortlist acceptance and repeat enquiries' },
    { id: 'p3', name: 'Pan-India expansion', milestones: ['Extend coverage beyond NCR using the validated playbook', 'Keep lead relevance high as coverage grows'], gate: 'Seller-reported lead relevance holds as coverage grows' },
    { id: 'p4', name: 'Global reach', milestones: ['Offer the same platform to other countries and regions', 'Adapt categories, standards and verification to each market'], gate: 'The playbook proves repeatable outside India' },
  ],
};
