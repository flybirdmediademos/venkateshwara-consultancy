export type Language = 'en' | 'te';

export const TRANSLATIONS = {
  en: {
    // Top bar & Navigation
    nav: {
      home: 'Home',
      about: 'About Us',
      loans: 'Loans',
      emi: 'EMI',
      emiCalculator: 'EMI Calculator',
      jobs: 'Jobs',
      refer: 'Refer & Earn',
      realEstate: 'Real Estate',
      contact: 'Contact',
      applyNow: 'Apply Now',
      allLoanServices: 'View All 16 Loan Services',
      quickCategories: 'Explore Loan Categories',
      menu: 'Menu',
      close: 'Close',
      switchLang: 'తెలుగు',
      switchLangAria: 'Switch language to Telugu',
    },
    // Hero
    hero: {
      label: 'YOUR FINANCIAL GUIDANCE PARTNER',
      title: 'Your Dreams. Our Guidance. Your Financial Future.',
      description:
        'From owning your dream home to expanding your business, Venkateswara Consultancy helps you explore suitable financing options with personalised guidance and professional banking experience.',
      teluguLine: 'మీ ఆర్థిక అవసరాలకు సరైన మార్గదర్శకత్వం.',
      primaryCta: 'Apply for a Loan',
      secondaryCta: 'Talk to Our Expert',
      chip1: '5 Years of Banking Experience',
      chip2: 'Multiple Loan Options',
      chip3: 'Personalised Assistance',
      heroImgAlt:
        'Representative commercial photograph of Indian financial professionals in navy blazers reviewing loan and financial chart documents in a bright modern office',
      photoNote: 'Representative imagery for illustration',
    },
    // Trust bar
    trust: [
      {
        title: '5 Years of Banking Experience',
        desc: 'Led by B. Ramudu, MBA with managerial banking sector background.',
      },
      {
        title: 'Multiple Banks & NBFC Options',
        desc: 'Guidance to explore suitable financing across leading institutions.',
      },
      {
        title: 'Personalised Financial Guidance',
        desc: 'One-to-one assistance matched to your family or business needs.',
      },
      {
        title: 'Documentation Assistance',
        desc: 'Structured document checklists to simplify your loan application.',
      },
    ],
    // Sections
    loansSection: {
      eyebrow: 'LOAN CONSULTANCY SERVICES',
      title: 'Financial Solutions for Every Stage of Life',
      subtitle:
        'Explore personalised loan guidance and documentation support for individuals, families, entrepreneurs, farmers, doctors, and educational institutions across Nandyal and Andhra Pradesh.',
      learnMore: 'Learn More',
      applyNow: 'Apply Now',
      viewAll: 'Explore All 16 Services',
      otherTitle: 'Specialised & Additional Loan Assistance',
      otherSubtitle: 'Practical guidance for property refinance, balance transfers, and local Andhra Pradesh documentation categories.',
    },
    // Quick Enquiry
    quickEnquiry: {
      eyebrow: 'QUICK LOAN ENQUIRY',
      title: 'Request Personalised Loan Guidance',
      subtitle:
        'Share a few basic details to start a WhatsApp consultation with our Nandyal office. Please do not share Aadhaar, PAN, or bank account numbers here.',
      fullName: 'Full Name',
      fullNamePlaceholder: 'Enter your full name',
      mobile: 'Mobile Number',
      mobilePlaceholder: '10-digit Indian mobile number',
      loanType: 'Loan Type',
      selectLoanType: 'Select a loan category',
      amount: 'Required Loan Amount (₹)',
      amountPlaceholder: 'e.g. 5,00,000',
      employmentType: 'Employment Type',
      employmentOptions: [
        'Salaried Employee',
        'Business Owner / Self-Employed',
        'Doctor / Professional',
        'Farmer / Agriculture',
        'School / Trust Management',
        'Other',
      ],
      location: 'Location / Town',
      locationPlaceholder: 'e.g. Nandyal, Kurnool, Allagadda',
      consent:
        'I agree to be contacted by Venkateswara Consultancy regarding my enquiry via phone or WhatsApp, and I understand no sensitive KYC documents are submitted through this form.',
      submit: 'Send Enquiry via WhatsApp',
      note: 'Clicking submit opens WhatsApp with your pre-formatted enquiry message. No data is stored on an external server.',
      securityNote: 'Privacy first: Do not enter Aadhaar, PAN, or bank account details.',
      errName: 'Please enter your full name.',
      errMobile: 'Please enter a valid 10-digit Indian mobile number (starting with 6–9).',
      errLoanType: 'Please select a loan type.',
      errAmount: 'Please enter an estimated loan amount.',
      errLocation: 'Please enter your town or location.',
      errConsent: 'Please confirm your consent to proceed.',
      readyBanner:
        'WhatsApp chat has been opened in a new tab with your enquiry details. If WhatsApp did not open automatically, use the button below.',
      openAgain: 'Open WhatsApp Again',
    },
    // About
    about: {
      eyebrow: 'ABOUT VENKATESWARA CONSULTANCY',
      title: 'Banking Experience. Personalised Financial Guidance.',
      p1: 'Venkateswara Consultancy is a Nandyal-based financial and career consultancy led by B. Ramudu, MBA, with five years of managerial experience in the banking sector.',
      p2: 'We assist individuals, families, entrepreneurs, farmers and professionals in understanding suitable financing options, documentation requirements and the loan application process.',
      p3: 'Our approach focuses on transparent communication, personalised assistance and professional service.',
      highlights: [
        'Managing Director: B. Ramudu, MBA',
        'Banking Experience: 5 Years',
        'Personalised Customer Assistance',
        'Financial Documentation Guidance',
      ],
      mdCardLabel: 'MANAGING DIRECTOR',
      mdRole: 'Managing Director · Loans & Jobs Services',
      mdExp: '5 Years Managerial Experience in Banking Sector',
      mdLocation: 'Tekke, Nandyal, Andhra Pradesh',
      mdDisclaimer: 'No stock portrait is used to represent the Managing Director.',
      missionTitle: 'Our Guiding Principles',
      principles: [
        {
          title: 'Transparent Guidance',
          desc: 'We explain realistic eligibility considerations, lender requirements, and charges clearly—never promising guaranteed approvals.',
        },
        {
          title: 'Bilingual Local Support',
          desc: 'Comfortable consultations in both Telugu and English for families, business owners, and farmers across Nandyal.',
        },
        {
          title: 'Responsible Documentation',
          desc: 'We help prepare complete checklists while ensuring sensitive documents are shared directly with authorised lending channels.',
        },
      ],
    },
    // How It Works
    howItWorks: {
      eyebrow: 'SIMPLE 4-STEP PROCESS',
      title: 'How Our Consultancy Works',
      subtitle: 'A clear, structured process from your initial enquiry to final lender evaluation.',
      steps: [
        {
          num: '01',
          title: 'Share Your Requirements',
          desc: 'Tell us your loan purpose, estimated amount, and basic profile via WhatsApp, call, or office visit.',
        },
        {
          num: '02',
          title: 'Explore Suitable Loan Options',
          desc: 'We explain relevant loan categories and typical lender expectations suited to your profile.',
        },
        {
          num: '03',
          title: 'Documentation & Application Assistance',
          desc: 'Get structured document checklists and guidance preparing your application accurately.',
        },
        {
          num: '04',
          title: 'Lender Review & Decision',
          desc: 'The respective bank or NBFC independently verifies, evaluates, and issues the final decision.',
        },
      ],
    },
    // EMI Calculator
    emi: {
      eyebrow: 'FINANCIAL PLANNING TOOL',
      title: 'Interactive EMI Calculator',
      subtitle:
        'Estimate your illustrative monthly EMI, principal vs. interest split, and year-wise repayment schedule using the standard reducing-balance formula.',
      loanAmount: 'Loan Amount',
      interestRate: 'Annual Interest Rate (%)',
      tenure: 'Loan Tenure (Years)',
      monthlyEmi: 'Estimated Monthly EMI',
      principalAmount: 'Principal Amount',
      totalInterest: 'Total Interest Payable',
      totalRepayment: 'Total Repayment Amount',
      chartTitle: 'Principal & Interest Breakdown',
      scheduleTitle: 'Year-Wise Repayment Schedule',
      colYear: 'Year',
      colPrincipal: 'Principal Paid',
      colInterest: 'Interest Paid',
      colTotal: 'Total Paid',
      colBalance: 'Closing Balance',
      enquireBtn: 'Enquire About This Loan',
      disclaimer:
        'Illustrative calculation only: Actual interest rates, EMI amounts, processing fees, tenure limits, and sanction terms are determined solely by the respective bank or NBFC.',
      showAllYears: 'Show Full Schedule',
      showFewerYears: 'Show Summary',
    },
    // Banking Institutions
    banks: {
      eyebrow: 'MULTI-INSTITUTION GUIDANCE',
      title: 'Explore Financing Options Across Banks & NBFCs',
      subtitle:
        'We help customers understand documentation and enquiry procedures for leading public sector banks, private banks, and NBFCs.',
      disclaimer:
        'Institution names are displayed solely to indicate lending categories applicants may explore. Venkateswara Consultancy does not claim official partnership, endorsement, or agency authorisation unless separately verified.',
    },
    // Refer & Earn
    refer: {
      eyebrow: 'REFERRAL PROGRAMME',
      title: 'Refer a Loan. Explore Additional Income Opportunities.',
      badge: '1% Referral Programme',
      subtitle:
        'Refer individuals who require financial assistance and enquire about earning through our loan referral programme.',
      cta: 'Become a Referral Partner',
      processTitle: 'How the Referral Process Works',
      steps: [
        { num: '01', title: 'Register Your Interest', desc: 'Share your basic details through the referral partner enquiry form.' },
        { num: '02', title: 'Refer a Potential Customer', desc: 'Introduce friends, relatives, or clients who genuinely need loan guidance.' },
        { num: '03', title: 'Application Processing', desc: 'Referred enquiries go through standard consultancy and lender evaluation.' },
        { num: '04', title: 'Eligible Referral Payout', desc: 'Eligible referrals follow confirmed programme terms and conditions.' },
      ],
      termsNote:
        'Note: Referral eligibility, calculation basis, payout timelines, and applicable conditions are subject to confirmed programme terms discussed directly with Venkateswara Consultancy.',
      formTitle: 'Referral Partner Enquiry',
      occupation: 'Occupation',
      occupationPlaceholder: 'e.g. Real estate agent, CA, teacher, business owner',
      referralDetails: 'Referral Details (Optional)',
      referralPlaceholder: 'Briefly mention the type of enquiries you expect to refer',
      submitReferral: 'Register Interest via WhatsApp',
    },
    // Jobs & Careers
    jobs: {
      eyebrow: 'JOBS & CAREER SERVICES',
      title: 'Connecting Talent with Career Opportunities',
      subtitle:
        'Practical career guidance and job placement enquiry assistance in Nandyal and nearby towns for freshers and experienced candidates.',
      services: [
        {
          title: 'Job Placement Assistance',
          desc: 'Structured enquiry registration to help connect your profile with relevant local employment needs when available.',
        },
        {
          title: 'Career Guidance',
          desc: 'Honest guidance on interview readiness, resume clarity, and choosing realistic roles matching your qualification.',
        },
        {
          title: 'Telecaller Opportunities',
          desc: 'Guidance for customer communication and indoor calling roles suitable for confident Telugu and English speakers.',
        },
        {
          title: 'Receptionist Opportunities',
          desc: 'Enquiry support for front-desk coordination, visitor handling, and office administration roles.',
        },
        {
          title: 'Field Agent Opportunities',
          desc: 'Assistance for outdoor customer coordination, document pickup, and local field executive roles.',
        },
      ],
      honestNote:
        'Important: We do not display unverified vacancies, fixed salaries, or guaranteed job placements. Availability depends on active employer requirements at the time of enquiry.',
      formTitle: 'Job & Career Enquiry Form',
      qualification: 'Highest Qualification',
      qualificationPlaceholder: 'e.g. Inter, Degree, MBA, B.Tech',
      experience: 'Experience',
      experienceOptions: ['Fresher (0 years)', 'Less than 1 year', '1 – 3 years', '3 – 5 years', '5+ years'],
      preferredRole: 'Preferred Job Role',
      roleOptions: ['Telecaller', 'Receptionist / Front Desk', 'Field Agent / Executive', 'Office Assistant', 'Any Suitable Role'],
      submitJob: 'Submit Job Enquiry via WhatsApp',
    },
    // Real Estate
    realEstate: {
      eyebrow: 'REAL ESTATE SERVICES',
      title: 'Thoughtful Guidance for Residential & Plot Enquiries',
      subtitle:
        'Explore residential property guidance, open plot enquiries, and coordinated financing support in and around Nandyal.',
      services: [
        {
          title: 'Residential Property Guidance',
          desc: 'Objective guidance when evaluating independent houses, resale homes, or residential apartments in Nandyal.',
        },
        {
          title: 'Open Plot Enquiries',
          desc: 'Assistance understanding layout approvals, documentation checklists, and local development considerations.',
        },
        {
          title: 'Property Purchase Assistance',
          desc: 'Support coordinating basic verification questions, sale agreement readiness, and purchase steps.',
        },
        {
          title: 'Property Financing Assistance',
          desc: 'Seamless connection to our home loan, house purchase, and open plot loan consultancy desk.',
        },
      ],
      honestNote:
        'Property availability note: This website does not publish unverified listings, fixed prices, or ownership claims. Enquiries are handled personally based on your requirement.',
      formTitle: 'Real Estate & Property Enquiry',
      propertyType: 'Property Interest',
      propertyTypes: ['Residential House Purchase', 'Open Plot Enquiry', 'Apartment / Duplex', 'Commercial Space', 'Property Financing Only'],
      budget: 'Indicative Budget Range',
      budgetPlaceholder: 'e.g. ₹15 Lakh – ₹30 Lakh',
      details: 'Preferred Area / Requirements',
      detailsPlaceholder: 'Mention preferred locality, plot size, or financing need',
      submitProperty: 'Send Property Enquiry via WhatsApp',
    },
    // FAQ
    faqSection: {
      eyebrow: 'FREQUENTLY ASKED QUESTIONS',
      title: 'Clear Answers Before You Enquire',
      subtitle: 'Common questions about our loan consultancy, documentation, referral programme, and job assistance services.',
      items: [
        {
          q: 'What types of loans do you assist with?',
          a: 'We provide guidance and documentation assistance across 16 categories including Home Loans, House Purchase Loans, Personal Loans, Business Loans, Loan Takeover, Balance Transfer, Vehicle Loans, Vehicle Refinance, Agriculture Loans, School Funding Loans, Open Plot Loans, House Tax-Based, Jagananna Patta, Traditional House Property, Doctor Loans, and Property Purchase Loans.',
        },
        {
          q: 'What documents are required?',
          a: 'Indicative requirements typically include KYC identity/address proof, income proof (salary slips or ITRs), recent bank statements, and relevant property, vehicle, business, or land records depending on the loan type. Please share sensitive KYC documents only directly with authorised lending channels.',
        },
        {
          q: 'Can I enquire with a low CIBIL score?',
          a: 'Yes, you are welcome to enquire. Approval, interest rates, and eligibility strictly depend on individual bank and NBFC policies. We will discuss realistic options or credit-improvement steps transparently without guaranteeing loan sanction.',
        },
        {
          q: 'Can I transfer my existing loan?',
          a: 'Yes, we assist with Loan Takeover and Balance Transfer enquiries. We help you evaluate remaining tenure, foreclosure terms, and switching expenses before deciding whether a transfer suits your situation.',
        },
        {
          q: 'How does the referral programme work?',
          a: 'Under our 1% Referral Programme, individuals interested in referring prospective loan clients can register via the referral enquiry form. Referral eligibility, calculation basis, and payout conditions are subject to confirmed programme terms.',
        },
        {
          q: 'Do you provide job placement assistance?',
          a: 'Yes, we offer career guidance and job enquiry registration for roles such as telecaller, receptionist, and field agent opportunities. Placement is subject to active employer openings and interview performance; we do not guarantee jobs or fixed salaries.',
        },
        {
          q: 'Where is your office located?',
          a: 'Our office is located at Room No. 26, 3rd Floor, Subramanyeswara Complex, Opposite Taluka Police Station, Tekke, Nandyal, Andhra Pradesh.',
        },
        {
          q: 'How can I contact a financial consultant?',
          a: 'You can call us on +91 9959545192 or +91 8125242451, message us directly on WhatsApp, email basireniramu@gmail.com, or visit our Tekke office in Nandyal.',
        },
      ],
    },
    // Contact
    contact: {
      eyebrow: 'CONTACT OUR NANDYAL OFFICE',
      title: 'Speak with Venkateswara Consultancy',
      subtitle: 'Reach out by phone, WhatsApp, email, or visit our office in Tekke, Nandyal for personalised financial and career guidance.',
      primaryPhone: 'Primary Mobile',
      secondaryPhone: 'Secondary Mobile',
      emailLabel: 'Email Address',
      addressLabel: 'Office Address',
      clickToCall: 'Click to Call',
      whatsappChat: 'WhatsApp Chat',
      emailUs: 'Email Us',
      getDirections: 'Get Directions',
      formTitle: 'General Enquiry Form',
      subject: 'Enquiry Regarding',
      subjects: ['Loan Consultancy', 'Balance Transfer / Takeover', 'Job Placement Assistance', 'Refer & Earn Programme', 'Real Estate Services', 'General Question'],
      message: 'Your Message',
      messagePlaceholder: 'Briefly describe how we can assist you',
      sendBtn: 'Send via WhatsApp',
    },
    // Footer
    footer: {
      aboutText:
        'Nandyal-based loan consultancy, documentation guidance, job placement assistance, real estate enquiry support, and referral services led by B. Ramudu, MBA (5 years banking experience).',
      quickLinks: 'Quick Links',
      loanLinks: 'Key Loan Services',
      careerContact: 'Services & Contact',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      disclaimerLabel: 'Disclaimer:',
      disclaimerText:
        'Venkateswara Consultancy provides loan consultancy and application assistance. Loan approvals, interest rates, eligibility and disbursement are subject to the respective lender\'s terms and policies.',
      copyright: 'All rights reserved.',
    },
    // Common
    common: {
      backToLoans: 'Back to All Loan Services',
      overview: 'Overview',
      potentialBenefits: 'Potential Benefits',
      eligibility: 'General Eligibility Considerations',
      documents: 'Indicative Document Requirements',
      documentsNote: 'Note: Do not submit Aadhaar, PAN, or bank account copies through public website forms.',
      applicationProcess: 'Application Process',
      serviceFaqs: 'Frequently Asked Questions',
      enquireService: 'Enquire About This Service',
      calculateEmi: 'Calculate Illustrative EMI',
      required: 'Required',
      optional: 'Optional',
    },
  },
  te: {
    nav: {
      home: 'హోమ్',
      about: 'మా గురించి',
      loans: 'రుణాలు',
      emi: 'EMI',
      emiCalculator: 'EMI కాలిక్యులేటర్',
      jobs: 'ఉద్యోగాలు',
      refer: 'రెఫర్ & ఎర్న్',
      realEstate: 'రియల్ ఎస్టేట్',
      contact: 'సంప్రదించండి',
      applyNow: 'ఇప్పుడే దరఖాస్తు చేయండి',
      allLoanServices: 'అన్ని 16 రుణ సేవలను చూడండి',
      quickCategories: 'రుణ విభాగాలను చూడండి',
      menu: 'మెనూ',
      close: 'మూసివేయి',
      switchLang: 'English',
      switchLangAria: 'Switch language to English',
    },
    hero: {
      label: 'మీ ఆర్థిక మార్గదర్శక భాగస్వామి',
      title: 'మీ కలలు. మా మార్గదర్శకత్వం. మీ ఆర్థిక భవిష్యత్తు.',
      description:
        'మీ కలల ఇంటిని సొంతం చేసుకోవడం నుండి మీ వ్యాపారాన్ని విస్తరించడం వరకు, వ్యక్తిగత మార్గదర్శకత్వం మరియు బ్యాంకింగ్ అనుభవంతో తగిన రుణ ఎంపికలను అన్వేషించడంలో వెంకటేశ్వర కన్సల్టెన్సీ మీకు సహాయం చేస్తుంది.',
      teluguLine: 'మీ ఆర్థిక అవసరాలకు సరైన మార్గదర్శకత్వం.',
      primaryCta: 'రుణం కోసం దరఖాస్తు చేయండి',
      secondaryCta: 'మా నిపుణుడితో మాట్లాడండి',
      chip1: '5 ఏళ్ల బ్యాంకింగ్ అనుభవం',
      chip2: 'బహుళ రుణ ఎంపికలు',
      chip3: 'వ్యక్తిగత సహాయం',
      heroImgAlt: 'వెలుగుతో కూడిన ఆధునిక కార్యాలయంలో నేవీ బ్లేజర్లు ధరించిన భారతీయ ఆర్థిక నిపుణులు పత్రాలు పరిశీలిస్తున్న నమూనా చిత్రం',
      photoNote: 'అవగాహన కోసం నమూనా చిత్రాలు',
    },
    trust: [
      {
        title: '5 ఏళ్ల బ్యాంకింగ్ అనుభవం',
        desc: 'బ్యాంకింగ్ రంగంలో మేనేజీరియల్ అనుభవం గల బి. రాముడు, MBA నాయకత్వంలో.',
      },
      {
        title: 'బహుళ బ్యాంకులు & NBFC ఎంపికలు',
        desc: 'ప్రముఖ ఆర్థిక సంస్థలలో తగిన రుణ ఎంపికలను పరిశీలించడానికి మార్గదర్శకత్వం.',
      },
      {
        title: 'వ్యక్తిగత ఆర్థిక మార్గదర్శకత్వం',
        desc: 'మీ కుటుంబం లేదా వ్యాపార అవసరాలకు అనుగుణంగా ప్రత్యక్ష సలహాలు.',
      },
      {
        title: 'డాక్యుమెంటేషన్ సహాయం',
        desc: 'దరఖాస్తు ప్రక్రియను సులభతరం చేసేందుకు స్పష్టమైన పత్రాల జాబితా సహకారం.',
      },
    ],
    loansSection: {
      eyebrow: 'రుణ కన్సల్టెన్సీ సేవలు',
      title: 'జీవితంలోని ప్రతి దశకూ ఆర్థిక పరిష్కారాలు',
      subtitle:
        'నంద్యాల మరియు ఆంధ్రప్రదేశ్‌లోని కుటుంబాలు, ఉద్యోగులు, వ్యాపారవేత్తలు, రైతులు, డాక్టర్లు మరియు విద్యా సంస్థలకు తగిన రుణ మార్గదర్శకత్వం మరియు డాక్యుమెంటేషన్ సహాయం.',
      learnMore: 'వివరాలు చూడండి',
      applyNow: 'దరఖాస్తు చేయండి',
      viewAll: 'అన్ని 16 సేవలను చూడండి',
      otherTitle: 'ప్రత్యేక & అదనపు రుణ సహాయం',
      otherSubtitle: 'రీఫైనాన్స్, బ్యాలెన్స్ ట్రాన్స్‌ఫర్ మరియు ఆంధ్రప్రదేశ్ స్థానిక ఆస్తి పత్రాల విభాగాలకు వాస్తవిక మార్గదర్శకత్వం.',
    },
    quickEnquiry: {
      eyebrow: 'త్వరిత రుణ విచారణ',
      title: 'వ్యక్తిగత రుణ మార్గదర్శకత్వం పొందండి',
      subtitle:
        'మా నంద్యాల కార్యాలయంతో WhatsApp లో మాట్లాడేందుకు కొన్ని ప్రాథమిక వివరాలను నమోదు చేయండి. దయచేసి ఆధార్, PAN లేదా బ్యాంకు ఖాతా నంబర్లను ఇక్కడ నమోదు చేయవద్దు.',
      fullName: 'పూర్తి పేరు',
      fullNamePlaceholder: 'మీ పూర్తి పేరు నమోదు చేయండి',
      mobile: 'మొబైల్ నంబర్',
      mobilePlaceholder: '10 అంకెల భారతీయ మొబైల్ నంబర్',
      loanType: 'రుణ రకం',
      selectLoanType: 'రుణ విభాగాన్ని ఎంచుకోండి',
      amount: 'అవసరమైన రుణ మొత్తం (₹)',
      amountPlaceholder: 'ఉదా. 5,00,000',
      employmentType: 'ఉద్యోగ / వృత్తి రకం',
      employmentOptions: [
        'వేతన ఉద్యోగి (Salaried)',
        'వ్యాపార యజమాని / స్వయం ఉపాధి',
        'డాక్టర్ / ప్రొఫెషనల్',
        'రైతు / వ్యవసాయం',
        'పాఠశాల / ట్రస్ట్ యాజమాన్యం',
        'ఇతరం',
      ],
      location: 'ప్రాంతం / పట్టణం',
      locationPlaceholder: 'ఉదా. నంద్యాల, కర్నూలు, ఆళ్లగడ్డ',
      consent:
        'నా విచారణకు సంబంధించి వెంకటేశ్వర కన్సల్టెన్సీ నన్ను ఫోన్ లేదా WhatsApp ద్వారా సంప్రదించడానికి నేను అంగీకరిస్తున్నాను. ఈ ఫారమ్ ద్వారా ఎటువంటి సున్నితమైన KYC పత్రాలు పంపబడవని నాకు తెలుసు.',
      submit: 'WhatsApp ద్వారా విచారణ పంపండి',
      note: 'సబ్మిట్ క్లిక్ చేస్తే మీ వివరాలతో WhatsApp తెరుచుకుంటుంది. ఈ డేటా ఏ బాహ్య సర్వర్‌లోనూ నిల్వ చేయబడదు.',
      securityNote: 'గోప్యత ముఖ్యం: ఆధార్, PAN లేదా బ్యాంకు ఖాతా వివరాలు ఇవ్వవద్దు.',
      errName: 'దయచేసి మీ పూర్తి పేరును నమోదు చేయండి.',
      errMobile: 'దయచేసి సరైన 10 అంకెల మొబైల్ నంబర్‌ను (6–9 తో మొదలయ్యేది) నమోదు చేయండి.',
      errLoanType: 'దయచేసి రుణ రకాన్ని ఎంచుకోండి.',
      errAmount: 'దయచేసి అంచనా రుణ మొత్తాన్ని నమోదు చేయండి.',
      errLocation: 'దయచేసి మీ పట్టణం లేదా ప్రాంతాన్ని నమోదు చేయండి.',
      errConsent: 'ముందుకు వెళ్లడానికి దయచేసి సమ్మతి బాక్స్‌ను టిక్ చేయండి.',
      readyBanner:
        'మీ వివరాలతో WhatsApp కొత్త ట్యాబ్‌లో తెరుచుకుంది. ఒకవేళ ఆటోమేటిక్‌గా తెరుచుకోకపోతే క్రింది బటన్‌ను క్లిక్ చేయండి.',
      openAgain: 'WhatsApp ను మళ్లీ తెరవండి',
    },
    about: {
      eyebrow: 'వెంకటేశ్వర కన్సల్టెన్సీ గురించి',
      title: 'బ్యాంకింగ్ అనుభవం. వ్యక్తిగత ఆర్థిక మార్గదర్శకత్వం.',
      p1: 'వెంకటేశ్వర కన్సల్టెన్సీ అనేది నంద్యాల కేంద్రంగా పనిచేస్తున్న ఆర్థిక మరియు కెరీర్ కన్సల్టెన్సీ. దీనిని బ్యాంకింగ్ రంగంలో ఐదేళ్ల మేనేజీరియల్ అనుభవం ఉన్న బి. రాముడు, MBA నిర్వహిస్తున్నారు.',
      p2: 'వ్యక్తులు, కుటుంబాలు, వ్యాపారవేత్తలు, రైతులు మరియు నిపుణులకు తగిన రుణ ఎంపికలు, డాక్యుమెంటేషన్ అవసరాలు మరియు దరఖాస్తు విధానాన్ని అర్థం చేసుకోవడంలో మేము సహాయం చేస్తాము.',
      p3: 'పారదర్శక సమాచారం, వ్యక్తిగత సహకారం మరియు వృత్తిపరమైన సేవ మా ప్రధాన లక్ష్యాలు.',
      highlights: [
        'మేనేజింగ్ డైరెక్టర్: బి. రాముడు, MBA',
        'బ్యాంకింగ్ అనుభవం: 5 సంవత్సరాలు',
        'వ్యక్తిగత కస్టమర్ సహకారం',
        'ఆర్థిక డాక్యుమెంటేషన్ మార్గదర్శకత్వం',
      ],
      mdCardLabel: 'మేనేజింగ్ డైరెక్టర్',
      mdRole: 'మేనేజింగ్ డైరెక్టర్ · లోన్స్ & జాబ్స్ సర్వీసెస్',
      mdExp: 'బ్యాంకింగ్ రంగంలో 5 ఏళ్ల మేనేజీరియల్ అనుభవం',
      mdLocation: 'టెక్కే, నంద్యాల, ఆంధ్రప్రదేశ్',
      mdDisclaimer: 'మేనేజింగ్ డైరెక్టర్ కోసం ఎటువంటి నకిలీ ఫోటో ఉపయోగించబడలేదు.',
      missionTitle: 'మా ప్రధాన విలువలు',
      principles: [
        {
          title: 'పారదర్శక మార్గదర్శకత్వం',
          desc: 'వాస్తవిక అర్హత అంశాలు, బ్యాంకు నిబంధనలు మరియు ఖర్చులను స్పష్టంగా వివరిస్తాము—ఎప్పుడూ తప్పుడు హామీలు ఇవ్వము.',
        },
        {
          title: 'తెలుగు & ఇంగ్లీష్‌లో స్థానిక సేవ',
          desc: 'నంద్యాల కుటుంబాలు, వ్యాపారులు మరియు రైతులకు సులభంగా అర్థమయ్యే తెలుగు మరియు ఇంగ్లీష్ భాషలో సలహాలు.',
        },
        {
          title: 'బాధ్యతాయుత డాక్యుమెంటేషన్',
          desc: 'సరైన పత్రాల జాబితా తయారీలో సహాయపడుతూ, సున్నితమైన పత్రాలు నేరుగా అధికారిక బ్యాంకు మార్గాల్లోనే ఉండేలా చూస్తాము.',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'సులభమైన 4-దశల విధానం',
      title: 'మా కన్సల్టెన్సీ ఎలా పనిచేస్తుంది',
      subtitle: 'మీ మొదటి విచారణ నుండి బ్యాంకు తుది నిర్ణయం వరకు స్పష్టమైన విధానం.',
      steps: [
        {
          num: '01',
          title: 'మీ అవసరాలను తెలియజేయండి',
          desc: 'WhatsApp, ఫోన్ కాల్ లేదా కార్యాలయ సందర్శన ద్వారా మీ రుణ అవసరం మరియు ప్రాథమిక వివరాలు తెలపండి.',
        },
        {
          num: '02',
          title: 'తగిన రుణ ఎంపికలను పరిశీలించండి',
          desc: 'మీ ప్రొఫైల్‌కు తగిన రుణ విభాగాలు మరియు బ్యాంకు నిబంధనలను మేము వివరిస్తాము.',
        },
        {
          num: '03',
          title: 'డాక్యుమెంటేషన్ & దరఖాస్తు సహాయం',
          desc: 'అవసరమైన పత్రాల జాబితా మరియు దరఖాస్తును సక్రమంగా సిద్ధం చేయడంలో మార్గదర్శకత్వం పొందండి.',
        },
        {
          num: '04',
          title: 'బ్యాంకు పరిశీలన & నిర్ణయం',
          desc: 'సంబంధిత బ్యాంకు లేదా NBFC స్వతంత్రంగా పరిశీలించి తుది రుణ నిర్ణయం తీసుకుంటుంది.',
        },
      ],
    },
    emi: {
      eyebrow: 'ఆర్థిక ప్రణాళిక సాధనం',
      title: 'EMI కాలిక్యులేటర్',
      subtitle:
        'ప్రామాణిక రెడ్యూసింగ్-బ్యాలెన్స్ సూత్రం ద్వారా మీ అంచనా నెలవారీ EMI, అసలు మరియు వడ్డీ విభజన, వార్షిక చెల్లింపు పట్టికను చూడండి.',
      loanAmount: 'రుణ మొత్తం',
      interestRate: 'వార్షిక వడ్డీ రేటు (%)',
      tenure: 'రుణ కాలపరిమితి (సంవత్సరాలు)',
      monthlyEmi: 'అంచనా నెలవారీ EMI',
      principalAmount: 'అసలు మొత్తం',
      totalInterest: 'చెల్లించాల్సిన మొత్తం వడ్డీ',
      totalRepayment: 'మొత్తం తిరిగి చెల్లింపు',
      chartTitle: 'అసలు & వడ్డీ విభజన',
      scheduleTitle: 'వార్షిక చెల్లింపు పట్టిక',
      colYear: 'సంవత్సరం',
      colPrincipal: 'చెల్లించిన అసలు',
      colInterest: 'చెల్లించిన వడ్డీ',
      colTotal: 'మొత్తం చెల్లింపు',
      colBalance: 'మిగిలిన అసలు',
      enquireBtn: 'ఈ రుణం గురించి విచారించండి',
      disclaimer:
        'ఇది కేవలం అంచనా గణన మాత్రమే: వాస్తవ వడ్డీ రేట్లు, EMI మొత్తాలు, ప్రాసెసింగ్ ఫీజులు మరియు శాంక్షన్ నిబంధనలు పూర్తిగా సంబంధిత బ్యాంకు లేదా NBFC పై ఆధారపడి ఉంటాయి.',
      showAllYears: 'పూర్తి పట్టిక చూడండి',
      showFewerYears: 'సంక్షిప్తంగా చూడండి',
    },
    banks: {
      eyebrow: 'బహుళ ఆర్థిక సంస్థల మార్గదర్శకత్వం',
      title: 'బ్యాంకులు & NBFC లలో రుణ ఎంపికలను అన్వేషించండి',
      subtitle:
        'ప్రముఖ ప్రభుత్వ బ్యాంకులు, ప్రైవేట్ బ్యాంకులు మరియు NBFC లలో డాక్యుమెంటేషన్ మరియు విచారణ విధానాలను అర్థం చేసుకోవడంలో మేము సహకరిస్తాము.',
      disclaimer:
        'దరఖాస్తుదారులు పరిశీలించగల ఆర్థిక సంస్థల విభాగాలను సూచించడానికి మాత్రమే పేర్లు చూపబడ్డాయి. వెంకటేశ్వర కన్సల్టెన్సీ ఎటువంటి అధికారిక భాగస్వామ్యం లేదా ఏజెన్సీ హక్కులను ధృవీకరణ లేకుండా ప్రకటించదు.',
    },
    refer: {
      eyebrow: 'రెఫరల్ కార్యక్రమం',
      title: 'రుణాన్ని రెఫర్ చేయండి. అదనపు ఆదాయ అవకాశాలను అన్వేషించండి.',
      badge: '1% రెఫరల్ ప్రోగ్రామ్',
      subtitle:
        'ఆర్థిక సహాయం అవసరమైన వ్యక్తులను రెఫర్ చేసి, మా లోన్ రెఫరల్ ప్రోగ్రామ్ ద్వారా సంపాదించే అవకాశాల గురించి విచారించండి.',
      cta: 'రెఫరల్ భాగస్వామిగా చేరండి',
      processTitle: 'రెఫరల్ విధానం ఎలా పనిచేస్తుంది',
      steps: [
        { num: '01', title: 'మీ ఆసక్తిని నమోదు చేయండి', desc: 'రెఫరల్ భాగస్వామి విచారణ ఫారమ్ ద్వారా మీ ప్రాథమిక వివరాలను పంపండి.' },
        { num: '02', title: 'అవసరమైన కస్టమర్‌ను రెఫర్ చేయండి', desc: 'రుణ మార్గదర్శకత్వం కోరుకునే స్నేహితులు, బంధువులు లేదా క్లయింట్లను పరిచయం చేయండి.' },
        { num: '03', title: 'దరఖాస్తు పరిశీలన', desc: 'రెఫర్ చేసిన విచారణలు సాధారణ కన్సల్టెన్సీ మరియు బ్యాంకు పరిశీలనకు వెళ్తాయి.' },
        { num: '04', title: 'అర్హమైన రెఫరల్ చెల్లింపు', desc: 'అర్హమైన రెఫరల్‌లు నిర్ధారించబడిన ప్రోగ్రామ్ నిబంధనల ప్రకారం వర్తిస్తాయి.' },
      ],
      termsNote:
        'గమనిక: రెఫరల్ అర్హత, లెక్కింపు ఆధారం, చెల్లింపు సమయం మరియు వర్తించే నిబంధనలు వెంకటేశ్వర కన్సల్టెన్సీతో నేరుగా నిర్ధారించుకునే నిబంధనలకు లోబడి ఉంటాయి.',
      formTitle: 'రెఫరల్ భాగస్వామి విచారణ ఫారమ్',
      occupation: 'వృత్తి / ఉద్యోగం',
      occupationPlaceholder: 'ఉదా. రియల్ ఎస్టేట్ ఏజెంట్, టీచర్, వ్యాపారి',
      referralDetails: 'రెఫరల్ వివరాలు (ఐచ్ఛికం)',
      referralPlaceholder: 'మీరు ఏ రకమైన రుణ విచారణలు రెఫర్ చేయాలనుకుంటున్నారో తెలపండి',
      submitReferral: 'WhatsApp ద్వారా ఆసక్తిని నమోదు చేయండి',
    },
    jobs: {
      eyebrow: 'ఉద్యోగాలు & కెరీర్ సేవలు',
      title: 'ప్రతిభను కెరీర్ అవకాశాలతో అనుసంధానం చేస్తున్నాము',
      subtitle:
        'నంద్యాల మరియు చుట్టుపక్కల పట్టణాలలో ఫ్రెషర్లు మరియు అనుభవజ్ఞులైన అభ్యర్థులకు కెరీర్ మార్గదర్శకత్వం మరియు ఉద్యోగ విచారణ సహాయం.',
      services: [
        {
          title: 'ఉద్యోగ ప్లేస్‌మెంట్ సహాయం',
          desc: 'అందుబాటులో ఉన్న స్థానిక ఉద్యోగ అవసరాలకు మీ ప్రొఫైల్‌ను అనుసంధానం చేయడానికి నమోదు సహాయం.',
        },
        {
          title: 'కెరీర్ మార్గదర్శకత్వం',
          desc: 'ఇంటర్వ్యూ సిద్ధత, రెజ్యూమ్ స్పష్టత మరియు మీ విద్యార్హతకు తగిన ఉద్యోగ ఎంపికపై నిజాయితీ గల సలహా.',
        },
        {
          title: 'టెలికాలర్ అవకాశాలు',
          desc: 'తెలుగు మరియు ఇంగ్లీష్‌లో స్పష్టంగా మాట్లాడగల అభ్యర్థులకు కస్టమర్ కమ్యూనికేషన్ పాత్రలపై మార్గదర్శకత్వం.',
        },
        {
          title: 'రిసెప్షనిస్ట్ అవకాశాలు',
          desc: 'ఫ్రంట్-డెస్క్ సమన్వయం, సందర్శకుల నిర్వహణ మరియు కార్యాలయ సహాయక పాత్రలకు విచారణ సహాయం.',
        },
        {
          title: 'ఫీల్డ్ ఏజెంట్ అవకాశాలు',
          desc: 'బయటి కస్టమర్ సమన్వయం, డాక్యుమెంట్ సేకరణ మరియు ఫీల్డ్ ఎగ్జిక్యూటివ్ పాత్రలకు సహాయం.',
        },
      ],
      honestNote:
        'ముఖ్య గమనిక: మేము ధృవీకరించని ఖాళీలు, స్థిర జీతాలు లేదా ఖచ్చితమైన ఉద్యోగ హామీలను చూపము. ఉద్యోగ లభ్యత ఆయా సంస్థల అవసరాలపై ఆధారపడి ఉంటుంది.',
      formTitle: 'ఉద్యోగ & కెరీర్ విచారణ ఫారమ్',
      qualification: 'గరిష్ట విద్యార్హత',
      qualificationPlaceholder: 'ఉదా. ఇంటర్, డిగ్రీ, MBA, B.Tech',
      experience: 'అనుభవం',
      experienceOptions: ['ఫ్రెషర్ (0 సంవత్సరాలు)', '1 సంవత్సరం లోపు', '1 – 3 సంవత్సరాలు', '3 – 5 సంవత్సరాలు', '5+ సంవత్సరాలు'],
      preferredRole: 'ఇష్టమైన ఉద్యోగ పాత్ర',
      roleOptions: ['టెలికాలర్', 'రిసెప్షనిస్ట్ / ఫ్రంట్ డెస్క్', 'ఫీల్డ్ ఏజెంట్ / ఎగ్జిక్యూటివ్', 'ఆఫీస్ అసిస్టెంట్', 'ఏదైనా తగిన పాత్ర'],
      submitJob: 'WhatsApp ద్వారా ఉద్యోగ విచారణ పంపండి',
    },
    realEstate: {
      eyebrow: 'రియల్ ఎస్టేట్ సేవలు',
      title: 'నివాస గృహాలు & ఓపెన్ ప్లాట్ల విచారణలకు సరైన మార్గదర్శకత్వం',
      subtitle:
        'నంద్యాల మరియు పరిసర ప్రాంతాలలో నివాస ఆస్తి మార్గదర్శకత్వం, ఓపెన్ ప్లాట్ల విచారణ మరియు రుణ సమన్వయ సహాయం.',
      services: [
        {
          title: 'నివాస ఆస్తి మార్గదర్శకత్వం',
          desc: 'నంద్యాలలో స్వతంత్ర ఇళ్లు, రీసేల్ గృహాలు లేదా అపార్ట్‌మెంట్లను పరిశీలించేటప్పుడు తగిన మార్గదర్శకత్వం.',
        },
        {
          title: 'ఓపెన్ ప్లాట్ విచారణలు',
          desc: 'లేఅవుట్ అనుమతులు, డాక్యుమెంట్ల జాబితా మరియు స్థానిక అభివృద్ధి అంశాలను అర్థం చేసుకోవడంలో సహాయం.',
        },
        {
          title: 'ఆస్తి కొనుగోలు సహాయం',
          desc: 'ప్రాథమిక ధృవీకరణ ప్రశ్నలు, సేల్ అగ్రిమెంట్ సిద్ధత మరియు కొనుగోలు దశల సమన్వయంలో సహకారం.',
        },
        {
          title: 'ఆస్తి రుణ సమన్వయ సహాయం',
          desc: 'మా గృహ రుణం, ఇంటి కొనుగోలు మరియు ఓపెన్ ప్లాట్ రుణ విభాగంతో నేరుగా అనుసంధానం.',
        },
      ],
      honestNote:
        'గమనిక: ఈ వెబ్‌సైట్ ధృవీకరించని ఆస్తి జాబితాలు, స్థిర ధరలు లేదా యాజమాన్య ప్రకటనలను ప్రచురించదు. మీ అవసరాన్ని బట్టి విచారణలు వ్యక్తిగతంగా పరిశీలించబడతాయి.',
      formTitle: 'రియల్ ఎస్టేట్ & ఆస్తి విచారణ ఫారమ్',
      propertyType: 'ఆస్తి రకం',
      propertyTypes: ['నివాస ఇంటి కొనుగోలు', 'ఓపెన్ ప్లాట్ విచారణ', 'అపార్ట్‌మెంట్ / డూప్లెక్స్', 'వాణిజ్య స్థలం', 'ఆస్తి రుణ సహాయం మాత్రమే'],
      budget: 'అంచనా బడ్జెట్',
      budgetPlaceholder: 'ఉదా. ₹15 లక్షలు – ₹30 లక్షలు',
      details: 'ఇష్టమైన ప్రాంతం / అవసరాలు',
      detailsPlaceholder: 'ఇష్టమైన ప్రాంతం, ప్లాట్ సైజు లేదా రుణ అవసరాన్ని తెలపండి',
      submitProperty: 'WhatsApp ద్వారా ఆస్తి విచారణ పంపండి',
    },
    faqSection: {
      eyebrow: 'తరచుగా అడిగే ప్రశ్నలు',
      title: 'విచారించే ముందు స్పష్టమైన సమాధానాలు',
      subtitle: 'మా రుణ కన్సల్టెన్సీ, డాక్యుమెంటేషన్, రెఫరల్ ప్రోగ్రామ్ మరియు ఉద్యోగ సహాయంపై సాధారణ ప్రశ్నలు.',
      items: [
        {
          q: 'మీరు ఏ రకమైన రుణాలకు సహాయం చేస్తారు?',
          a: 'గృహ రుణాలు, ఇంటి కొనుగోలు, వ్యక్తిగత రుణాలు, వ్యాపార రుణాలు, లోన్ టేకోవర్, బ్యాలెన్స్ ట్రాన్స్‌ఫర్, వాహన రుణాలు, వాహన రీఫైనాన్స్, వ్యవసాయ రుణాలు, పాఠశాల నిధులు, ఓపెన్ ప్లాట్, హౌస్ ట్యాక్స్ ఆధారిత, జగనన్న పట్టా, సాంప్రదాయ గృహ ఆస్తి, డాక్టర్ లోన్స్ మరియు ఆస్తి కొనుగోలు రుణాలకు మేము మార్గదర్శకత్వం అందిస్తాము.',
        },
        {
          q: 'ఏ డాక్యుమెంట్లు అవసరం?',
          a: 'సాధారణంగా KYC గుర్తింపు/చిరునామా పత్రాలు, ఆదాయ ఆధారాలు (జీతం స్లిప్పులు లేదా ITR), తాజా బ్యాంకు స్టేట్‌మెంట్లు మరియు రుణ రకాన్ని బట్టి ఆస్తి/వాహన/వ్యాపార/భూమి పత్రాలు అవసరం. దయచేసి సున్నితమైన KYC పత్రాలను నేరుగా అధికారిక బ్యాంకు మార్గాల ద్వారా మాత్రమే అందించండి.',
        },
        {
          q: 'తక్కువ CIBIL స్కోర్ ఉన్నా నేను విచారించవచ్చా?',
          a: 'అవును, మీరు నిస్సందేహంగా విచారించవచ్చు. ఆమోదం, వడ్డీ రేట్లు మరియు అర్హత పూర్తిగా సంబంధిత బ్యాంకు/NBFC విధానాలపై ఆధారపడి ఉంటాయి. హామీలు ఇవ్వకుండా వాస్తవిక ఎంపికలను మేము పారదర్శకంగా వివరిస్తాము.',
        },
        {
          q: 'నా ప్రస్తుత రుణాన్ని మరొక బ్యాంకుకు మార్చుకోవచ్చా?',
          a: 'అవును, లోన్ టేకోవర్ మరియు బ్యాలెన్స్ ట్రాన్స్‌ఫర్ విచారణలలో మేము సహాయం చేస్తాము. మార్పిడి నిర్ణయానికి ముందు మిగిలిన కాలపరిమితి, ఫోర్‌క్లోజర్ నిబంధనలు మరియు ఖర్చులను అంచనా వేయడంలో తోడ్పడతాము.',
        },
        {
          q: 'రెఫరల్ ప్రోగ్రామ్ ఎలా పనిచేస్తుంది?',
          a: 'మా 1% రెఫరల్ ప్రోగ్రామ్ కింద రుణ అవసరాలు ఉన్న వ్యక్తులను రెఫర్ చేయాలనుకునే వారు రెఫరల్ ఫారమ్ ద్వారా నమోదు చేసుకోవచ్చు. అర్హత, లెక్కింపు ఆధారం మరియు చెల్లింపు నిబంధనలు నిర్ధారించబడిన ప్రోగ్రామ్ నియమాలకు లోబడి ఉంటాయి.',
        },
        {
          q: 'మీరు ఉద్యోగ ప్లేస్‌మెంట్ సహాయం అందిస్తారా?',
          a: 'అవును, టెలికాలర్, రిసెప్షనిస్ట్ మరియు ఫీల్డ్ ఏజెంట్ వంటి పాత్రలకు కెరీర్ మార్గదర్శకత్వం మరియు ఉద్యోగ విచారణ నమోదు అందిస్తాము. ఉద్యోగ లభ్యత ఆయా సంస్థల అవసరాలపై ఆధారపడి ఉంటుంది.',
        },
        {
          q: 'మీ కార్యాలయం ఎక్కడ ఉంది?',
          a: 'మా కార్యాలయం చిరునామా: రూమ్ నెం. 26, 3వ అంతస్తు, సుబ్రహ్మణ్యేశ్వర కాంప్లెక్స్, తాలూకా పోలీస్ స్టేషన్ ఎదురుగా, టెక్కే, నంద్యాల, ఆంధ్రప్రదేశ్.',
        },
        {
          q: 'ఆర్థిక సలహాదారుని ఎలా సంప్రదించాలి?',
          a: 'మీరు +91 9959545192 లేదా +91 8125242451 కు కాల్ చేయవచ్చు, WhatsApp లో మెసేజ్ పంపవచ్చు, basireniramu@gmail.com కు ఇమెయిల్ చేయవచ్చు లేదా టెక్కే, నంద్యాలలోని మా కార్యాలయాన్ని సందర్శించవచ్చు.',
        },
      ],
    },
    contact: {
      eyebrow: 'మా నంద్యాల కార్యాలయాన్ని సంప్రదించండి',
      title: 'వెంకటేశ్వర కన్సల్టెన్సీతో మాట్లాడండి',
      subtitle: 'వ్యక్తిగత ఆర్థిక మరియు కెరీర్ మార్గదర్శకత్వం కోసం ఫోన్, WhatsApp, ఇమెయిల్ లేదా మా టెక్కే కార్యాలయం ద్వారా సంప్రదించండి.',
      primaryPhone: 'ప్రధాన మొబైల్',
      secondaryPhone: 'రెండవ మొబైల్',
      emailLabel: 'ఇమెయిల్ చిరునామా',
      addressLabel: 'కార్యాలయ చిరునామా',
      clickToCall: 'కాల్ చేయండి',
      whatsappChat: 'WhatsApp చాట్',
      emailUs: 'ఇమెయిల్ పంపండి',
      getDirections: 'దారి చూపండి',
      formTitle: 'సాధారణ విచారణ ఫారమ్',
      subject: 'విచారణ విషయం',
      subjects: ['రుణ కన్సల్టెన్సీ', 'బ్యాలెన్స్ ట్రాన్స్‌ఫర్ / టేకోవర్', 'ఉద్యోగ సహాయం', 'రెఫర్ & ఎర్న్ ప్రోగ్రామ్', 'రియల్ ఎస్టేట్ సేవలు', 'సాధారణ ప్రశ్న'],
      message: 'మీ సందేశం',
      messagePlaceholder: 'మేము మీకు ఎలా సహాయం చేయగలమో సంక్షిప్తంగా రాయండి',
      sendBtn: 'WhatsApp ద్వారా పంపండి',
    },
    footer: {
      aboutText:
        'బి. రాముడు, MBA (5 ఏళ్ల బ్యాంకింగ్ అనుభవం) నాయకత్వంలో నంద్యాల కేంద్రంగా రుణ కన్సల్టెన్సీ, డాక్యుమెంటేషన్ సహాయం, ఉద్యోగ మార్గదర్శకత్వం, రియల్ ఎస్టేట్ మరియు రెఫరల్ సేవలు.',
      quickLinks: 'త్వరిత లింకులు',
      loanLinks: 'ప్రధాన రుణ సేవలు',
      careerContact: 'సేవలు & సంప్రదింపులు',
      privacy: 'గోప్యతా విధానం',
      terms: 'నిబంధనలు & షరతులు',
      disclaimerLabel: 'గమనిక (Disclaimer):',
      disclaimerText:
        'వెంకటేశ్వర కన్సల్టెన్సీ రుణ కన్సల్టెన్సీ మరియు దరఖాస్తు సహాయం అందిస్తుంది. రుణ ఆమోదాలు, వడ్డీ రేట్లు, అర్హత మరియు పంపిణీ సంబంధిత రుణ సంస్థ నిబంధనలు మరియు విధానాలకు లోబడి ఉంటాయి.',
      copyright: 'అన్ని హక్కులు ప్రత్యేకించబడినవి.',
    },
    common: {
      backToLoans: 'అన్ని రుణ సేవలకు తిరిగి వెళ్లండి',
      overview: 'సమీక్ష',
      potentialBenefits: 'సంభావ్య ప్రయోజనాలు',
      eligibility: 'సాధారణ అర్హత అంశాలు',
      documents: 'సూచిక డాక్యుమెంట్ అవసరాలు',
      documentsNote: 'గమనిక: ఆధార్, PAN లేదా బ్యాంకు ఖాతా నకళ్లను వెబ్‌సైట్ ఫారమ్‌ల ద్వారా పంపవద్దు.',
      applicationProcess: 'దరఖాస్తు ప్రక్రియ',
      serviceFaqs: 'తరచుగా అడిగే ప్రశ్నలు',
      enquireService: 'ఈ సేవ గురించి విచారించండి',
      calculateEmi: 'EMI అంచనా వేయండి',
      required: 'తప్పనిసరి',
      optional: 'ఐచ్ఛికం',
    },
  },
} as const;
