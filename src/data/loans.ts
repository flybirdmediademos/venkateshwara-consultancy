export type LoanCategory = 'residential' | 'personal-business' | 'vehicle' | 'agriculture-institutional' | 'property-refinance';

export interface LoanFaq {
  qEn: string;
  qTe: string;
  aEn: string;
  aTe: string;
}

export interface LoanService {
  slug: string;
  category: LoanCategory;
  featured: boolean;
  iconName:
    | 'Home'
    | 'Building2'
    | 'Wallet'
    | 'Briefcase'
    | 'ArrowLeftRight'
    | 'RefreshCcw'
    | 'Car'
    | 'Repeat'
    | 'Sprout'
    | 'GraduationCap'
    | 'Map'
    | 'FileSpreadsheet'
    | 'Landmark'
    | 'House'
    | 'Stethoscope'
    | 'KeyRound';
  image?: string;
  imageAltEn?: string;
  imageAltTe?: string;
  titleEn: string;
  titleTe: string;
  shortDescEn: string;
  shortDescTe: string;
  overviewEn: string;
  overviewTe: string;
  benefitsEn: string[];
  benefitsTe: string[];
  eligibilityEn: string[];
  eligibilityTe: string[];
  documentsEn: string[];
  documentsTe: string[];
  faqs: LoanFaq[];
}

export const LOAN_CATEGORIES: { id: LoanCategory | 'all'; labelEn: string; labelTe: string }[] = [
  { id: 'all', labelEn: 'All Services', labelTe: 'అన్ని సేవలు' },
  { id: 'residential', labelEn: 'Home & Property', labelTe: 'గృహ & ఆస్తి రుణాలు' },
  { id: 'personal-business', labelEn: 'Personal & Business', labelTe: 'వ్యక్తిగత & వ్యాపార' },
  { id: 'vehicle', labelEn: 'Vehicle', labelTe: 'వాహన రుణాలు' },
  { id: 'agriculture-institutional', labelEn: 'Agri, Doctor & School', labelTe: 'వ్యవసాయ, డాక్టర్ & పాఠశాల' },
  { id: 'property-refinance', labelEn: 'Refinance & Special', labelTe: 'రీఫైనాన్స్ & ప్రత్యేక రుణాలు' },
];

export const LOAN_SERVICES: LoanService[] = [
  {
    slug: 'home-loans',
    category: 'residential',
    featured: true,
    iconName: 'Home',
    image: '/images/home-loan-family.webp',
    imageAltEn: 'Representative photo of an Indian family smiling warmly inside a bright living room',
    imageAltTe: 'వెలుగుతో కూడిన ఇంటి గదిలో సంతోషంగా ఉన్న భారతీయ కుటుంబం (నమూనా చిత్రం)',
    titleEn: 'Home Loans',
    titleTe: 'గృహ రుణాలు (హోమ్ లోన్స్)',
    shortDescEn: 'End-to-end guidance for home construction, purchase, or extension financing across banks and NBFCs.',
    shortDescTe: 'ఇంటి నిర్మాణం, కొనుగోలు లేదా విస్తరణ కోసం బ్యాంకులు మరియు NBFC ల ద్వారా రుణ మార్గదర్శకత్వం.',
    overviewEn:
      'Building or buying a home is one of life’s biggest milestones. Venkateswara Consultancy helps salaried employees, self-employed professionals, and families in Nandyal evaluate suitable home loan options, understand repayment structures, and prepare accurate documentation before submitting to lenders.',
    overviewTe:
      'సొంత ఇల్లు నిర్మించుకోవడం లేదా కొనుగోలు చేయడం జీవితంలోని అతిపెద్ద లక్ష్యాలలో ఒకటి. నంద్యాలలోని ఉద్యోగులు, వ్యాపారవేత్తలు మరియు కుటుంబాలకు తగిన గృహ రుణ ఎంపికలను అర్థం చేసుకోవడంలో, డాక్యుమెంటేషన్ సిద్ధం చేయడంలో వెంకటేశ్వర కన్సల్టెన్సీ సహాయం చేస్తుంది.',
    benefitsEn: [
      'Explore options across public sector banks and NBFCs',
      'Guidance on loan tenure, EMI planning, and repayment comfort',
      'Structured checklist support for legal and technical documents',
      'Personalised follow-up assistance throughout lender evaluation',
    ],
    benefitsTe: [
      'ప్రభుత్వ రంగ బ్యాంకులు మరియు NBFC లలో అందుబాటులో ఉన్న ఎంపికల పరిశీలన',
      'రుణ కాలపరిమితి, EMI ప్రణాళికపై సరైన మార్గదర్శకత్వం',
      'లీగల్ మరియు టెక్నికల్ డాక్యుమెంట్ల జాబితా తయారీలో సహాయం',
      'బ్యాంకు పరిశీలన సమయంలో వ్యక్తిగత సమన్వయ సహకారం',
    ],
    eligibilityEn: [
      'Age, income stability, and repayment capacity as per lender policy',
      'Credit history (CIBIL score) reviewed directly by the lending institution',
      'Approved property title and valuation compliance',
      'Co-applicant options may be considered based on lender guidelines',
    ],
    eligibilityTe: [
      'రుణ సంస్థ నిబంధనల ప్రకారం వయస్సు, ఆదాయ స్థిరత్వం మరియు చెల్లింపు సామర్థ్యం',
      'క్రెడిట్ చరిత్ర (CIBIL స్కోర్) బ్యాంకు నిబంధనల ప్రకారం పరిశీలించబడుతుంది',
      'ఆస్తికి సంబంధించిన స్పష్టమైన టైటిల్ మరియు వాల్యుయేషన్',
      'రుణ సంస్థ నియమాలకు అనుగుణంగా సహ-దరఖాస్తుదారుని ఎంపిక',
    ],
    documentsEn: [
      'KYC identity and address proof (submitted directly to the lender)',
      'Income proof such as salary slips / Form 16 or ITRs for business owners',
      'Recent bank account statements (6 to 12 months, as requested by lender)',
      'Property title deeds, link documents, and approved construction plan',
    ],
    documentsTe: [
      'KYC గుర్తింపు మరియు చిరునామా పత్రాలు (నేరుగా బ్యాంకుకు సమర్పించాలి)',
      'జీతం స్లిప్పులు / ఫారమ్ 16 లేదా వ్యాపారస్తులకు ITR పత్రాలు',
      'గత 6 నుండి 12 నెలల బ్యాంకు ఖాతా స్టేట్‌మెంట్లు',
      'ఆస్తి టైటిల్ డీడ్‌లు, లింక్ డాక్యుమెంట్లు మరియు నిర్మాణ అనుమతి ప్లాన్',
    ],
    faqs: [
      {
        qEn: 'How much home loan can I enquire for?',
        qTe: 'నేను ఎంత మొత్తంలో గృహ రుణం కోసం విచారించవచ్చు?',
        aEn: 'Eligible amounts depend on your net income, existing obligations, property valuation, and the lender’s internal policy.',
        aTe: 'మీ నికర ఆదాయం, ఉన్న బాధ్యతలు, ఆస్తి విలువ మరియు బ్యాంకు నిబంధనల ఆధారంగా రుణ మొత్తం నిర్ణయించబడుతుంది.',
      },
      {
        qEn: 'Are interest rates fixed or floating?',
        qTe: 'వడ్డీ రేట్లు స్థిరంగా ఉంటాయా లేక మారుతుంటాయా?',
        aEn: 'Different banks and NBFCs offer floating or fixed rate structures; exact terms are confirmed directly in the lender’s sanction letter.',
        aTe: 'వివిధ బ్యాంకులు మరియు NBFC లు ఫ్లోటింగ్ లేదా ఫిక్స్‌డ్ వడ్డీ రేట్లను అందిస్తాయి. పూర్తి వివరాలు శాంక్షన్ లెటర్‌లో నిర్ధారించబడతాయి.',
      },
    ],
  },
  {
    slug: 'house-purchase-loans',
    category: 'residential',
    featured: false,
    iconName: 'Building2',
    image: '/images/residential-property.webp',
    imageAltEn: 'Representative photograph of a contemporary independent Indian house exterior',
    imageAltTe: 'ఆధునిక స్వతంత్ర నివాస గృహం బాహ్య చిత్రం (నమూనా చిత్రం)',
    titleEn: 'House Purchase Loans',
    titleTe: 'ఇంటి కొనుగోలు రుణాలు',
    shortDescEn: 'Dedicated assistance for buying ready-to-move houses, independent homes, or resale residential properties.',
    shortDescTe: 'సిద్ధంగా ఉన్న ఇల్లు, స్వతంత్ర గృహం లేదా రీసేల్ నివాస ఆస్తిని కొనుగోలు చేయడానికి రుణ సహాయం.',
    overviewEn:
      'Whether you are purchasing a newly built house or a resale residential property in and around Nandyal, we help you organise sale agreements, understand valuation steps, and coordinate with lenders for a smooth purchase journey.',
    overviewTe:
      'నంద్యాల పరిసర ప్రాంతాల్లో కొత్త ఇల్లు లేదా రీసేల్ ఇల్లు కొనుగోలు చేస్తున్నప్పుడు, సేల్ అగ్రిమెంట్ డాక్యుమెంటేషన్, వాల్యుయేషన్ విధానాలు మరియు బ్యాంకు ప్రక్రియలను సులభంగా పూర్తి చేసుకోవడంలో మేము మార్గదర్శకత్వం అందిస్తాము.',
    benefitsEn: [
      'Guidance on both new builder properties and resale homes',
      'Clarity on margin contribution and registration expenses',
      'Documentation checklist tailored to residential purchases',
      'Coordinated enquiry support across multiple lenders',
    ],
    benefitsTe: [
      'కొత్త గృహాలు మరియు రీసేల్ ఇళ్ల కొనుగోలు రెండింటిపై మార్గదర్శకత్వం',
      'మార్జిన్ డబ్బు మరియు రిజిస్ట్రేషన్ ఖర్చులపై స్పష్టమైన అవగాహన',
      'నివాస కొనుగోలుకు అవసరమైన డాక్యుమెంట్ల జాబితా సహాయం',
      'బహుళ రుణ సంస్థలలో విచారణ సమన్వయం',
    ],
    eligibilityEn: [
      'Verifiable income and steady employment or business vintage',
      'Clear, marketable ownership chain of the target property',
      'Compliance with local municipal / panchayat approvals',
      'Final sanction criteria determined solely by the lender',
    ],
    eligibilityTe: [
      'ధృవీకరించదగిన ఆదాయం మరియు స్థిరమైన ఉద్యోగం లేదా వ్యాపార అనుభవం',
      'కొనుగోలు చేయనున్న ఇంటికి స్పష్టమైన యాజమాన్య హక్కులు',
      'స్థానిక మునిసిపల్ / పంచాయతీ అనుమతులకు అనుగుణంగా ఆస్తి',
      'తుది అర్హత నిబంధనలు రుణ సంస్థ నిర్ణయానికి లోబడి ఉంటాయి',
    ],
    documentsEn: [
      'Signed agreement of sale and prior link deeds',
      'Encumbrance Certificate (EC) and latest property tax receipts',
      'Applicant KYC and income verification documents',
      'Bank statements reflecting down-payment readiness',
    ],
    documentsTe: [
      'సంతకం చేసిన సేల్ అగ్రిమెంట్ మరియు పాత లింక్ డాక్యుమెంట్లు',
      'ఎన్‌కంబరెన్స్ సర్టిఫికేట్ (EC) మరియు తాజా ఇంటి పన్ను రసీదులు',
      'దరఖాస్తుదారుని KYC మరియు ఆదాయ ధృవీకరణ పత్రాలు',
      'డౌన్-పేమెంట్ సామర్థ్యాన్ని చూపే బ్యాంకు స్టేట్‌మెంట్లు',
    ],
    faqs: [
      {
        qEn: 'Can I enquire about a loan for a resale house?',
        qTe: 'రీసేల్ ఇంటి కోసం రుణం గురించి విచారించవచ్చా?',
        aEn: 'Yes, many banks and NBFCs evaluate resale house purchases subject to property age, structural condition, and clear link documents.',
        aTe: 'అవును, ఇంటి వయస్సు, నిర్మాణ స్థితి మరియు స్పష్టమైన లింక్ డాక్యుమెంట్ల ఆధారంగా అనేక బ్యాంకులు రీసేల్ ఇళ్లకు రుణాలను పరిశీలిస్తాయి.',
      },
    ],
  },
  {
    slug: 'personal-loans',
    category: 'personal-business',
    featured: true,
    iconName: 'Wallet',
    image: '/images/hero-consultation.webp',
    imageAltEn: 'Representative photo of a financial consultant discussing documents with a couple',
    imageAltTe: 'ఆర్థిక సలహాదారు దంపతులతో పత్రాలను చర్చిస్తున్న నమూనా చిత్రం',
    titleEn: 'Personal Loans',
    titleTe: 'వ్యక్తిగత రుణాలు (పర్సనల్ లోన్స్)',
    shortDescEn: 'Unsecured loan guidance for family functions, medical needs, education, or immediate personal requirements.',
    shortDescTe: 'కుటుంబ అవసరాలు, వైద్య ఖర్చులు, విద్య లేదా వ్యక్తిగత అత్యవసరాలకు అన్‌సెక్యూర్డ్ రుణ మార్గదర్శకత్వం.',
    overviewEn:
      'Personal loans can help address planned or unexpected expenses without pledging collateral. We guide salaried and eligible self-employed applicants on lender expectations, tenure selection, and responsible borrowing.',
    overviewTe:
      'ఎలాంటి తాకట్టు లేకుండానే ప్రణాళికాబద్ధమైన లేదా అత్యవసర ఖర్చుల కోసం వ్యక్తిగత రుణాలు ఉపయోగపడతాయి. ఉద్యోగులు మరియు అర్హులైన స్వయం ఉపాధి దారులకు సరైన కాలపరిమితి, బాధ్యతాయుతమైన రుణ ఎంపికపై మేము సహాయం అందిస్తాము.',
    benefitsEn: [
      'Generally requires no property or asset collateral',
      'Flexible end-use for legitimate personal expenses',
      'Clear understanding of EMI impact before applying',
      'Quick checklist guidance to avoid incomplete applications',
    ],
    benefitsTe: [
      'సాధారణంగా ఎలాంటి ఆస్తి లేదా తాకట్టు అవసరం లేదు',
      'సరైన వ్యక్తిగత మరియు కుటుంబ ఖర్చుల కోసం ఉపయోగించుకోవచ్చు',
      'దరఖాస్తుకు ముందే EMI ప్రభావంపై స్పష్టమైన అవగాహన',
      'అసంపూర్ణ దరఖాస్తులను నివారించేందుకు స్పష్టమైన డాక్యుమెంట్ జాబితా',
    ],
    eligibilityEn: [
      'Regular monthly income or documented business cash flow',
      'Satisfactory repayment track record and credit bureau score',
      'Current employment or business tenure per lender norms',
      'Age and location criteria set by individual banks/NBFCs',
    ],
    eligibilityTe: [
      'క్రమమైన నెలవారీ ఆదాయం లేదా వ్యాపార లావాదేవీల ఆధారాలు',
      'సంతృప్తికరమైన చెల్లింపు చరిత్ర మరియు క్రెడిట్ స్కోర్',
      'రుణ సంస్థ నిబంధనల ప్రకారం ప్రస్తుత ఉద్యోగ/వ్యాపార అనుభవం',
      'సంబంధిత బ్యాంకు/NBFC వయస్సు మరియు ప్రాంతీయ నిబంధనలు',
    ],
    documentsEn: [
      'KYC identity and current residential proof',
      'Latest salary slips and bank account statements',
      'Employee ID / employment confirmation (for salaried applicants)',
      'ITRs and business proof (where applicable for self-employed)',
    ],
    documentsTe: [
      'KYC గుర్తింపు మరియు ప్రస్తుత నివాస ధృవీకరణ పత్రాలు',
      'తాజా జీతం స్లిప్పులు మరియు బ్యాంకు ఖాతా స్టేట్‌మెంట్లు',
      'ఉద్యోగ గుర్తింపు కార్డు / ఉద్యోగ ధృవీకరణ (ఉద్యోగులకు)',
      'ITR మరియు వ్యాపార ఆధారాలు (స్వయం ఉపాధి దారులకు)',
    ],
    faqs: [
      {
        qEn: 'How do lenders evaluate low credit scores?',
        qTe: 'తక్కువ క్రెడిట్ స్కోర్ ఉన్నవారికి బ్యాంకులు ఎలా పరిశీలిస్తాయి?',
        aEn: 'Each lender sets its own credit policy. We can review your enquiry and discuss suitable options or credit-improvement steps transparently without guaranteeing approval.',
        aTe: 'ప్రతి బ్యాంకు తన స్వంత క్రెడిట్ విధానాన్ని కలిగి ఉంటుంది. ఎలాంటి హామీ ఇవ్వకుండానే, మీ పరిస్థితికి తగిన ఎంపికలు లేదా క్రెడిట్ మెరుగుదల మార్గాలను మేము పారదర్శకంగా వివరిస్తాము.',
      },
    ],
  },
  {
    slug: 'business-loans',
    category: 'personal-business',
    featured: true,
    iconName: 'Briefcase',
    image: '/images/business-entrepreneur.webp',
    imageAltEn: 'Representative photograph of an Indian entrepreneur inside a small business establishment',
    imageAltTe: 'చిన్న వ్యాపార సంస్థలో ఉన్న భారతీయ వ్యాపారవేత్త (నమూనా చిత్రం)',
    titleEn: 'Business Loans',
    titleTe: 'వ్యాపార రుణాలు (బిజినెస్ లోన్స్)',
    shortDescEn: 'Financing guidance for working capital, inventory expansion, shop setup, and MSME growth.',
    shortDescTe: 'వర్కింగ్ క్యాపిటల్, స్టాక్ పెంపుదల, షాప్ విస్తరణ మరియు MSME వృద్ధి కోసం రుణ మార్గదర్శకత్వం.',
    overviewEn:
      'Small businesses, traders, retailers, and service enterprises across Nandyal need timely capital to grow steadily. Venkateswara Consultancy assists business owners in presenting financial records clearly and exploring suitable business loan or working capital avenues.',
    overviewTe:
      'నంద్యాలలోని చిన్న వ్యాపారులు, రీటైలర్లు మరియు సేవా సంస్థలు స్థిరంగా ఎదగడానికి సరైన సమయానికి మూలధనం అవసరం. వ్యాపార పత్రాలను సక్రమంగా సిద్ధం చేసి, తగిన వ్యాపార రుణం లేదా వర్కింగ్ క్యాపిటల్ ఎంపికలను పరిశీలించడంలో మేము సహకరిస్తాము.',
    benefitsEn: [
      'Explore term loans, working capital, and MSME-focused facilities',
      'Assistance organising turnover statements and banking records',
      'Helps avoid mismatched loan tenures that strain cash flow',
      'Dedicated guidance for local traders, shop owners, and enterprises',
    ],
    benefitsTe: [
      'టర్మ్ లోన్స్, వర్కింగ్ క్యాపిటల్ మరియు MSME సదుపాయాల పరిశీలన',
      'టర్నోవర్ స్టేట్‌మెంట్లు మరియు బ్యాంకింగ్ రికార్డుల నిర్వహణలో సహాయం',
      'నగదు ప్రవాహంపై భారం పడని విధంగా సరైన కాలపరిమితి ఎంపిక',
      'స్థానిక వ్యాపారులు మరియు చిన్న సంస్థలకు ప్రత్యేక మార్గదర్శకత్వం',
    ],
    eligibilityEn: [
      'Business vintage and continuity as required by the lender',
      'GST / Udyam / shop licence or trade registration records',
      'Regular current account banking turnover and ITR filings',
      'Creditworthiness assessed independently by banks or NBFCs',
    ],
    eligibilityTe: [
      'బ్యాంకు నిబంధనల ప్రకారం వ్యాపార అనుభవం మరియు కొనసాగింపు',
      'GST / ఉద్యమ్ / షాప్ లైసెన్స్ లేదా వ్యాపార నమోదు పత్రాలు',
      'క్రమమైన కరెంట్ ఖాతా టర్నోవర్ మరియు ITR ఫైలింగ్‌లు',
      'బ్యాంకులు లేదా NBFC ల ద్వారా స్వతంత్ర క్రెడిట్ పరిశీలన',
    ],
    documentsEn: [
      'Business registration proof (Udyam, GST, trade licence)',
      'Income Tax Returns with computation and financials (2–3 years if available)',
      '12 months current/operative bank account statements',
      'Applicant KYC and business premises address proof',
    ],
    documentsTe: [
      'వ్యాపార నమోదు పత్రాలు (ఉద్యమ్, GST, ట్రేడ్ లైసెన్స్)',
      'ఆదాయపు పన్ను రిటర్న్స్ (అందుబాటులో ఉన్న గత 2–3 సంవత్సరాలు)',
      '12 నెలల కరెంట్ / వ్యాపార బ్యాంకు ఖాతా స్టేట్‌మెంట్లు',
      'దరఖాస్తుదారుని KYC మరియు వ్యాపార స్థల చిరునామా పత్రాలు',
    ],
    faqs: [
      {
        qEn: 'Do small retail shops qualify to enquire?',
        qTe: 'చిన్న రీటైల్ షాపుల యజమానులు విచారించవచ్చా?',
        aEn: 'Yes, small shop owners and traders can enquire; eligibility depends on business stability, banking history, and specific lender schemes.',
        aTe: 'అవును, చిన్న షాపుల యజమానులు మరియు వ్యాపారులు విచారించవచ్చు; అర్హత వ్యాపార స్థిరత్వం మరియు బ్యాంకు నిబంధనలపై ఆధారపడి ఉంటుంది.',
      },
    ],
  },
  {
    slug: 'loan-takeover',
    category: 'property-refinance',
    featured: false,
    iconName: 'ArrowLeftRight',
    titleEn: 'Loan Takeover',
    titleTe: 'లోన్ టేకోవర్ (రుణ మార్పిడి)',
    shortDescEn: 'Guidance for shifting an existing loan from one institution to another for structured repayment terms.',
    shortDescTe: 'మీ ప్రస్తుత రుణాన్ని మరొక సంస్థకు మార్చుకుని, మెరుగైన చెల్లింపు నిబంధనలు పరిశీలించడానికి సహాయం.',
    overviewEn:
      'If your existing loan terms feel restrictive or you wish to evaluate an alternative lender with different service conditions, our consultancy assists in reviewing foreclosure statements, switching costs, and takeover documentation.',
    overviewTe:
      'మీ ప్రస్తుత రుణ నిబంధనలు అనుకూలంగా లేకపోతే లేదా ఇతర బ్యాంకు ఎంపికలను పరిశీలించాలనుకుంటే, ఫోర్‌క్లోజర్ స్టేట్‌మెంట్, మార్పిడి ఖర్చులు మరియు టేకోవర్ డాక్యుమెంటేషన్‌లో మా కన్సల్టెన్సీ మార్గదర్శకత్వం అందిస్తుంది.',
    benefitsEn: [
      'Side-by-side review of remaining tenure and switching expenses',
      'Clarity on foreclosure letter and list-of-documents (LOD) requests',
      'Option to discuss top-up requirements subject to lender norms',
      'Transparent guidance before committing to any transfer',
    ],
    benefitsTe: [
      'మిగిలిన కాలపరిమితి మరియు మార్పిడి ఖర్చుల సమగ్ర పరిశీలన',
      'ఫోర్‌క్లోజర్ లెటర్ మరియు LOD పత్రాలపై స్పష్టమైన అవగాహన',
      'రుణ సంస్థ నిబంధనలకు లోబడి టాప్-అప్ ఎంపికల చర్చ',
      'మార్పిడి నిర్ణయానికి ముందే పారదర్శక మార్గదర్శకత్వం',
    ],
    eligibilityEn: [
      'Clean repayment track record on the existing loan facility',
      'Sufficient remaining principal and tenure to justify switching costs',
      'Updated income and property/collateral documentation',
      'New lender credit and valuation verification',
    ],
    eligibilityTe: [
      'ప్రస్తుత రుణంపై సక్రమమైన EMI చెల్లింపు చరిత్ర',
      'మార్పిడి ఖర్చులకు తగినట్లు మిగిలిన అసలు మరియు కాలపరిమితి',
      'తాజా ఆదాయ మరియు ఆస్తి పత్రాలు',
      'కొత్త రుణ సంస్థ క్రెడిట్ మరియు వాల్యుయేషన్ పరిశీలన',
    ],
    documentsEn: [
      'Existing loan sanction letter and recent repayment track statement',
      'List of Documents (LOD) & foreclosure letter from current lender',
      'Updated KYC, income proofs, and bank statements',
      'Copies of property or collateral papers pledged',
    ],
    documentsTe: [
      'ప్రస్తుత రుణ శాంక్షన్ లెటర్ మరియు చెల్లింపు చరిత్ర స్టేట్‌మెంట్',
      'ప్రస్తుత బ్యాంకు నుండి LOD మరియు ఫోర్‌క్లోజర్ లెటర్',
      'తాజా KYC, ఆదాయ పత్రాలు మరియు బ్యాంకు స్టేట్‌మెంట్లు',
      'తాకట్టు పెట్టిన ఆస్తి పత్రాల నకళ్లు',
    ],
    faqs: [
      {
        qEn: 'Does switching always reduce my total cost?',
        qTe: 'రుణ మార్పిడి ఎల్లప్పుడూ ఖర్చును తగ్గిస్తుందా?',
        aEn: 'Not necessarily. Processing fees, valuation/legal charges, and remaining tenure must be compared carefully against any interest difference before deciding.',
        aTe: 'ఖచ్చితంగా కాదు. ప్రాసెసింగ్ ఫీజులు, లీగల్/వాల్యుయేషన్ ఖర్చులు మరియు మిగిలిన కాలపరిమితిని వడ్డీ తేడాతో పోల్చి చూసుకోవాలి.',
      },
    ],
  },
  {
    slug: 'balance-transfer',
    category: 'property-refinance',
    featured: false,
    iconName: 'RefreshCcw',
    titleEn: 'Balance Transfer',
    titleTe: 'బ్యాలెన్స్ ట్రాన్స్‌ఫర్',
    shortDescEn: 'Evaluate transferring your outstanding loan balance to another lender offering suitable terms.',
    shortDescTe: 'మీ మిగిలిన రుణ బ్యాలెన్స్‌ను అనుకూల నిబంధనలు ఉన్న మరొక బ్యాంకుకు మార్చేందుకు మార్గదర్శకత్వం.',
    overviewEn:
      'A balance transfer lets borrowers move an existing home, property, or personal loan balance to another lending institution. We help you calculate break-even scenarios accurately and manage the documentation sequence.',
    overviewTe:
      'బ్యాలెన్స్ ట్రాన్స్‌ఫర్ ద్వారా ప్రస్తుత గృహ, ఆస్తి లేదా వ్యక్తిగత రుణ బ్యాలెన్స్‌ను మరొక బ్యాంకుకు మార్చుకోవచ్చు. బ్రేక్-ఈవెన్ లెక్కలను అర్థం చేసుకోవడంలో మరియు డాక్యుమెంటేషన్ ప్రక్రియలో మేము సహాయం చేస్తాము.',
    benefitsEn: [
      'Helpful cost-benefit comparison before initiating a transfer',
      'Guidance for home, property, and eligible personal loan transfers',
      'Option to enquire about additional top-up funding',
      'Support tracking documents between outgoing and incoming lenders',
    ],
    benefitsTe: [
      'మార్పిడికి ముందు లాభ-నష్టాల పోలికలో సహాయం',
      'గృహ, ఆస్తి మరియు అర్హమైన వ్యక్తిగత రుణాల మార్పిడిపై మార్గదర్శకత్వం',
      'అదనపు టాప్-అప్ నిధుల గురించి విచారించే అవకాశం',
      'పాత మరియు కొత్త బ్యాంకుల మధ్య పత్రాల సమన్వయ సహకారం',
    ],
    eligibilityEn: [
      'Satisfactory repayment track without recent defaults',
      'Minimum elapsed repayment period as required by the new lender',
      'Stable income supporting revised EMI commitments',
      'Subject to independent approval by the destination bank/NBFC',
    ],
    eligibilityTe: [
      'ఇటీవల డిఫాల్ట్లు లేకుండా మంచి చెల్లింపు చరిత్ర',
      'కొత్త బ్యాంకు నిబంధనల ప్రకారం కనీస చెల్లింపు కాలం పూర్తి కావాలి',
      'కొత్త EMI చెల్లించేందుకు స్థిరమైన ఆదాయం',
      'కొత్త బ్యాంకు/NBFC స్వతంత్ర ఆమోదానికి లోబడి',
    ],
    documentsEn: [
      'Latest loan account statement showing principal outstanding',
      'Foreclosure quote and document custody list',
      'Applicant KYC and recent income documentation',
      'Property/security documents held with the existing lender',
    ],
    documentsTe: [
      'మిగిలిన అసలును చూపే తాజా రుణ ఖాతా స్టేట్‌మెంట్',
      'ఫోర్‌క్లోజర్ కోట్ మరియు డాక్యుమెంట్ల జాబితా',
      'దరఖాస్తుదారుని KYC మరియు తాజా ఆదాయ పత్రాలు',
      'ప్రస్తుత బ్యాంకు వద్ద ఉన్న ఆస్తి పత్రాలు',
    ],
    faqs: [
      {
        qEn: 'Can I compare EMI differences using your website?',
        qTe: 'మీ వెబ్‌సైట్‌లో EMI తేడాను పోల్చి చూడవచ్చా?',
        aEn: 'Yes, use our interactive EMI Calculator to run illustrative comparisons, keeping in mind that transfer fees and lender terms vary.',
        aTe: 'అవును, మా EMI కాలిక్యులేటర్ ద్వారా అంచనా పోలికలు చూడవచ్చు. మార్పిడి ఫీజులు మరియు బ్యాంకు నిబంధనలు మారుతుంటాయి.',
      },
    ],
  },
  {
    slug: 'vehicle-loans',
    category: 'vehicle',
    featured: true,
    iconName: 'Car',
    image: '/images/vehicle-loan-car.webp',
    imageAltEn: 'Representative photo of a happy South Indian family with a child holding car keys inside a white car',
    imageAltTe: 'తెల్లటి కారులో కారు కీ పట్టుకున్న చిన్నారితో సంతోషంగా ఉన్న దక్షిణ భారతీయ కుటుంబం (నమూనా చిత్రం)',
    titleEn: 'Vehicle Loans',
    titleTe: 'వాహన రుణాలు (వెహికల్ లోన్స్)',
    shortDescEn: 'Financing assistance for new cars, two-wheelers, and eligible pre-owned or commercial vehicles.',
    shortDescTe: 'కొత్త కార్లు, ద్విచక్ర వాహనాలు మరియు అర్హమైన ప్రీ-ఓన్డ్ లేదా వాణిజ్య వాహనాలకు రుణ సహాయం.',
    overviewEn:
      'Purchasing a family car or business vehicle should be straightforward. We help you compare financing considerations including down payment, tenure, and insurance requirements across banks and NBFCs.',
    overviewTe:
      'కుటుంబ కారు లేదా వ్యాపార వాహనం కొనుగోలు ప్రక్రియ సులభంగా ఉండాలి. బ్యాంకులు మరియు NBFC లలో డౌన్ పేమెంట్, కాలపరిమితి మరియు బీమా నిబంధనలను అర్థం చేసుకోవడంలో మేము సహాయం చేస్తాము.',
    benefitsEn: [
      'Support for new car, two-wheeler, and select commercial vehicle loans',
      'Clear guidance on on-road quote vs. financeable amount',
      'Fast documentation preparation with dealer proforma invoice',
      'Flexible tenure discussions to match monthly budgets',
    ],
    benefitsTe: [
      'కొత్త కారు, ద్విచక్ర మరియు ఎంపిక చేసిన వాణిజ్య వాహన రుణాలకు సహాయం',
      'ఆన్-రోడ్ ధర మరియు రుణ మొత్తంపై స్పష్టమైన అవగాహన',
      'డీలర్ ప్రోఫార్మా ఇన్వాయిస్‌తో వేగవంతమైన డాక్యుమెంటేషన్ తయారీ',
      'నెలవారీ బడ్జెట్‌కు తగిన కాలపరిమితిపై చర్చ',
    ],
    eligibilityEn: [
      'Salaried, self-employed, or agricultural income proof as accepted by lender',
      'Credit history and existing debt obligations review',
      'Vehicle model/age eligibility (for used or commercial vehicles)',
      'Final sanction determined by the respective lender',
    ],
    eligibilityTe: [
      'బ్యాంకు అంగీకరించే ఉద్యోగ, వ్యాపార లేదా వ్యవసాయ ఆదాయ ఆధారాలు',
      'క్రెడిట్ చరిత్ర మరియు ఉన్న బాధ్యతల పరిశీలన',
      'వాహన మోడల్ / వయస్సు అర్హత (పాత లేదా వాణిజ్య వాహనాలకు)',
      'తుది ఆమోదం సంబంధిత రుణ సంస్థపై ఆధారపడి ఉంటుంది',
    ],
    documentsEn: [
      'KYC identity and address proof',
      'Dealer quotation / proforma invoice',
      'Income proof and latest 3–6 months bank statements',
      'RC & insurance copies (for pre-owned vehicle enquiries)',
    ],
    documentsTe: [
      'KYC గుర్తింపు మరియు చిరునామా పత్రాలు',
      'డీలర్ కొటేషన్ / ప్రోఫార్మా ఇన్వాయిస్',
      'ఆదాయ ఆధారాలు మరియు గత 3–6 నెలల బ్యాంకు స్టేట్‌మెంట్లు',
      'RC & బీమా నకళ్లు (పాత వాహనాల రుణ విచారణకు)',
    ],
    faqs: [
      {
        qEn: 'Do you assist with used car loans as well?',
        qTe: 'సెకండ్ హ్యాండ్ కారు రుణాలకు కూడా సహాయం చేస్తారా?',
        aEn: 'Yes, you can enquire about pre-owned vehicle financing; eligibility depends on vehicle age, valuation, and lender policy.',
        aTe: 'అవును, ప్రీ-ఓన్డ్ వాహన రుణాల గురించి విచారించవచ్చు; అర్హత వాహన వయస్సు, విలువ మరియు బ్యాంకు విధానంపై ఆధారపడి ఉంటుంది.',
      },
    ],
  },
  {
    slug: 'vehicle-refinance',
    category: 'vehicle',
    featured: false,
    iconName: 'Repeat',
    titleEn: 'Vehicle Refinance',
    titleTe: 'వాహన రీఫైనాన్స్',
    shortDescEn: 'Unlock funds against an existing paid-off or ongoing eligible vehicle subject to lender valuation.',
    shortDescTe: 'మీ వద్ద ఉన్న వాహనంపై బ్యాంకు వాల్యుయేషన్ ఆధారంగా రీఫైనాన్స్ లేదా టాప్-అప్ ఎంపికల పరిశీలన.',
    overviewEn:
      'If you own a vehicle and require short-to-medium term funds, vehicle refinance may be an option to evaluate. We assist with documentation review, RC verification readiness, and lender enquiry coordination.',
    overviewTe:
      'మీ స్వంత వాహనం ఉండి, స్వల్ప లేదా మధ్యకాలిక నిధులు అవసరమైతే వాహన రీఫైనాన్స్ ఒక ఎంపిక కావచ్చు. డాక్యుమెంటేషన్ పరిశీలన, RC సిద్ధత మరియు బ్యాంకు విచారణ సమన్వయంలో మేము సహాయం చేస్తాము.',
    benefitsEn: [
      'Assistance for cars and eligible commercial vehicles',
      'Clarity on vehicle valuation and loan-to-value considerations',
      'Guidance for both loan-free and ongoing hypothecated vehicles',
      'Straightforward document checklist before inspection',
    ],
    benefitsTe: [
      'కార్లు మరియు అర్హమైన వాణిజ్య వాహనాలకు సహాయం',
      'వాహన వాల్యుయేషన్ మరియు రుణ పరిమితులపై స్పష్టమైన అవగాహన',
      'రుణం లేని మరియు కొనసాగుతున్న వాహనాల రెండింటికీ మార్గదర్శకత్వం',
      'పరిశీలనకు ముందే సులభమైన డాక్యుమెంట్ జాబితా',
    ],
    eligibilityEn: [
      'Clear RC ownership in the applicant’s name',
      'Valid insurance and fitness (where applicable)',
      'Vehicle age within lender-defined limits',
      'Applicant repayment capacity and credit check',
    ],
    eligibilityTe: [
      'దరఖాస్తుదారుని పేరుపై స్పష్టమైన RC యాజమాన్యం',
      'చెల్లుబాటు అయ్యే బీమా మరియు ఫిట్‌నెస్ సర్టిఫికేట్',
      'బ్యాంకు నిర్ణయించిన పరిమితిలో వాహన వయస్సు',
      'దరఖాస్తుదారుని చెల్లింపు సామర్థ్యం మరియు క్రెడిట్ పరిశీలన',
    ],
    documentsEn: [
      'Original RC copy and valid motor insurance policy',
      'KYC identity and address proof',
      'Bank statements and basic income details',
      'Existing loan statement (if currently financed)',
    ],
    documentsTe: [
      'RC నకలు మరియు చెల్లుబాటు అయ్యే వాహన బీమా పాలసీ',
      'KYC గుర్తింపు మరియు చిరునామా పత్రాలు',
      'బ్యాంకు స్టేట్‌మెంట్లు మరియు ప్రాథమిక ఆదాయ వివరాలు',
      'ప్రస్తుతం రుణం ఉంటే దాని స్టేట్‌మెంట్',
    ],
    faqs: [
      {
        qEn: 'Does the vehicle need physical inspection?',
        qTe: 'వాహనాన్ని భౌతికంగా పరిశీలిస్తారా?',
        aEn: 'Yes, lenders normally arrange a physical inspection and valuation before finalising any refinance offer.',
        aTe: 'అవును, రీఫైనాన్స్ ఆఫర్ ఖరారు చేసే ముందు రుణ సంస్థలు సాధారణంగా భౌతిక పరిశీలన మరియు వాల్యుయేషన్ నిర్వహిస్తాయి.',
      },
    ],
  },
  {
    slug: 'agriculture-loans',
    category: 'agriculture-institutional',
    featured: true,
    iconName: 'Sprout',
    image: '/images/agriculture-farmer.webp',
    imageAltEn: 'Representative photo of Indian women farmers standing in a green agricultural field',
    imageAltTe: 'పచ్చని వ్యవసాయ పొలంలో నిలబడిన భారతీయ మహిళా రైతులు (నమూనా చిత్రం)',
    titleEn: 'Agriculture Loans',
    titleTe: 'వ్యవసాయ రుణాలు (అగ్రికల్చర్ లోన్స్)',
    shortDescEn: 'Support for farmers exploring crop, land-backed, allied agriculture, and rural livelihood financing.',
    shortDescTe: 'పంట, భూమి ఆధారిత, అనుబంధ వ్యవసాయ మరియు గ్రామీణ జీవనోపాధి రుణాల కోసం రైతులకు సహాయం.',
    overviewEn:
      'Serving the agricultural community around Nandyal, Venkateswara Consultancy helps farmers understand bank documentation for crop cultivation, farm equipment, land development, and allied activities such as dairy or poultry.',
    overviewTe:
      'నంద్యాల ప్రాంతంలోని రైతులకు పంట సాగు, వ్యవసాయ యంత్రాలు, భూమి అభివృద్ధి మరియు పాడి/కోళ్ల ఫారం వంటి అనుబంధ కార్యకలాపాలకు సంబంధించిన బ్యాంకు రుణ డాక్యుమెంటేషన్‌ను అర్థం చేసుకోవడంలో మేము సహాయం చేస్తాము.',
    benefitsEn: [
      'Guidance tailored to Telugu- and English-speaking farmers',
      'Checklist support for Pattadar passbook and land records',
      'Information on crop, farm-asset, and allied sector enquiries',
      'Respectful, transparent local assistance in Nandyal',
    ],
    benefitsTe: [
      'తెలుగు మరియు ఇంగ్లీష్ మాట్లాడే రైతులకు అనుకూలమైన మార్గదర్శకత్వం',
      'పట్టాదార్ పాస్‌బుక్ మరియు భూమి రికార్డుల జాబితా సహాయం',
      'పంట, వ్యవసాయ పరికరాలు మరియు అనుబంధ రంగాల రుణాల సమాచారం',
      'నంద్యాలలో గౌరవప్రదమైన, పారదర్శక స్థానిక సేవ',
    ],
    eligibilityEn: [
      'Agricultural land ownership or valid tenancy/activity proof',
      'Updated land records (Adangal/Pahani, 1B, Pattadar passbook)',
      'Existing agricultural banking relationship or clean repayment history',
      'Subject to bank-specific agricultural credit policies',
    ],
    eligibilityTe: [
      'వ్యవసాయ భూమి యాజమాన్యం లేదా సరైన కౌలు/వ్యవసాయ ఆధారాలు',
      'తాజా భూమి రికార్డులు (అడంగల్/పహణీ, 1B, పట్టాదార్ పాస్‌బుక్)',
      'ప్రస్తుత బ్యాంకు ఖాతా మరియు మంచి చెల్లింపు చరిత్ర',
      'బ్యాంకు ప్రత్యేక వ్యవసాయ రుణ విధానాలకు లోబడి',
    ],
    documentsEn: [
      'Pattadar passbook / title deed copies',
      'Latest Adangal / Pahani and 1B land extracts',
      'KYC identity and village/residence proof',
      'Existing loan account details (if applicable)',
    ],
    documentsTe: [
      'పట్టాదార్ పాస్‌బుక్ / టైటిల్ డీడ్ నకళ్లు',
      'తాజా అడంగల్ / పహణీ మరియు 1B భూమి రికార్డులు',
      'KYC గుర్తింపు మరియు గ్రామ/నివాస ధృవీకరణ',
      'ఇప్పటికే ఉన్న రుణ ఖాతా వివరాలు (వర్తిస్తే)',
    ],
    faqs: [
      {
        qEn: 'Are government subsidies guaranteed?',
        qTe: 'ప్రభుత్వ రాయితీలు ఖచ్చితంగా వస్తాయా?',
        aEn: 'No consultancy can guarantee subsidies. Any government interest subvention or scheme benefit is strictly determined by official bank and government guidelines.',
        aTe: 'ఏ కన్సల్టెన్సీ కూడా రాయితీలకు హామీ ఇవ్వదు. ప్రభుత్వ వడ్డీ రాయితీలు లేదా పథకాల ప్రయోజనాలు పూర్తిగా అధికారిక బ్యాంకు మరియు ప్రభుత్వ నిబంధనలపై ఆధారపడి ఉంటాయి.',
      },
    ],
  },
  {
    slug: 'school-funding-loans',
    category: 'agriculture-institutional',
    featured: true,
    iconName: 'GraduationCap',
    image: '/images/school-campus.webp',
    imageAltEn: 'Representative photograph of a modern Indian private school campus building',
    imageAltTe: 'ఆధునిక భారతీయ ప్రైవేట్ పాఠశాల భవన సముదాయం (నమూనా చిత్రం)',
    titleEn: 'School Funding Loans',
    titleTe: 'పాఠశాల నిధుల రుణాలు (స్కూల్ ఫండింగ్)',
    shortDescEn: 'Institutional financing guidance for private schools, infrastructure expansion, classrooms, and educational trusts.',
    shortDescTe: 'ప్రైవేట్ పాఠశాలలు, మౌలిక సదుపాయాలు, తరగతి గదుల విస్తరణ మరియు విద్యా ట్రస్టుల కోసం రుణ మార్గదర్శకత్వం.',
    overviewEn:
      'Educational institutions require structured capital for campus upgrades, digital classrooms, school buses, and new wing construction. We assist school managements and trusts in organising institutional financials and preparing lender-ready dossiers.',
    overviewTe:
      'క్యాంపస్ అభివృద్ధి, డిజిటల్ తరగతి గదులు, స్కూల్ బస్సులు మరియు కొత్త భవనాల నిర్మాణానికి విద్యా సంస్థలకు ప్రణాళికాబద్ధమైన మూలధనం అవసరం. పాఠశాల యాజమాన్యాలు మరియు ట్రస్టులకు ఆర్థిక పత్రాలను సిద్ధం చేయడంలో మేము సహకరిస్తాము.',
    benefitsEn: [
      'Tailored guidance for educational trusts, societies, and private schools',
      'Support for infrastructure, equipment, and working capital enquiries',
      'Clarity on collateral and institutional approval papers required',
      'Coordination assistance during bank technical and financial review',
    ],
    benefitsTe: [
      'విద్యా ట్రస్టులు, సొసైటీలు మరియు ప్రైవేట్ పాఠశాలలకు ప్రత్యేక మార్గదర్శకత్వం',
      'భవన నిర్మాణం, పరికరాలు మరియు వర్కింగ్ క్యాపిటల్ విచారణలకు సహాయం',
      'అవసరమైన తాకట్టు మరియు విద్యా సంస్థ అనుమతులపై స్పష్టత',
      'బ్యాంకు పరిశీలన సమయంలో సమన్వయ సహకారం',
    ],
    eligibilityEn: [
      'Recognised school affiliation / trust or society registration',
      'Documented student strength, fee receipts, and operational vintage',
      'Audited financials and institutional bank statements',
      'Subject to lender institutional credit policies',
    ],
    eligibilityTe: [
      'గుర్తింపు పొందిన పాఠశాల అఫిలియేషన్ / ట్రస్ట్ లేదా సొసైటీ నమోదు',
      'విద్యార్థుల సంఖ్య, ఫీజు వసూళ్ల వివరాలు మరియు నిర్వహణ అనుభవం',
      'ఆడిట్ చేయబడిన ఆర్థిక నివేదికలు మరియు బ్యాంకు స్టేట్‌మెంట్లు',
      'బ్యాంకు విద్యా సంస్థ రుణ విధానాలకు లోబడి',
    ],
    documentsEn: [
      'Trust / Society registration deed and resolution copy',
      'State education recognition and affiliation certificates',
      'Last 3 years audited financial statements & bank statements',
      'Campus property title documents and expansion estimate',
    ],
    documentsTe: [
      'ట్రస్ట్ / సొసైటీ నమోదు పత్రం మరియు రిజల్యూషన్ నకలు',
      'ప్రభుత్వ విద్యా గుర్తింపు మరియు అఫిలియేషన్ సర్టిఫికేట్లు',
      'గత 3 సంవత్సరాల ఆడిట్ నివేదికలు & బ్యాంకు స్టేట్‌మెంట్లు',
      'క్యాంపస్ ఆస్తి పత్రాలు మరియు విస్తరణ అంచనా వ్యయం',
    ],
    faqs: [
      {
        qEn: 'Can new schools enquire or only established ones?',
        qTe: 'కొత్త పాఠశాలలు కూడా విచారించవచ్చా?',
        aEn: 'Most institutional lenders prefer an established track record, though select proposals may be reviewed with strong promoter financials and collateral.',
        aTe: 'చాలా బ్యాంకులు కనీస నిర్వహణ అనుభవాన్ని కోరతాయి, అయితే బలమైన ఆర్థిక నేపథ్యం మరియు ఆస్తి హామీతో కొన్ని కొత్త ప్రతిపాదనలను పరిశీలించవచ్చు.',
      },
    ],
  },
  {
    slug: 'open-plot-loans',
    category: 'residential',
    featured: true,
    iconName: 'Map',
    image: '/images/open-plots.webp',
    imageAltEn: 'Representative photo of residential open plots in an Indian development area',
    imageAltTe: 'అభివృద్ధి చెందుతున్న ప్రాంతంలో నివాస ఓపెన్ ప్లాట్ల నమూనా చిత్రం',
    titleEn: 'Open Plot Loans',
    titleTe: 'ఓపెన్ ప్లాట్ రుణాలు',
    shortDescEn: 'Guidance for purchasing approved residential open plots and planning future home construction.',
    shortDescTe: 'అనుమతి పొందిన నివాస ఓపెన్ ప్లాట్ల కొనుగోలు మరియు భవిష్యత్ ఇంటి నిర్మాణ ప్రణాళికకు సహాయం.',
    overviewEn:
      'Buying a residential plot is often the first step toward building a custom family home. We guide clients on the documentation, layout approvals, and lender rules that typically govern open plot financing in Andhra Pradesh.',
    overviewTe:
      'కుటుంబం కోసం స్వంత ఇల్లు నిర్మించుకోవడానికి ఓపెన్ ప్లాట్ కొనుగోలు మొదటి అడుగు. ఆంధ్రప్రదేశ్‌లో ఓపెన్ ప్లాట్ రుణాలకు అవసరమైన డాక్యుమెంటేషన్, లేఅవుట్ అనుమతులు మరియు బ్యాంకు నిబంధనలపై మేము మార్గదర్శకత్వం అందిస్తాము.',
    benefitsEn: [
      'Understand difference between plot-only and composite plot+construction loans',
      'Checklist guidance for layout approvals and link documents',
      'Clear explanation of down payment expectations on land purchases',
      'Transparent enquiry assistance across eligible lenders',
    ],
    benefitsTe: [
      'కేవలం ప్లాట్ రుణం మరియు ప్లాట్+నిర్మాణ రుణం మధ్య తేడాపై అవగాహన',
      'లేఅవుట్ అనుమతులు మరియు లింక్ డాక్యుమెంట్ల జాబితా సహాయం',
      'భూమి కొనుగోలుపై డౌన్ పేమెంట్ అంచనాలపై స్పష్టత',
      'అర్హమైన రుణ సంస్థలలో పారదర్శక విచారణ సహకారం',
    ],
    eligibilityEn: [
      'Plot located within approved municipal / development layout limits',
      'Clear marketable title and non-agricultural conversion where required',
      'Applicant income and repayment eligibility per lender norms',
      'Subject to bank legal & technical clearance',
    ],
    eligibilityTe: [
      'అనుమతి పొందిన మునిసిపల్ / డెవలప్‌మెంట్ లేఅవుట్ పరిధిలోని ప్లాట్',
      'స్పష్టమైన టైటిల్ మరియు అవసరమైన చోట భూమి మార్పిడి అనుమతి',
      'బ్యాంకు నిబంధనల ప్రకారం ఆదాయం మరియు చెల్లింపు అర్హత',
      'బ్యాంకు లీగల్ మరియు టెక్నికల్ ఆమోదానికి లోబడి',
    ],
    documentsEn: [
      'Layout approval copy, plot sketch, and agreement of sale',
      'Parent link deeds and Encumbrance Certificate (EC)',
      'Applicant KYC and income verification documents',
      'Recent bank account statements',
    ],
    documentsTe: [
      'లేఅవుట్ అనుమతి నకలు, ప్లాట్ స్కెచ్ మరియు సేల్ అగ్రిమెంట్',
      'పాత లింక్ డాక్యుమెంట్లు మరియు ఎన్‌కంబరెన్స్ సర్టిఫికేట్ (EC)',
      'దరఖాస్తుదారుని KYC మరియు ఆదాయ పత్రాలు',
      'తాజా బ్యాంకు ఖాతా స్టేట్‌మెంట్లు',
    ],
    faqs: [
      {
        qEn: 'Can any unapproved plot receive a bank loan?',
        qTe: 'అనుమతి లేని ప్లాట్లకు బ్యాంకు రుణం లభిస్తుందా?',
        aEn: 'Major banks generally require proper layout approvals and clear title. Some NBFCs may evaluate specific categories subject to strict legal review.',
        aTe: 'ప్రధాన బ్యాంకులు సాధారణంగా సరైన లేఅవుట్ అనుమతులు మరియు స్పష్టమైన టైటిల్ కోరతాయి. కొన్ని NBFC లు కఠినమైన లీగల్ పరిశీలనతో ప్రత్యేక కేసులను పరిశీలించవచ్చు.',
      },
    ],
  },
  {
    slug: 'house-tax-based-loan-assistance',
    category: 'property-refinance',
    featured: false,
    iconName: 'FileSpreadsheet',
    titleEn: 'House Tax-Based Loan Assistance',
    titleTe: 'హౌస్ ట్యాక్స్ ఆధారిత రుణ సహాయం',
    shortDescEn: 'Documentation guidance for homeowners seeking enquiries where house tax records support property verification.',
    shortDescTe: 'ఇంటి పన్ను రికార్డుల ఆధారంగా ఆస్తి ధృవీకరణ కోరుకునే గృహ యజమానులకు డాక్యుమెంటేషన్ మార్గదర్శకత్వం.',
    overviewEn:
      'In semi-urban and rural pockets around Nandyal, certain property holders hold long-standing house tax assessments alongside legacy documentation. We help you honestly assess which lenders consider such documentation and what supporting proofs are required.',
    overviewTe:
      'నంద్యాల చుట్టుపక్కల పట్టణ మరియు గ్రామీణ ప్రాంతాలలో కొంతమంది గృహ యజమానుల వద్ద పాత పత్రాలతో పాటు ఇంటి పన్ను రికార్డులు ఉంటాయి. అలాంటి పత్రాలను ఏ సంస్థలు పరిశీలిస్తాయి, ఇంకా ఏ ఆధారాలు అవసరమో మేము స్పష్టంగా వివరిస్తాము.',
    benefitsEn: [
      'Realistic pre-check before submitting applications',
      'Help organising house tax receipts, utility bills, and occupancy proofs',
      'Prevents wasted application fees at non-eligible institutions',
      'Transparent advice rooted in local banking familiarity',
    ],
    benefitsTe: [
      'దరఖాస్తు చేసే ముందే వాస్తవిక ప్రాథమిక పరిశీలన',
      'ఇంటి పన్ను రసీదులు, విద్యుత్ బిల్లులు మరియు నివాస ఆధారాల నిర్వహణ',
      'అర్హత లేని సంస్థలలో అనవసర ఫీజులను నివారించడం',
      'స్థానిక బ్యాంకింగ్ అవగాహనతో పారదర్శక సలహా',
    ],
    eligibilityEn: [
      'Consistent house tax assessment and payment history',
      'Supporting possession / utility records and family income proof',
      'Only select lenders/NBFCs evaluate non-standard property docs',
      'Strict legal verification applies; approval is never guaranteed',
    ],
    eligibilityTe: [
      'క్రమమైన ఇంటి పన్ను మదింపు మరియు చెల్లింపు చరిత్ర',
      'నివాస / విద్యుత్ బిల్లు ఆధారాలు మరియు కుటుంబ ఆదాయ పత్రాలు',
      'కొన్ని ప్రత్యేక రుణ సంస్థలు మాత్రమే ఇటువంటి పత్రాలను పరిశీలిస్తాయి',
      'కఠినమైన లీగల్ పరిశీలన వర్తిస్తుంది; ఆమోదానికి హామీ ఉండదు',
    ],
    documentsEn: [
      'Latest municipal / gram panchayat house tax receipts',
      'Electricity bill and long-term address proof',
      'Available possession, partition, or legacy property records',
      'Applicant KYC and verifiable income proof',
    ],
    documentsTe: [
      'తాజా మునిసిపల్ / గ్రామ పంచాయతీ ఇంటి పన్ను రసీదులు',
      'విద్యుత్ బిల్లు మరియు దీర్ఘకాలిక చిరునామా ఆధారాలు',
      'అందుబాటులో ఉన్న స్వాధీన, భాగ పంపకాల లేదా పాత ఆస్తి పత్రాలు',
      'దరఖాస్తుదారుని KYC మరియు ఆదాయ ఆధారాలు',
    ],
    faqs: [
      {
        qEn: 'Do all banks accept house tax receipts alone?',
        qTe: 'కేవలం ఇంటి పన్ను రసీదులను అన్ని బ్యాంకులు అంగీకరిస్తాయా?',
        aEn: 'No. Most public sector banks require full registered title deeds. We explain upfront which lenders may consider alternative documentation and what additional proof is needed.',
        aTe: 'కాదు. చాలా ప్రభుత్వ బ్యాంకులకు రిజిస్టర్డ్ టైటిల్ డీడ్‌లు అవసరం. ఏ సంస్థలు ప్రత్యామ్నాయ పత్రాలను పరిశీలిస్తాయో మరియు అదనంగా ఏమి అవసరమో మేము ముందే స్పష్టంగా చెబుతాము.',
      },
    ],
  },
  {
    slug: 'jagananna-patta-loan-assistance',
    category: 'property-refinance',
    featured: false,
    iconName: 'Landmark',
    titleEn: 'Jagananna Patta Loan Assistance',
    titleTe: 'జగనన్న పట్టా రుణ సహాయం',
    shortDescEn: 'Clear, realistic guidance on documentation and lender rules for Jagananna Patta-related housing enquiries.',
    shortDescTe: 'జగనన్న పట్టా గృహ అవసరాలకు సంబంధించిన డాక్యుమెంటేషన్ మరియు బ్యాంకు నిబంధనలపై స్పష్టమైన మార్గదర్శకత్వం.',
    overviewEn:
      'Patta-based properties are governed by specific government and lender restrictions. We help families review their patta terms, verify eligibility for eligible housing or supplementary financing options, and avoid misinformation.',
    overviewTe:
      'పట్టా భూములు మరియు ఇళ్లు ప్రత్యేక ప్రభుత్వ మరియు బ్యాంకు నిబంధనలకు లోబడి ఉంటాయి. మీ పట్టా నిబంధనలను పరిశీలించి, ఏవైనా అర్హమైన గృహ లేదా అనుబంధ రుణ ఎంపికలు ఉన్నాయో లేదో తప్పుడు సమాచారం లేకుండా మేము తెలియజేస్తాము.',
    benefitsEn: [
      'Honest explanation of transferability and mortgage conditions on pattas',
      'Guidance on alternative personal or income-backed financing if patta is ineligible',
      'Helps families avoid fraudulent promises from unauthorised agents',
      'Local Telugu support in Nandyal',
    ],
    benefitsTe: [
      'పట్టాల బదిలీ మరియు తాకట్టు నిబంధనలపై నిజాయితీ గల వివరణ',
      'పట్టాకు అర్హత లేకపోతే ఇతర ఆదాయ ఆధారిత ఎంపికలపై సలహా',
      'అనధికార ఏజెంట్ల తప్పుడు హామీల నుండి కుటుంబాలను రక్షించడం',
      'నంద్యాలలో స్థానిక తెలుగు భాషలో సహాయం',
    ],
    eligibilityEn: [
      'Strict compliance with government patta allotment conditions',
      'Dependent on specific bank/NBFC or official housing scheme guidelines',
      'Documented household income and repayment capacity',
      'Consultancy provides guidance only; no guaranteed loan approval',
    ],
    eligibilityTe: [
      'ప్రభుత్వ పట్టా కేటాయింపు నిబంధనలకు కఠినమైన అనుగుణ్యత',
      'సంబంధిత బ్యాంకు/NBFC లేదా అధికారిక గృహ పథకాల మార్గదర్శకాలకు లోబడి',
      'కుటుంబ ఆదాయం మరియు రుణ చెల్లింపు సామర్థ్యం',
      'కన్సల్టెన్సీ మార్గదర్శకత్వం మాత్రమే ఇస్తుంది; రుణ ఆమోదానికి హామీ ఉండదు',
    ],
    documentsEn: [
      'Copy of patta allotment document (for review only — never shared publicly)',
      'House tax / construction sanction details if already built',
      'Applicant KYC and household income proof',
      'Recent bank account passbook / statement',
    ],
    documentsTe: [
      'పట్టా కేటాయింపు పత్రం నకలు (సమీక్ష కోసం మాత్రమే)',
      'ఇప్పటికే ఇల్లు నిర్మితమైతే ఇంటి పన్ను / అనుమతి వివరాలు',
      'దరఖాస్తుదారుని KYC మరియు కుటుంబ ఆదాయ ఆధారాలు',
      'తాజా బ్యాంకు పాస్‌బుక్ / స్టేట్‌మెంట్',
    ],
    faqs: [
      {
        qEn: 'Can every patta property be mortgaged directly?',
        qTe: 'ప్రతి పట్టా ఆస్తిని నేరుగా తాకట్టు పెట్టవచ్చా?',
        aEn: 'No. Many assigned/patta lands carry restrictions on alienation or mortgage. Eligibility depends strictly on current government rules and lender legal opinion.',
        aTe: 'కాదు. అనేక పట్టా/అసైన్డ్ భూములకు బదిలీ లేదా తాకట్టుపై నియంత్రణలు ఉంటాయి. అర్హత పూర్తిగా ప్రభుత్వ నిబంధనలు మరియు బ్యాంకు లీగల్ అభిప్రాయంపై ఆధారపడి ఉంటుంది.',
      },
    ],
  },
  {
    slug: 'traditional-house-property-loan-assistance',
    category: 'property-refinance',
    featured: false,
    iconName: 'House',
    titleEn: 'Traditional House Property Loan Assistance',
    titleTe: 'సాంప్రదాయ గృహ ఆస్తి రుణ సహాయం',
    shortDescEn: 'Documentation assistance for ancestral, gramakantam, or older independent house property financing enquiries.',
    shortDescTe: 'పూర్వీకుల, గ్రామకంఠం లేదా పాత స్వతంత్ర ఇళ్లపై రుణ విచారణ కోసం డాక్యుమెంటేషన్ సహాయం.',
    overviewEn:
      'Many families in Nandyal and surrounding villages reside in ancestral or traditional houses. Our consultancy helps organise family settlement notes, tax assessments, and structural details to understand which lending institutions can evaluate your property.',
    overviewTe:
      'నంద్యాల మరియు చుట్టుపక్కల గ్రామాలలో అనేక కుటుంబాలు పూర్వీకుల లేదా సాంప్రదాయ ఇళ్లలో నివసిస్తున్నాయి. ఏ ఆర్థిక సంస్థలు అలాంటి ఆస్తులను పరిశీలించగలవో అర్థం చేసుకోవడానికి పత్రాల నిర్వహణలో మేము సహకరిస్తాము.',
    benefitsEn: [
      'Careful review of ancestral and older residential documentation',
      'Guidance on legal heir, family settlement, and tax record readiness',
      'Realistic advice on lender valuation and age-of-building factors',
      'Personalised local support for rural and semi-urban families',
    ],
    benefitsTe: [
      'పూర్వీకుల మరియు పాత నివాస పత్రాల జాగ్రత్తగా సమీక్ష',
      'వారసత్వ, కుటుంబ పంపకాలు మరియు పన్ను రికార్డుల సిద్ధతపై మార్గదర్శకత్వం',
      'భవన వయస్సు మరియు వాల్యుయేషన్ అంశాలపై వాస్తవిక సలహా',
      'గ్రామీణ మరియు పట్టణ కుటుంబాలకు వ్యక్తిగత స్థానిక సహాయం',
    ],
    eligibilityEn: [
      'Clear possession and consensus among co-owners/legal heirs',
      'Acceptable structural condition as inspected by lender valuer',
      'Steady applicant income and repayment track record',
      'Subject to bank/NBFC legal clearance',
    ],
    eligibilityTe: [
      'స్పష్టమైన స్వాధీనం మరియు సహ-యజమానులు/వారసుల సమ్మతి',
      'బ్యాంకు వాల్యుయర్ పరిశీలనలో సంతృప్తికరమైన భవన స్థితి',
      'స్థిరమైన ఆదాయం మరియు చెల్లింపు చరిత్ర',
      'బ్యాంకు/NBFC లీగల్ ఆమోదానికి లోబడి',
    ],
    documentsEn: [
      'Available title, partition, gift, or village possession records',
      'House tax receipts and electricity connection details',
      'Applicant and co-owner KYC and income proofs',
      'Recent bank account statements',
    ],
    documentsTe: [
      'అందుబాటులో ఉన్న టైటిల్, పంపకాలు, గిఫ్ట్ లేదా గ్రామ స్వాధీన రికార్డులు',
      'ఇంటి పన్ను రసీదులు మరియు విద్యుత్ కనెక్షన్ వివరాలు',
      'దరఖాస్తుదారుని మరియు సహ-యజమానుల KYC, ఆదాయ పత్రాలు',
      'తాజా బ్యాంకు ఖాతా స్టేట్‌మెంట్లు',
    ],
    faqs: [
      {
        qEn: 'Will all legal heirs need to sign?',
        qTe: 'వారసులందరూ సంతకం చేయాల్సి ఉంటుందా?',
        aEn: 'In ancestral property cases, lenders typically verify co-owner rights and may require legal heirs to join as co-applicants or signatories depending on legal opinion.',
        aTe: 'పూర్వీకుల ఆస్తి కేసులలో బ్యాంకులు సహ-యజమానుల హక్కులను పరిశీలిస్తాయి మరియు లీగల్ అభిప్రాయం మేరకు వారసుల సంతకాలు కోరవచ్చు.',
      },
    ],
  },
  {
    slug: 'doctor-loans',
    category: 'agriculture-institutional',
    featured: true,
    iconName: 'Stethoscope',
    image: '/images/doctor-clinic.webp',
    imageAltEn: 'Representative photo of an Indian doctor inside a professional clinic',
    imageAltTe: 'వృత్తిపరమైన క్లినిక్‌లో ఉన్న భారతీయ వైద్యుడు (నమూనా చిత్రం)',
    titleEn: 'Doctor Loans',
    titleTe: 'డాక్టర్ లోన్స్ (వైద్యుల రుణాలు)',
    shortDescEn: 'Specialised financing guidance for MBBS/BDS/specialist doctors setting up or upgrading clinics and equipment.',
    shortDescTe: 'క్లినిక్ ఏర్పాటు, విస్తరణ లేదా వైద్య పరికరాల కొనుగోలు కోసం MBBS/BDS/స్పెషలిస్ట్ డాక్టర్లకు రుణ మార్గదర్శకత్వం.',
    overviewEn:
      'Healthcare professionals often require tailored funding to launch a private clinic, upgrade diagnostic equipment, or expand a nursing home. Venkateswara Consultancy assists qualified doctors in Nandyal in evaluating specialised professional loan programs.',
    overviewTe:
      'ప్రైవేట్ క్లినిక్ ప్రారంభించడానికి, డయాగ్నస్టిక్ పరికరాలను అప్‌గ్రేడ్ చేయడానికి లేదా నర్సింగ్ హోమ్ విస్తరించడానికి వైద్యులకు ప్రత్యేక నిధులు అవసరం. నంద్యాలలోని అర్హులైన డాక్టర్లకు ప్రత్యేక ప్రొఫెషనల్ రుణ ఎంపికలను పరిశీలించడంలో మేము సహకరిస్తాము.',
    benefitsEn: [
      'Explore unsecured and equipment-backed options for qualified doctors',
      'Support for clinic interiors, diagnostic machinery, and working capital',
      'Time-efficient checklist coordination respecting busy clinic schedules',
      'Guidance across leading banks and specialist NBFCs',
    ],
    benefitsTe: [
      'అర్హులైన డాక్టర్లకు అన్‌సెక్యూర్డ్ మరియు పరికరాల ఆధారిత ఎంపికల పరిశీలన',
      'క్లినిక్ ఇంటీరియర్స్, డయాగ్నస్టిక్ యంత్రాలు మరియు వర్కింగ్ క్యాపిటల్ సహాయం',
      'డాక్టర్ల బిజీ సమయానికి అనుగుణంగా సులభమైన డాక్యుమెంట్ సమన్వయం',
      'ప్రముఖ బ్యాంకులు మరియు ప్రత్యేక NBFC లలో మార్గదర్శకత్వం',
    ],
    eligibilityEn: [
      'Recognised medical degree and active medical council registration',
      'Practice vintage or hospital employment proof per lender norms',
      'Satisfactory credit history and financial statements',
      'Terms determined independently by the lending institution',
    ],
    eligibilityTe: [
      'గుర్తింపు పొందిన వైద్య డిగ్రీ మరియు చెల్లుబాటు అయ్యే మెడికల్ కౌన్సిల్ నమోదు',
      'బ్యాంకు నిబంధనల ప్రకారం ప్రాక్టీస్ అనుభవం లేదా ఆసుపత్రి ఉద్యోగ ఆధారాలు',
      'సంతృప్తికరమైన క్రెడిట్ చరిత్ర మరియు ఆర్థిక నివేదికలు',
      'రుణ నిబంధనలు స్వతంత్రంగా బ్యాంకు నిర్ణయిస్తుంది',
    ],
    documentsEn: [
      'Medical degree certificate & Medical Council Registration copy',
      'Clinic registration / lease or ownership documents',
      'ITRs, financials, and recent bank statements',
      'Equipment quotations (if seeking machinery financing)',
    ],
    documentsTe: [
      'వైద్య డిగ్రీ సర్టిఫికేట్ & మెడికల్ కౌన్సిల్ రిజిస్ట్రేషన్ నకలు',
      'క్లినిక్ రిజిస్ట్రేషన్ / లీజు లేదా యాజమాన్య పత్రాలు',
      'ITR, ఆర్థిక నివేదికలు మరియు తాజా బ్యాంకు స్టేట్‌మెంట్లు',
      'పరికరాల కొటేషన్లు (మెషినరీ రుణం కోరుకునే వారికి)',
    ],
    faqs: [
      {
        qEn: 'Which qualifications typically qualify for doctor loan enquiries?',
        qTe: 'ఏ అర్హతలు గల వైద్యులు డాక్టర్ లోన్ కోసం విచారించవచ్చు?',
        aEn: 'MBBS, BDS, MD/MS, and select super-speciality or AYUSH practitioners may enquire; accepted qualifications vary by lender policy.',
        aTe: 'MBBS, BDS, MD/MS మరియు ఎంపిక చేసిన స్పెషలిస్ట్ లేదా AYUSH వైద్యులు విచారించవచ్చు; ఆమోదించబడే అర్హతలు బ్యాంకు నిబంధనల ప్రకారం మారుతాయి.',
      },
    ],
  },
  {
    slug: 'property-purchase-loans',
    category: 'residential',
    featured: false,
    iconName: 'KeyRound',
    titleEn: 'Property Purchase Loans',
    titleTe: 'ఆస్తి కొనుగోలు రుణాలు',
    shortDescEn: 'Financing guidance for acquiring residential apartments, duplexes, or eligible commercial properties.',
    shortDescTe: 'అపార్ట్‌మెంట్లు, డూప్లెక్స్ ఇళ్లు లేదా అర్హమైన వాణిజ్య ఆస్తుల కొనుగోలు కోసం రుణ మార్గదర్శకత్వం.',
    overviewEn:
      'Whether investing in a family apartment, duplex home, or a small commercial shop premise in Nandyal, we assist with legal-doc checklists, valuation planning, and structured lender enquiries.',
    overviewTe:
      'నంద్యాలలో కుటుంబ అపార్ట్‌మెంట్, డూప్లెక్స్ ఇల్లు లేదా చిన్న వాణిజ్య దుకాణం కొనుగోలు చేస్తున్నా, లీగల్ డాక్యుమెంట్ జాబితాలు, వాల్యుయేషన్ ప్రణాళిక మరియు బ్యాంకు విచారణలలో మేము సహాయం చేస్తాము.',
    benefitsEn: [
      'Guidance for both residential and select commercial property purchases',
      'Clarity on stamp duty, registration, and margin expectations',
      'Pre-submission document review to reduce lender back-and-forth',
      'Connected assistance with our real estate enquiry desk',
    ],
    benefitsTe: [
      'నివాస మరియు ఎంపిక చేసిన వాణిజ్య ఆస్తుల కొనుగోలు రెండింటికీ మార్గదర్శకత్వం',
      'స్టాంప్ డ్యూటీ, రిజిస్ట్రేషన్ మరియు మార్జిన్ అంచనాలపై స్పష్టత',
      'దరఖాస్తుకు ముందే డాక్యుమెంట్ సమీక్ష సహాయం',
      'మా రియల్ ఎస్టేట్ విభాగంతో అనుసంధాన సహకారం',
    ],
    eligibilityEn: [
      'Clear property ownership chain and approved building permissions',
      'Applicant income and repayment capability per lender norms',
      'Credit history reviewed by lending institution',
      'Commercial property loans carry distinct LTV/tenure policies',
    ],
    eligibilityTe: [
      'స్పష్టమైన ఆస్తి యాజమాన్య పత్రాలు మరియు భవన అనుమతులు',
      'బ్యాంకు నిబంధనల ప్రకారం ఆదాయం మరియు చెల్లింపు సామర్థ్యం',
      'రుణ సంస్థ ద్వారా క్రెడిట్ చరిత్ర పరిశీలన',
      'వాణిజ్య ఆస్తి రుణాలకు ప్రత్యేక నిబంధనలు ఉంటాయి',
    ],
    documentsEn: [
      'Sale agreement, approved plan, and prior link deeds',
      'Latest Encumbrance Certificate (EC) and property tax receipts',
      'KYC identity proof and income documents',
      'Bank statements reflecting margin contribution',
    ],
    documentsTe: [
      'సేల్ అగ్రిమెంట్, అనుమతి ప్లాన్ మరియు పాత లింక్ డాక్యుమెంట్లు',
      'తాజా EC మరియు ఆస్తి పన్ను రసీదులు',
      'KYC గుర్తింపు మరియు ఆదాయ పత్రాలు',
      'మార్జిన్ మొత్తాన్ని చూపే బ్యాంకు స్టేట్‌మెంట్లు',
    ],
    faqs: [
      {
        qEn: 'Can you also help me explore local property guidance?',
        qTe: 'స్థానిక ఆస్తి మార్గదర్శకత్వంలో కూడా మీరు సహాయం చేస్తారా?',
        aEn: 'Yes, visit our Real Estate Services page to enquire about residential guidance, open plots, and property purchase assistance.',
        aTe: 'అవును, నివాస మార్గదర్శకత్వం, ఓపెన్ ప్లాట్లు మరియు ఆస్తి కొనుగోలు సహాయం కోసం మా రియల్ ఎస్టేట్ సేవల పేజీని సందర్శించండి.',
      },
    ],
  },
];

export const FEATURED_LOAN_SLUGS = [
  'home-loans',
  'personal-loans',
  'business-loans',
  'vehicle-loans',
  'agriculture-loans',
  'doctor-loans',
  'school-funding-loans',
  'open-plot-loans',
];
