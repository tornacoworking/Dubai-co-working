// ============================================================================
// SHARED OPTIONS: CITY NAMES, SPACE TYPES & ENQUIRY FORM CONFIG
// Used by Section.jsx (top cities grid, Virtual Office enquiry card)
// ============================================================================
import { cityNames as homepageAreas } from '../home/homedata.js';

export const cityNames = [
  { name: "Business Bay" },
  { name: "Downtown Dubai" },
  { name: "DIFC" },
  { name: "Jumeirah Lake Towers" },
  { name: "Dubai Marina" },
  { name: "Internet City" },
  { name: "Media City" },
  { name: "Sheikh Zayed Road" },
  { name: "Deira" },
  { name: "Bur Dubai" },
  { name: "Al Barsha" },
  { name: "Silicon Oasis" },
  { name: "Jumeirah" },
  { name: "Design District" },
  { name: "Al Quoz" },
  { name: "Palm Jumeirah" },
  { name: "Dubai South" },
  { name: "Meydan" }
];

export const spaceOptions = ['Coworking Spaces', 'Virtual Office Space'];

export const enquiryFormConfig = {
  // Support email address where enquiries are mailed
  contactEmail: "info@dubaicoworking.ae",

  // Default initial values when form is loaded or reset
  defaultValues: {
    city: "Business Bay",
    spaceType: "Coworking Spaces",
    countryFallback: "Dubai"
  },

  // Input field placeholders
  placeholders: {
    name: "Enter Your Name",
    email: "Enter Your Email",
    phone: "Phone Number",
    spaceType: "Type Of Space",
    city: "City"
  },

  // Submit button text labels
  buttons: {
    idle: "Submit",
    submitted: "Submitted"
  },

  // Submission confirmation banner config
  feedback: {
    getSuccessText: (name) => `Thanks, ${name || 'there'}! We'll be in touch shortly.`,
    displayDurationMs: 3000,
    fadeTransitionMs: 500
  }
};

// ============================================================================
// 6. SVG PATHS FOR PROMOTIONAL BENEFIT BADGES
// Used by Homepage.jsx to render SVG icons in the "List Free" center banner
// ============================================================================
export const perkIconSvgPaths = {
  enquiries: 'M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.86 9.86 0 01-4-.83L3 20l1.3-3.9C3.48 14.86 3 13.47 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
  visibility: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z',
  growth: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
};


// ============================================================================
// 7. PROMOTIONAL BANNER & WORKSPACE CATEGORY CARDS DATA
// Used by:
//  - "List with DubaiCoworking" center promotional card
//  - Category cards: Coworking Spaces & Virtual Offices
// ============================================================================
export const homePromotionalData = {
  // Center featured card
  centerBanner: {
    titlePrefix: 'List',
    badgeText: 'Free',
    titleSuffix: 'with DubaiCoworking',
    subtitle: 'Reach 500,000+ professionals looking for space across Dubai',
    ctaText: 'List Your Property Free',
    previewBadge: {
      line1: 'Your Space',
      line2: 'Here'
    },
    previewImage: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&q=80',
    perks: [
      {
        id: 'enquiries',
        line1: 'Get Verified',
        line2: 'Leads & Enquiries',
        bg: 'bg-[#ffe8ec]',
        color: 'text-[#ff4b72]',
        icon: 'enquiries'
      },
      {
        id: 'visibility',
        line1: 'Boost Your',
        line2: 'Online Visibility',
        bg: 'bg-[#e0f2fe]',
        color: 'text-[#0284c7]',
        icon: 'visibility'
      },
      {
        id: 'growth',
        line1: 'Scale Up',
        line2: 'Your Business',
        bg: 'bg-[#ede9fe]',
        color: 'text-[#7c3aed]',
        icon: 'growth'
      }
    ]
  },

  // Category cards (left column)
  leftCards: [
    {
      id: 'coworking-spaces',
      titlePart1: 'Coworking',
      titlePart2: 'Spaces',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
      type: 'Coworking Spaces'
    }
  ],

  // Category cards (left column, second card)
  rightCards: [
    {
      id: 'virtual-offices',
      titlePart1: 'Virtual',
      titlePart2: 'Offices',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
      type: 'Virtual Office Space'
    }
  ]
};

// ============================================================================
// 8. "BOOK YOUR VIRTUAL OFFICE" SECTION DATA
// Used by Homepage.jsx (points on the left, enquiry form on the right)
// ============================================================================
export const virtualOfficeShowcaseData = {
  headline: "Book Your Virtual Office",
  highlight: "with DubaiCoworking",
  points: [
    { id: "company-registration", label: "Company Setup (Mainland & Free Zone)", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
    { id: "trade-licence", label: "Trade Licence Support", icon: "M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" },
    { id: "business-address", label: "Business Address", icon: "M17.657 16.657L13.414 20.9a2 2 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" },
    { id: "mailing-address", label: "Ejari & Mailing Address", icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
    { id: "reception-services", label: "Reception Services", icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
    { id: "meeting-room-access", label: "Meeting Room Access", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" }
  ],
  phone: "+971 4 000 0000",
  email: "info@dubaicoworking.ae"
};

// ============================================================================
// 9. TRUSTED BY 500+ COMPANIES CAROUSEL DATA
// Used by Homepage.jsx (Interactive logo slider)
// ============================================================================
export const trustedCompaniesData = {
  title: "Trusted by more than 300+ Companies",
  autoScrollIntervalMs: 3000,
  companies: [
    { id: "tribe", name: "TRIBE", type: "tribe" },
    { id: "covie", name: "COVIE", type: "covie" },
    { id: "helloworld", name: "hello world", type: "helloworld" },
    { id: "isthara", name: "ISTHARA", type: "isthara" },
    { id: "yourspace", name: "your space", type: "yourspace" },
    { id: "settl", name: "Settl.", type: "settl" },
    { id: "awfis", name: "awfis", type: "awfis" },
    { id: "innov8", name: "INNOV8", type: "innov8" },
    { id: "springboard", name: "91springboard", type: "springboard" },
    { id: "indiqube", name: "IndiQube", type: "indiqube" },
    { id: "wework", name: "wework", type: "wework" },
    { id: "smartworks", name: "Smartworks", type: "smartworks" }
  ]
};


// ============================================================================
// 10. TOP COWORKING AREAS IN DUBAI DATA
// Used by Section.jsx (18-area workspace card grid). Images come from the
// local area photos stored for the homepage hero grid.
// ============================================================================
export const topCoworkingCitiesData = {
  title: "Top Coworking Spaces in Dubai",
  defaultTagline: "Dubai",
  taglines: {
    "Business Bay": "The Business Hub",
    "Downtown Dubai": "Heart of the City",
    "DIFC": "The Financial Centre",
    "Jumeirah Lake Towers": "The Lakeside District",
    "Dubai Marina": "The Waterfront Skyline",
    "Internet City": "Home of Tech",
    "Media City": "Creative & Media Hub",
    "Sheikh Zayed Road": "Dubai's Main Avenue",
    "Deira": "The Historic Trading Hub",
    "Bur Dubai": "Heritage & Commerce",
    "Al Barsha": "Close to Everything",
    "Silicon Oasis": "The Tech Park",
    "Jumeirah": "The Beachfront",
    "Design District": "Creative Quarter",
    "Al Quoz": "Arts & Warehouses",
    "Palm Jumeirah": "The Iconic Island",
    "Dubai South": "Expo City & Aviation",
    "Meydan": "Free Zone & Racecourse"
  },
  workspaceImages: Object.fromEntries(homepageAreas.map((area) => [area.name, area.image]))
};

// ============================================================================
// 11. "WHY CHOOSE DubaiCoworking" SECTION DATA
// ============================================================================
export const whyChooseData = {
  title: "Why choose DubaiCoworking?",
  features: [
    {
      id: "zero-brokerage",
      title: "Zero brokerage fee",
      description: "Direct access to the best office spaces and operators with transparent pricing and zero brokerage fee.",
      icon: "brokerage"
    },
    {
      id: "quick-turnaround",
      title: "Quick Turnaround Time",
      description: "Experience swift and effective solutions with us",
      icon: "turnaround"
    },
    {
      id: "largest-network",
      title: "Largest network of Coworking Spaces",
      description: "Dubai's wide network of verified office spaces, spanning 18+ business districts, hundreds of properties and free zones.",
      icon: "network"
    },
    {
      id: "office-consultant",
      title: "Your own office consultant",
      description: "One-on-one support for finding your new office seamlessly, from shortlisting the right properties to finalizing terms, trade licence support and smooth onboarding.",
      icon: "consultant"
    }
  ]
};

// ============================================================================
// 12. CUSTOMER TESTIMONIALS & REVIEWS DATA
// ============================================================================
export const customerReviewsData = {
  badge: "CUSTOMER TESTIMONIALS",
  title: "What Our Members Say",
  subtitle: "Trusted by 5,000+ happy founders, remote teams, and freelancers across Dubai",
  ratingSummary: {
    averageRating: "4.9",
    totalReviews: "1,200+",
    satisfactionRate: "98%"
  },
  reviews: [
    {
      id: "rev-1",
      name: "Aisha Al Mansoori",
      role: "Founder, Digispark Media",
      city: "Business Bay",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&h=200&q=80",
      rating: 5,
      date: "2 weeks ago",
      spaceType: "Dedicated Desk",
      review: "Finding a dedicated desk in Business Bay was effortless through this platform. High-speed WiFi, modern meeting rooms and a vibrant community have boosted our startup's productivity significantly."
    },
    {
      id: "rev-2",
      name: "Omar Haddad",
      role: "Senior Engineering Manager",
      city: "Dubai Internet City",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80",
      rating: 5,
      date: "1 month ago",
      spaceType: "Private Cabin",
      review: "We booked an 8-seater private cabin near Internet City. Onboarding was seamless with zero brokerage fees, and the support team arranged everything within 24 hours."
    },
    {
      id: "rev-3",
      name: "Priya Nair",
      role: "Independent UI/UX Designer",
      city: "Dubai Marina",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&h=200&q=80",
      rating: 5,
      date: "3 weeks ago",
      spaceType: "Flexible Desk",
      review: "As a freelancer, having flexible desks across Marina and JLT is a lifesaver. The spaces are well-lit, the coffee is always fresh and the value for money is great."
    },
    {
      id: "rev-4",
      name: "James Carter",
      role: "Co-Founder, FinEdge Solutions",
      city: "DIFC",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80",
      rating: 5,
      date: "1 month ago",
      spaceType: "Virtual Office",
      review: "Set up our company with a virtual office and Ejari in DIFC. The trade licence paperwork and mailing address were handled flawlessly and delivered in record time."
    },
    {
      id: "rev-5",
      name: "Fatima Khan",
      role: "Operations Lead, CloudSphere",
      city: "Jumeirah Lake Towers",
      avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?auto=format&fit=crop&w=200&h=200&q=80",
      rating: 5,
      date: "Just now",
      spaceType: "Dedicated Desk",
      review: "The JLT workspace is top-notch. Cleanliness and security are strictly maintained, and phone booths with ergonomic seating make long workdays comfortable."
    },
    {
      id: "rev-6",
      name: "Arjun Mehta",
      role: "Remote Software Architect",
      city: "Silicon Oasis",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80",
      rating: 5,
      date: "2 months ago",
      spaceType: "Coworking Space",
      review: "Working remotely for a European firm, I needed uninterrupted fast internet and 24/7 power backup. The Silicon Oasis branch delivered on every promise, and the quiet zones are perfect for calls."
    },
    {
      id: "rev-7",
      name: "Layla Hassan",
      role: "Marketing Director, BrandWave",
      city: "Media City",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&h=200&q=80",
      rating: 5,
      date: "3 weeks ago",
      spaceType: "Team Suite",
      review: "Exceptional assistance from the workspace consultant. They negotiated the best package for our 15-member team in Media City, with transparent billing and no hidden costs."
    },
    {
      id: "rev-8",
      name: "Daniel Fischer",
      role: "Product Strategist, AppVibe",
      city: "Downtown Dubai",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&h=200&q=80",
      rating: 5,
      date: "1 month ago",
      spaceType: "Flexi Pass",
      review: "The day pass and monthly flexi pass options make it simple to drop into any centre when moving between Downtown and Business Bay. Warm reception staff everywhere."
    },
    {
      id: "rev-9",
      name: "Noor Al Suwaidi",
      role: "HR Consultant & Corporate Trainer",
      city: "Sheikh Zayed Road",
      avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=200&h=200&q=80",
      rating: 5,
      date: "2 weeks ago",
      spaceType: "Meeting Rooms",
      review: "We frequently host workshops and client pitches in their executive meeting rooms on Sheikh Zayed Road. The AV setup and hospitality have always exceeded our expectations."
    },
    {
      id: "rev-10",
      name: "Rashid Al Falasi",
      role: "Founder, SolarTech Innovations",
      city: "Meydan",
      avatar: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=200&h=200&q=80",
      rating: 5,
      date: "5 days ago",
      spaceType: "Private Office",
      review: "Best coworking booking experience in Dubai. A bright, professional space that helped us make a great impression on our international investors. 10/10 service!"
    }
  ]
};

// ============================================================================
// 13. FREQUENTLY ASKED QUESTIONS (FAQ) DATA (7 ACCORDION CARDS)
// ============================================================================
export const faqSectionData = {
  badge: "FREQUENTLY ASKED QUESTIONS",
  title: "Got Questions? We've Got Answers",
  subtitle: "Everything you need to know about booking workspaces, pricing, amenities, and plans in Dubai",
  questions: [
    {
      id: "faq-1",
      question: "What is a coworking space and how does it work?",
      answer: "A coworking space is a shared workspace where professionals, freelancers, startups, and remote teams work in a collaborative environment. Instead of leasing a traditional office with long lock-in periods, you get fully furnished desks, private cabins, high-speed WiFi, meeting rooms, housekeeping, and access to a vibrant community with flexible daily, monthly, or yearly plans."
    },
    {
      id: "faq-2",
      question: "Are there any brokerage or hidden charges when booking through your platform?",
      answer: "No, our platform operates on a completely zero-brokerage policy. You get direct access to premium workspaces across Dubai with transparent pricing. The rates you see are clear, with no unexpected commissions or documentation fees."
    },
    {
      id: "faq-3",
      question: "What amenities are included with a coworking membership?",
      answer: "Standard memberships include high-speed internet, power backup, air conditioning, daily cleaning, a tea/coffee pantry, reception support, meeting room credits, ergonomic seating, printing facilities, and access to networking events."
    },
    {
      id: "faq-4",
      question: "Can I get a trade licence or Ejari with a coworking or virtual office?",
      answer: "Yes. Many Dubai coworking operators offer flexi-desk and virtual office packages with an Ejari-registered address that supports mainland and free zone trade licence requirements. We also offer mail handling and call answering services."
    },
    {
      id: "faq-5",
      question: "Can I book a day pass before committing to a monthly membership?",
      answer: "Absolutely. We offer flexible 1-day passes and multi-day flexi passes so you can experience the workspace, test the amenities, and meet the community before selecting a dedicated desk or private cabin plan."
    },
    {
      id: "faq-6",
      question: "How quickly can our team move into a new private cabin or office?",
      answer: "You can move in as quickly as 24 hours. Once you select your preferred workspace and finalize the plan with our dedicated office consultant, documentation and desk allocation are processed for same-day or next-day onboarding."
    },
    {
      id: "faq-7",
      question: "Can I access workspaces in multiple areas with a single plan?",
      answer: "Yes, our multi-location pass lets you work from partner coworking hubs across 18+ Dubai areas including Business Bay, Downtown Dubai, DIFC, JLT, Dubai Marina and more, without purchasing separate subscriptions."
    }
  ]
};

