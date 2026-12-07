import aeFlag from '../assets/flags/ae.svg';
import auFlag from '../assets/flags/au.svg';
import caFlag from '../assets/flags/ca.svg';
import euFlag from '../assets/flags/eu.svg';
import ukFlag from '../assets/flags/uk.svg';
import usFlag from '../assets/flags/us.svg';
import embassyPrepImg from '../assets/services/embassy-prep.jpg';
import postLandingImg from '../assets/services/post-landing.jpg';
import prMigrationImg from '../assets/services/pr-migration.jpg';
import studentVisaImg from '../assets/services/student-visa.jpg';
import touristVisitImg from '../assets/services/tourist-visit.jpg';
import workPermitsImg from '../assets/services/work-permits.jpg';

export const CONTACT_INFO = {
  brandName: 'SR GLOBAL VISAS & IMMIGRATION',
  shortBrand: 'SR GLOBAL',
  tagline: 'Your Global Adventure Starts Now.',
  phoneDisplay: '+91 7702021277',
  phoneHref: 'tel:+917702021277',
  whatsappUrl: 'https://wa.me/917702021277',
  email: 'srglobalvisas@gmail.com',
  emailHref: 'mailto:srglobalvisas@gmail.com',
  addressLines: [
    'C/O WORKAFELLA, 6-3-252/2',
    'ERRAM MANZIL, BANJARA HILLS MAIN ROAD',
    'HYDERABAD, TELANGANA - 500 004',
  ],
  mapsUrl:
    "https://www.google.com/maps/place/17%C2%B025'01.4%22N+78%C2%B027'05.7%22E/@17.4170634,78.4490093,989m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d17.4170634!4d78.4515842!5m1!1e2?hl=en&entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=17.4170634,78.4515842&z=16&output=embed',
};

export const NAV_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'SERVICES', href: '#services' },
  { label: 'DESTINATIONS', href: '#destinations' },
  { label: 'REVIEWS', href: '#reviews' },
  { label: 'CONTACT', href: '#contact' },
];

export const MARQUEE_ITEMS = [
  'STUDENT VISAS',
  'EUROPE STUDY PERMITS',
  'WORK & SKILLED VISAS',
  'PERMANENT RESIDENCY',
  'TOURIST & VISITOR VISAS',
  'UK · CANADA · USA · AUSTRALIA',
  'FAST 1-MONTH PROCESSING',
  'HYDERABAD TRUSTED CONSULTANCY',
];

export const HIGHLIGHTS = [
  {
    value: '5.0 / 5',
    label: 'CLIENT RATING',
    accent: 'yellow',
  },
  {
    value: '1 MONTH',
    label: 'EUROPE VISA TURNAROUND',
    accent: 'cyan',
  },
  {
    value: '25+',
    label: 'GLOBAL DESTINATIONS',
    accent: 'orange',
  },
  {
    value: '100%',
    label: 'STEP-BY-STEP GUIDANCE',
    accent: 'mint',
  },
];

export const SERVICES = [
  {
    id: 'student-visa',
    badge: 'MOST POPULAR',
    title: 'Student Visas',
    image: studentVisaImg,
    imageAlt: 'Historic university library for international Master’s and Bachelor’s students',
    accent: 'yellow',
    summary:
      "End-to-end university shortlisting, SOP & LOR review, financial documentation, and fast-track student visa filing for Bachelor's & Master's programs.",
    bullets: [
      'Europe, UK, USA, Canada & Australia admits',
      'Smooth 1-month Europe student visa workflows',
      'Scholarship & education loan document support',
    ],
  },
  {
    id: 'work-permits',
    badge: 'CAREER MOBILITY',
    title: 'Work & Skilled Visas',
    image: workPermitsImg,
    imageAlt: 'London financial district skyline for skilled work permits',
    accent: 'cyan',
    summary:
      'Structured documentation, job-seeker permit guidance, and employer-sponsored visa filing for qualified professionals moving abroad.',
    bullets: [
      'Skilled worker & EU Blue Card guidance',
      'CV formatting & credential verification',
      'Dependent & spouse work permit support',
    ],
  },
  {
    id: 'pr-migration',
    badge: 'SETTLE ABROAD',
    title: 'Permanent Residency',
    image: prMigrationImg,
    imageAlt: 'Toronto skyline at dusk representing permanent residency destinations',
    accent: 'orange',
    summary:
      'Points eligibility assessment, skills evaluation, and complete PR application management with clear milestone tracking.',
    bullets: [
      'Canada Express Entry & PNP pathways',
      'Australia Skilled Migration (189 / 190 / 491)',
      'ECA, language score & profile optimization',
    ],
  },
  {
    id: 'tourist-visit',
    badge: 'FAST APPROVAL',
    title: 'Tourist & Visit Visas',
    image: touristVisitImg,
    imageAlt: 'Colosseum in Rome illuminated at sunset for Schengen tourist travel',
    accent: 'mint',
    summary:
      'Stress-free visitor, family-reunion, and business travel visas with clean itineraries, invitation letters, and embassy slot booking.',
    bullets: [
      'Schengen, UK Standard Visitor & US B1/B2',
      'Parents, family & convocation visit visas',
      'Travel insurance & flight itinerary assistance',
    ],
  },
  {
    id: 'embassy-prep',
    badge: 'ZERO STRESS',
    title: 'Documentation & Mock Interviews',
    image: embassyPrepImg,
    imageAlt: 'Passport and global route map for visa documentation and embassy interviews',
    accent: 'yellow',
    summary:
      'Thorough verification of bank statements, affidavits, cover letters, and realistic 1-on-1 embassy mock interviews so you walk in confident.',
    bullets: [
      'Checklist audit to eliminate refusal gaps',
      '1-on-1 visa officer mock interview rounds',
      'Dedicated case officer until passport stamping',
    ],
  },
  {
    id: 'post-landing',
    badge: 'START TO FINISH',
    title: 'Pre-Departure & Travel Desk',
    image: postLandingImg,
    imageAlt: 'Commercial airplane wing above golden clouds for pre-departure travel support',
    accent: 'cyan',
    summary:
      'Practical support even after your visa is stamped — from forex cards and accommodation guidance to airport readiness.',
    bullets: [
      'Student housing & city orientation checklists',
      'Forex, travel insurance & ticket guidance',
      'Responsive WhatsApp & phone support',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Profile Evaluation',
    detail:
      'Honest review of your academic background, career goals, timeline, and target country eligibility.',
    accent: 'yellow',
  },
  {
    step: '02',
    title: 'Clear Documentation',
    detail:
      'Every form, financial proof, SOP, and sponsor letter checked carefully with zero hidden surprises.',
    accent: 'cyan',
  },
  {
    step: '03',
    title: 'Filing & Interview Prep',
    detail:
      'Accurate embassy submission, biometric scheduling, and dedicated 1-on-1 mock interview coaching.',
    accent: 'orange',
  },
  {
    step: '04',
    title: 'Approval & Fly Ready',
    detail:
      'Transparent updates at every step until visa approval and smooth pre-departure readiness.',
    accent: 'mint',
  },
];

export const DESTINATIONS = [
  {
    code: 'EU',
    flag: euFlag,
    name: 'Europe & Schengen',
    category: 'Study',
    tag: 'FAST 1-MONTH PROCESS',
    visas: "Master's Student Visas · Job Seeker · Schengen Visit",
    accent: 'green',
  },
  {
    code: 'UK',
    flag: ukFlag,
    name: 'United Kingdom',
    category: 'Study',
    tag: 'STUDY & WORK',
    visas: 'Student Route · Skilled Worker · Standard Visitor',
    accent: 'yellow',
  },
  {
    code: 'CA',
    flag: caFlag,
    name: 'Canada',
    category: 'Work & PR',
    tag: 'STUDY & PR',
    visas: 'Study Permit · Express Entry PR · Visitor Visa',
    accent: 'blue',
  },
  {
    code: 'US',
    flag: usFlag,
    name: 'United States',
    category: 'Study',
    tag: 'F1 & B1/B2',
    visas: 'F1 Student Visa · B1/B2 Visitor · Interview Prep',
    accent: 'green',
  },
  {
    code: 'AU',
    flag: auFlag,
    name: 'Australia',
    category: 'Work & PR',
    tag: 'SKILLED & STUDY',
    visas: 'Subclass 500 Student · Skilled Migration · Visit',
    accent: 'yellow',
  },
  {
    code: 'AE',
    flag: aeFlag,
    name: 'UAE & Middle East',
    category: 'Visit',
    tag: 'WORK & VISIT',
    visas: 'Tourist Visas · Employment & Family Sponsorship',
    accent: 'blue',
  },
];

export const REVIEWS = [
  {
    id: 'vinay',
    author: 'Vinay Veddulapalli',
    role: 'Professional Visa Consultancy Client',
    rating: 5,
    timestamp: '2:14 pm',
    accent: 'yellow',
    paragraphs: [
      'I had a great experience with SR Global Visas! Their team was very professional, supportive, and helpful throughout the process. They explained everything clearly, guided me at every step, and patiently answered all my questions. Their communication and customer service were excellent.',
      'I truly appreciate their dedication and support. I would definitely recommend SR Global Visas to anyone looking for professional visa consultancy services.',
      'Thank you, SR Global Visas, for your support!',
    ],
  },
  {
    id: 'karishma',
    author: 'Karishma.A',
    role: "Master's Student Visa — Europe (Completed in 1 Month)",
    rating: 5,
    timestamp: '2:29 pm',
    accent: 'cyan',
    paragraphs: [
      "I had a wonderful experience with this consultancy for my Master's student visa process to Europe. They guided me throughout the process and provided excellent support at every step. The entire process was completed smoothly within just one month, which was really impressive.",
      'Their team was very helpful, professional, responsive, and supportive. They cleared all my doubts and made the visa process stress-free.',
      'I truly appreciate their dedication and guidance. I highly recommend this consultancy to anyone planning to study abroad. Thank you for making my dream come true!',
    ],
    hasSmileIcon: true,
    signOff: 'Regards, Karishma.A',
  },
  {
    id: 'chakradhar',
    author: 'Chakradhar',
    role: 'SR Global Visas & Immigration Client',
    rating: 5,
    timestamp: '3:38 pm',
    accent: 'orange',
    paragraphs: [
      'I am very delighted to express that SR Global Visas & Immigration for their outstanding consultancy services are excellent and very reliable. Staff is good, kind cooperative & polite. I highly recommend & endorse to share 5/5 star rating and happy to be associated with them.',
    ],
  },
];
