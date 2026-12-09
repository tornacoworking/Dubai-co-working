/**
 * DIFC (Dubai) Coworking Spaces data & sub-area filters.
 *
 * Compiled on 1 December 2026 from public listings (letswork.io, hotdesk.com, deskimo.com, workin.space)
 * and the operators' own sites (DIFC Innovation Hub, ICD Brookfield Place, Servcorp, Calyp).
 * Each card keeps its `source` URL so it can be re-checked.
 *
 * - area: names ending in "(near DIFC)" are buildings beside the financial centre, mostly on Sheikh Zayed Road.
 *   They are not inside the DIFC free zone.
 * - price/period: a starting price published on the source, in its published currency and unit.
 *   "On Request" when none was found. Prices may exclude VAT. The Innovation Hub price is billed annually.
 * - rating: only where the Letswork listing publishes one.
 * - images: stored in public/images/difc, copied from the listing and operator sites.
 *   They belong to those sites or operators: get permission or replace them before going live.
 */
import perfectBannerImage from '../../home/images/cityimages/form-image.jpg';
import customBannerImage from '../../sections/virtual-office-bg.jpg';
import helpBannerImage from '../../home/images/cityimages/difc.jpg';

export const difcNeighborhoods = [
  "Gate District",
  "ICD Brookfield Place",
  "Other DIFC",
  "Emirates Towers (near DIFC)",
  "Latifa Towers (near DIFC)",
  "Trade Centre (near DIFC)",
  "Financial Centre (near DIFC)"
];

export const difcOfficeCards = [
  {
    "id": 1,
    "name": "DIFC Innovation Hub Coworking",
    "badge": null,
    "rating": null,
    "area": "Gate District",
    "location": "Innovation Hub, Gate Avenue, DIFC (needs a DIFC Innovation Licence)",
    "price": "USD 250",
    "period": "/ Month",
    "priceFormatted": "USD 250 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/difc/difc-innovation-hub-coworking/1.webp",
      "/images/difc/difc-innovation-hub-coworking/2.webp",
      "/images/difc/difc-innovation-hub-coworking/3.webp"
    ],
    "source": "https://landing.difc.ae/coworking-spaces"
  },
  {
    "id": 2,
    "name": "The Suites - ICD Brookfield Place",
    "badge": null,
    "rating": null,
    "area": "ICD Brookfield Place",
    "location": "ICD Brookfield Place, Al Mustaqbal Street, DIFC",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/difc/the-suites-icd-brookfield-place/1.webp",
      "/images/difc/the-suites-icd-brookfield-place/2.webp",
      "/images/difc/the-suites-icd-brookfield-place/3.webp",
      "/images/difc/the-suites-icd-brookfield-place/4.webp",
      "/images/difc/the-suites-icd-brookfield-place/5.webp",
      "/images/difc/the-suites-icd-brookfield-place/6.webp"
    ],
    "source": "https://icdbrookfieldplace.com/the-suites/"
  },
  {
    "id": 3,
    "name": "Servcorp - Emirates Towers",
    "badge": null,
    "rating": null,
    "area": "Emirates Towers (near DIFC)",
    "location": "Levels 41 & 42, Emirates Towers, Sheikh Zayed Road",
    "price": "AED 890",
    "period": "/ Month",
    "priceFormatted": "AED 890 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/difc/servcorp-emirates-towers/1.webp",
      "/images/difc/servcorp-emirates-towers/2.webp",
      "/images/difc/servcorp-emirates-towers/3.webp",
      "/images/difc/servcorp-emirates-towers/4.webp",
      "/images/difc/servcorp-emirates-towers/5.webp",
      "/images/difc/servcorp-emirates-towers/6.webp"
    ],
    "source": "https://www.servcorp.ae/en/coworking/locations/dubai/emirates-towers/"
  },
  {
    "id": 4,
    "name": "Calyp - Latifa Towers",
    "badge": null,
    "rating": null,
    "area": "Latifa Towers (near DIFC)",
    "location": "Level 17, Latifa Towers, Sheikh Zayed Road",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/difc/calyp-latifa-towers/1.webp",
      "/images/difc/calyp-latifa-towers/2.webp",
      "/images/difc/calyp-latifa-towers/3.webp",
      "/images/difc/calyp-latifa-towers/4.webp",
      "/images/difc/calyp-latifa-towers/5.webp",
      "/images/difc/calyp-latifa-towers/6.webp"
    ],
    "source": "https://calyp.ae/locations"
  }
];

export const moreDifcOfficeCards = [];

export const finalDifcOfficeCards = [
  {
    "id": 5,
    "name": "Dunkin' - DIFC",
    "badge": null,
    "rating": 4.6,
    "area": "Other DIFC",
    "location": "Sky Towers, DIFC",
    "price": "AED 15",
    "period": "/ Day",
    "priceFormatted": "AED 15 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/difc/dunkin-difc/1.webp",
      "/images/difc/dunkin-difc/2.webp",
      "/images/difc/dunkin-difc/3.webp",
      "/images/difc/dunkin-difc/4.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/dunkin-difc/cowork"
  },
  {
    "id": 6,
    "name": "Common Grounds - DIFC",
    "badge": null,
    "rating": 4.8,
    "area": "Gate District",
    "location": "Gate Building 5, DIFC",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/difc/common-grounds-difc/1.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/common-grounds-difc/cowork"
  },
  {
    "id": 7,
    "name": "Ideaspace Business Center",
    "badge": null,
    "rating": null,
    "area": "Trade Centre (near DIFC)",
    "location": "5th Floor, Millennium Executive Tower, Sheikh Zayed Road",
    "price": "AED 210",
    "period": "/ Day",
    "priceFormatted": "AED 210 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/difc/ideaspace-business-center/1.webp",
      "/images/difc/ideaspace-business-center/2.webp",
      "/images/difc/ideaspace-business-center/3.webp",
      "/images/difc/ideaspace-business-center/4.webp",
      "/images/difc/ideaspace-business-center/5.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/ideaspace-business-center"
  },
  {
    "id": 8,
    "name": "Charlie Lane - Staybridge Suites",
    "badge": null,
    "rating": 4.9,
    "area": "Financial Centre (near DIFC)",
    "location": "Staybridge Suites Financial Centre, Sheikh Zayed Road",
    "price": "AED 20",
    "period": "/ Day",
    "priceFormatted": "AED 20 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/difc/charlie-lane-staybridge-suites/1.webp",
      "/images/difc/charlie-lane-staybridge-suites/2.webp",
      "/images/difc/charlie-lane-staybridge-suites/3.webp",
      "/images/difc/charlie-lane-staybridge-suites/4.webp",
      "/images/difc/charlie-lane-staybridge-suites/5.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/charlie-lane-financial-centre/cowork"
  }
];

export const featuredDifcOfficeCards = [
  {
    "id": 9,
    "name": "Peet's Coffee - DIFC",
    "badge": null,
    "rating": null,
    "area": "Other DIFC",
    "location": "DIFC",
    "price": "AED 25",
    "period": "/ Day",
    "priceFormatted": "AED 25 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/difc/peet-s-coffee-difc/1.webp",
      "/images/difc/peet-s-coffee-difc/2.webp",
      "/images/difc/peet-s-coffee-difc/3.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/peets-coffee-difc/cowork"
  },
  {
    "id": 10,
    "name": "Czar - Latifa Towers",
    "badge": null,
    "rating": null,
    "area": "Latifa Towers (near DIFC)",
    "location": "Level 6, Latifa Towers, Sheikh Zayed Road",
    "price": "AED 100",
    "period": "/ Day",
    "priceFormatted": "AED 100 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/difc/czar-latifa-towers/1.webp"
    ],
    "source": "https://www.deskimo.com/united-arab-emirates/location/latifa-towers-level-6"
  },
  {
    "id": 11,
    "name": "3S Biz City Business Center",
    "badge": null,
    "rating": null,
    "area": "Trade Centre (near DIFC)",
    "location": "Offices 1402-1403, City Tower 2, Sheikh Zayed Road",
    "price": "AED 105",
    "period": "/ Hour",
    "priceFormatted": "AED 105 / Hour",
    "ctaText": "Get Quote",
    "images": [
      "/images/difc/3s-biz-city-business-center/1.webp",
      "/images/difc/3s-biz-city-business-center/2.webp",
      "/images/difc/3s-biz-city-business-center/3.webp",
      "/images/difc/3s-biz-city-business-center/4.webp",
      "/images/difc/3s-biz-city-business-center/5.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/3s-biz-city-business-center"
  }
];

export const allDifcOfficeCards = [
  ...difcOfficeCards,
  ...moreDifcOfficeCards,
  ...finalDifcOfficeCards,
  ...featuredDifcOfficeCards,
];

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with DubaiCoworking',
  subtitle: 'Explore flexible coworking solutions, premium amenities and prime locations in and around DIFC',
  ctaText: 'Enquire Now',
  bgImage: perfectBannerImage,
};

export const customizedOfficeBanner = {
  title: 'Customized Office Solutions for Your Team',
  features: [
    { id: 1, text: 'Private offices for any team size' },
    { id: 2, text: 'Ejari and virtual office options' },
    { id: 3, text: 'Flexible monthly and yearly terms' },
    { id: 4, text: 'Zero brokerage' },
  ],
  ctaText: 'Get a Free Quote',
  bgImage: customBannerImage,
};

export const stillNotFindingBanner = {
  title: 'Still not able to find a coworking space?',
  subtitle: 'Tell us your budget, team size and preferred building, and we will shortlist options for you.',
  ctaText: 'Talk to Our Expert',
  bgImage: helpBannerImage,
};

export const topDifcCoworkingLocations = [
  {
    "id": 1,
    "name": "Gate District",
    "ctaText": "View 2 spaces",
    "image": "/images/difc/difc-innovation-hub-coworking/2.webp"
  },
  {
    "id": 2,
    "name": "ICD Brookfield Place",
    "ctaText": "View 1 space",
    "image": "/images/difc/the-suites-icd-brookfield-place/1.webp"
  },
  {
    "id": 3,
    "name": "Other DIFC",
    "ctaText": "View 2 spaces",
    "image": "/images/difc/dunkin-difc/1.webp"
  },
  {
    "id": 4,
    "name": "Emirates Towers (near DIFC)",
    "ctaText": "View 1 space",
    "image": "/images/difc/servcorp-emirates-towers/1.webp"
  },
  {
    "id": 5,
    "name": "Latifa Towers (near DIFC)",
    "ctaText": "View 2 spaces",
    "image": "/images/difc/calyp-latifa-towers/1.webp"
  },
  {
    "id": 6,
    "name": "Trade Centre (near DIFC)",
    "ctaText": "View 2 spaces",
    "image": "/images/difc/ideaspace-business-center/1.webp"
  },
  {
    "id": 7,
    "name": "Financial Centre (near DIFC)",
    "ctaText": "View 1 space",
    "image": "/images/difc/charlie-lane-staybridge-suites/1.webp"
  }
];
