/**
 * ============================================================================
 * HOMEPAGE MASTER DATA STORE (homedata.js)
 * ============================================================================
 * This file centralizes ALL data, text copy, statistics, image references,
 * and configuration values for the Homepage (src/home/Homepage.jsx).
 *
 * Table of Contents:
 *  1. City Assets & Quick-Grid City List (cityNames)
 *  2. Workspace Category Options (spaceOptions)
 *  3. Hero Section Configuration (heroSectionData)
 *  4. Lead Enquiry Form Configuration (enquiryFormConfig)
 *  5. SVG Icon Paths for Benefit Badges (perkIconSvgPaths)
 *  6. Promotional Cards & "List Free" Center Banner (homePromotionalData)
 *  7. Dubai's #1 Platform Showcase Section (platformShowcaseData)
 *  8. Trusted Companies Carousel Data (trustedCompaniesData)
 *  9. Top Coworking Areas in Dubai Section (topCoworkingCitiesData)
 * 10. Why Choose Us Value Propositions (whyChooseData)
 * 11. Customer Testimonials & Reviews (customerReviewsData)
 * 12. Frequently Asked Questions (faqSectionData)
 * 13. Platform Overview & Ecosystem Description (homepageDescriptionData)
 * 14. Footer Directory & City Quick Links (footerQuickLinksData)
 * ============================================================================
 */

// ============================================================================
// 1. ACTIVE CITY IMAGE IMPORTS & HERO BACKGROUND
// ============================================================================
import heroBackgroundImage from './images/cityimages/form-image.jpg';
import imgBusinessBay from './images/cityimages/business-bay.jpg';
import imgDowntownDubai from './images/cityimages/downtown-dubai.jpg';
import imgDifc from './images/cityimages/difc.jpg';
import imgJumeirahLakeTowers from './images/cityimages/jumeirah-lake-towers.jpg';
import imgDubaiMarina from './images/cityimages/dubai-marina.jpg';
import imgDubaiInternetCity from './images/cityimages/dubai-internet-city.jpg';
import imgDubaiMediaCity from './images/cityimages/dubai-media-city.jpg';
import imgSheikhZayedRoad from './images/cityimages/sheikh-zayed-road.jpg';
import imgDeira from './images/cityimages/deira.jpg';
import imgBurDubai from './images/cityimages/bur-dubai.jpg';
import imgAlBarsha from './images/cityimages/al-barsha.jpg';
import imgDubaiSiliconOasis from './images/cityimages/dubai-silicon-oasis.jpg';
import imgJumeirah from './images/cityimages/jumeirah.jpg';
import imgDubaiDesignDistrict from './images/cityimages/dubai-design-district.jpg';
import imgAlQuoz from './images/cityimages/al-quoz.jpg';
import imgPalmJumeirah from './images/cityimages/palm-jumeirah.jpg';
import imgDubaiSouth from './images/cityimages/dubai-south.jpg';
import imgMeydan from './images/cityimages/meydan.jpg';

// Re-export hero background image so Homepage can obtain it from homedata
export { heroBackgroundImage };

// ============================================================================
// 2. DUBAI AREAS & 18-AREA QUICK SELECTION GRID
// Used by CityGrid.jsx, the enquiry form and the navbar pickers.
// ============================================================================
export const cityNames = [
  { name: "Business Bay", image: imgBusinessBay },
  { name: "Downtown Dubai", image: imgDowntownDubai },
  { name: "DIFC", image: imgDifc },
  { name: "Jumeirah Lake Towers", image: imgJumeirahLakeTowers },
  { name: "Dubai Marina", image: imgDubaiMarina },
  { name: "Internet City", image: imgDubaiInternetCity },
  { name: "Media City", image: imgDubaiMediaCity },
  { name: "Sheikh Zayed Road", image: imgSheikhZayedRoad },
  { name: "Deira", image: imgDeira },
  { name: "Bur Dubai", image: imgBurDubai },
  { name: "Al Barsha", image: imgAlBarsha },
  { name: "Silicon Oasis", image: imgDubaiSiliconOasis },
  { name: "Jumeirah", image: imgJumeirah },
  { name: "Design District", image: imgDubaiDesignDistrict },
  { name: "Al Quoz", image: imgAlQuoz },
  { name: "Palm Jumeirah", image: imgPalmJumeirah },
  { name: "Dubai South", image: imgDubaiSouth },
  { name: "Meydan", image: imgMeydan }
];

// ============================================================================
// 3. AVAILABLE WORKSPACE TYPES
// Used by:
//  - "Looking For" dropdown in the Hero section
//  - "Type Of Space" dropdown in the Lead Enquiry Form
//  - CityPopup modal selection dialog
// ============================================================================
export const spaceOptions = ['Coworking Spaces', 'Virtual Office Space'];

// ============================================================================
// 4. HERO SECTION DATA & COPY
// Used by Homepage.jsx (Left & Right Hero columns)
// Includes:
//  - Brand decorative tagline
//  - Main hero headline with colored highlight spans
//  - Search filter dropdown labels and CTA button
//  - Top workspace & location statistics displayed on the hero background
// ============================================================================
export const heroSectionData = {
  // Hero right column background image
  backgroundImage: heroBackgroundImage,

  // Decorative tagline above main headline
  tagline: "Dubai's flexible workspace network",

  // Main banner headline parts
  headline: {
    prefix: "Choose from",
    highlight1: "1,500+",
    middleText: "spaces to",
    highlight2: "Work"
  },

  // Dropdown filter box labels & search action button
  searchFilters: {
    lookingForLabel: "Looking For",
    selectCityLabel: "Select City",
    searchButtonText: "Search spaces",
    searchButtonArrow: "→"
  },

  // Workspace and location statistics displayed in the right column header
  statistics: [
    {
      id: "workspaces",
      count: "1,500+",
      label: "Work Spaces"
    },
    {
      id: "locations",
      count: "300+",
      label: "Locations"
    }
  ]
};

// ============================================================================
// 5. LEAD ENQUIRY FORM CONFIGURATION
// Used by Homepage.jsx (Right column enquiry form)
// Includes:
//  - Input placeholders
//  - Contact forwarding email address
//  - Submit button states
//  - Submission confirmation notification settings
// ============================================================================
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



