/**
 * Bur Dubai Coworking Spaces data & sub-area filters.
 *
 * Compiled on 9 December 2026 from public listings (letswork.io, hotdesk.com).
 * Each card keeps its `source` URL so it can be re-checked.
 *
 * - price/period: a starting price published on the source, in its published unit (Day or Month).
 *   Letswork prices are the venue's day pass; Hotdesk prices are the venue's own desk listing (Corporate Business Hub
 *   Oud Metha lists a monthly private office; Business Hub a daily coworking desk). Oud Metha and Dubai
 *   Healthcare City are grouped here as the Bur Dubai side of the creek.
 *   "On Request" when none was found. Prices may exclude VAT.
 * - rating: only where the Letswork or Hotdesk listing publishes one.
 * - images: stored locally in public/images/bur-dubai, downloaded from the listing and operator sites.
 *   They belong to those sites or operators: get permission or replace them before going live.
 */
import perfectBannerImage from '../../home/images/cityimages/form-image.jpg';
import customBannerImage from '../../sections/virtual-office-bg.jpg';
import helpBannerImage from '../../home/images/cityimages/bur-dubai.jpg';

export const burDubaiNeighborhoods = [
  "Burjuman, Karama & Mankhool",
  "Oud Metha & Healthcare City",
  "Al Jaddaf & Port Rashid"
];

export const burDubaiOfficeCards = [
  {
    "id": 1,
    "name": "WO-RK by The Co-Spaces - Burjuman",
    "badge": null,
    "rating": 4.8,
    "area": "Burjuman, Karama & Mankhool",
    "location": "Burjuman Metro Station, Bur Dubai",
    "price": "AED 50",
    "period": "/ Day",
    "priceFormatted": "AED 50 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/bur-dubai/wo-rk-by-the-co-spaces/1.webp",
      "/images/bur-dubai/wo-rk-by-the-co-spaces/2.webp",
      "/images/bur-dubai/wo-rk-by-the-co-spaces/3.webp",
      "/images/bur-dubai/wo-rk-by-the-co-spaces/4.webp",
      "/images/bur-dubai/wo-rk-by-the-co-spaces/5.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/wo-rk-by-the-co-spaces/cowork"
  },
  {
    "id": 2,
    "name": "Rove Healthcare City",
    "badge": null,
    "rating": 4.9,
    "area": "Oud Metha & Healthcare City",
    "location": "19th Street, Oud Metha",
    "price": "AED 30",
    "period": "/ Day",
    "priceFormatted": "AED 30 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/bur-dubai/rove-healthcare-city/1.webp",
      "/images/bur-dubai/rove-healthcare-city/2.webp",
      "/images/bur-dubai/rove-healthcare-city/3.webp",
      "/images/bur-dubai/rove-healthcare-city/4.webp",
      "/images/bur-dubai/rove-healthcare-city/5.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/rove-healthcare-city/cowork"
  },
  {
    "id": 3,
    "name": "Ink Hotel - Al Jaddaf Waterfront",
    "badge": null,
    "rating": 4.8,
    "area": "Al Jaddaf & Port Rashid",
    "location": "Building 20, Al Jaddaf Waterfront",
    "price": "AED 35",
    "period": "/ Day",
    "priceFormatted": "AED 35 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/bur-dubai/ink-hotel/1.webp",
      "/images/bur-dubai/ink-hotel/2.webp",
      "/images/bur-dubai/ink-hotel/3.webp",
      "/images/bur-dubai/ink-hotel/4.webp",
      "/images/bur-dubai/ink-hotel/5.webp",
      "/images/bur-dubai/ink-hotel/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/ink-hotel/cowork"
  },
  {
    "id": 4,
    "name": "IDS Business Center - Al Karama",
    "badge": null,
    "rating": 4.8,
    "area": "Burjuman, Karama & Mankhool",
    "location": "Al Karama, Bur Dubai",
    "price": "AED 75",
    "period": "/ Day",
    "priceFormatted": "AED 75 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/bur-dubai/ids-business-center/1.webp",
      "/images/bur-dubai/ids-business-center/2.webp",
      "/images/bur-dubai/ids-business-center/3.webp",
      "/images/bur-dubai/ids-business-center/4.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/ids-business-center/cowork"
  },
  {
    "id": 5,
    "name": "Novotel Bur Dubai",
    "badge": null,
    "rating": 4.8,
    "area": "Oud Metha & Healthcare City",
    "location": "Novotel Bur Dubai, Umm Hurair 2, Dubai Healthcare City",
    "price": "AED 55",
    "period": "/ Day",
    "priceFormatted": "AED 55 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/bur-dubai/novotel-bur-dubai/1.webp",
      "/images/bur-dubai/novotel-bur-dubai/2.webp",
      "/images/bur-dubai/novotel-bur-dubai/3.webp",
      "/images/bur-dubai/novotel-bur-dubai/4.webp",
      "/images/bur-dubai/novotel-bur-dubai/5.webp",
      "/images/bur-dubai/novotel-bur-dubai/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/novotel-bur-dubai/cowork"
  },
  {
    "id": 6,
    "name": "Dhanguard Business Center - Al Mankhool",
    "badge": null,
    "rating": 4.6,
    "area": "Burjuman, Karama & Mankhool",
    "location": "Office 401, R308 Building, Al Mankhool",
    "price": "AED 75",
    "period": "/ Day",
    "priceFormatted": "AED 75 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/bur-dubai/dhanguard-business-center-mankhool/1.webp",
      "/images/bur-dubai/dhanguard-business-center-mankhool/2.webp",
      "/images/bur-dubai/dhanguard-business-center-mankhool/3.webp",
      "/images/bur-dubai/dhanguard-business-center-mankhool/4.webp",
      "/images/bur-dubai/dhanguard-business-center-mankhool/5.webp",
      "/images/bur-dubai/dhanguard-business-center-mankhool/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/dhanguard-business-center/cowork"
  },
  {
    "id": 7,
    "name": "Dhanguard Business Center - Healthcare City",
    "badge": null,
    "rating": 5,
    "area": "Oud Metha & Healthcare City",
    "location": "Citibank Building, Dubai Healthcare City",
    "price": "AED 75",
    "period": "/ Day",
    "priceFormatted": "AED 75 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/bur-dubai/dhanguard-business-center-oud-metha/1.webp",
      "/images/bur-dubai/dhanguard-business-center-oud-metha/2.webp",
      "/images/bur-dubai/dhanguard-business-center-oud-metha/3.webp",
      "/images/bur-dubai/dhanguard-business-center-oud-metha/4.webp",
      "/images/bur-dubai/dhanguard-business-center-oud-metha/5.webp",
      "/images/bur-dubai/dhanguard-business-center-oud-metha/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/dhanguard-business-center-oud-metha-branch/cowork"
  },
  {
    "id": 8,
    "name": "The Coffee Lab - Port Rashid",
    "badge": null,
    "rating": null,
    "area": "Al Jaddaf & Port Rashid",
    "location": "B02, Marina Views, Port Rashid",
    "price": "AED 25",
    "period": "/ Day",
    "priceFormatted": "AED 25 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/bur-dubai/the-coffee-lab-port-rashid/1.webp",
      "/images/bur-dubai/the-coffee-lab-port-rashid/2.webp",
      "/images/bur-dubai/the-coffee-lab-port-rashid/3.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/the-coffee-lab-specialty-coffee-roasters/cowork"
  }
];

export const moreBurDubaiOfficeCards = [
  {
    "id": 9,
    "name": "Dunkin' - Burjuman",
    "badge": null,
    "rating": 4.8,
    "area": "Burjuman, Karama & Mankhool",
    "location": "Level 1, Burjuman Mall",
    "price": "AED 15",
    "period": "/ Day",
    "priceFormatted": "AED 15 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/bur-dubai/dunkin-burjuman/1.webp",
      "/images/bur-dubai/dunkin-burjuman/2.webp",
      "/images/bur-dubai/dunkin-burjuman/3.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/dunkin-burjuman/cowork"
  },
  {
    "id": 10,
    "name": "ZtartUp - Dubai Healthcare City",
    "badge": null,
    "rating": 4,
    "area": "Oud Metha & Healthcare City",
    "location": "Wafi Residence Office LHEU, Al Razi Street, Dubai Healthcare City",
    "price": "AED 30",
    "period": "/ Day",
    "priceFormatted": "AED 30 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/bur-dubai/ztartup/1.webp",
      "/images/bur-dubai/ztartup/2.webp",
      "/images/bur-dubai/ztartup/3.webp",
      "/images/bur-dubai/ztartup/4.webp",
      "/images/bur-dubai/ztartup/5.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/ztartup/cowork"
  },
  {
    "id": 11,
    "name": "Business Hub - Oud Metha",
    "badge": null,
    "rating": null,
    "area": "Oud Metha & Healthcare City",
    "location": "Spectrum Building, Sheikh Zayed Road, Block A, First Floor, Oud Metha",
    "price": "AED 100",
    "period": "/ Day",
    "priceFormatted": "AED 100 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/bur-dubai/business-hub-oud-metha/1.webp",
      "/images/bur-dubai/business-hub-oud-metha/2.webp",
      "/images/bur-dubai/business-hub-oud-metha/3.webp",
      "/images/bur-dubai/business-hub-oud-metha/4.webp",
      "/images/bur-dubai/business-hub-oud-metha/5.webp",
      "/images/bur-dubai/business-hub-oud-metha/6.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/business-hub"
  },
  {
    "id": 12,
    "name": "Trouvaille - Al Jaddaf",
    "badge": null,
    "rating": null,
    "area": "Al Jaddaf & Port Rashid",
    "location": "Khansaheb Residence, Al Jaddaf",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/bur-dubai/trouvaille-al-jaddaf/1.webp",
      "/images/bur-dubai/trouvaille-al-jaddaf/2.webp",
      "/images/bur-dubai/trouvaille-al-jaddaf/3.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/trouvaille-restaurant-al-jaddaf/cowork"
  },
  {
    "id": 13,
    "name": "Corporate Business Hub - Oud Metha",
    "badge": null,
    "rating": null,
    "area": "Oud Metha & Healthcare City",
    "location": "Al Nasr Plaza, Oud Metha Street, Oud Metha",
    "price": "AED 5,775",
    "period": "/ Month",
    "priceFormatted": "AED 5,775 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/bur-dubai/corporate-business-hub-oud-metha/1.webp",
      "/images/bur-dubai/corporate-business-hub-oud-metha/2.webp",
      "/images/bur-dubai/corporate-business-hub-oud-metha/3.webp",
      "/images/bur-dubai/corporate-business-hub-oud-metha/4.webp",
      "/images/bur-dubai/corporate-business-hub-oud-metha/5.webp",
      "/images/bur-dubai/corporate-business-hub-oud-metha/6.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/corporate-business-hub-oud-metha-branch"
  }
];

export const finalBurDubaiOfficeCards = [];

export const featuredBurDubaiOfficeCards = [];

export const allBurDubaiOfficeCards = [
  ...burDubaiOfficeCards,
  ...moreBurDubaiOfficeCards,
  ...finalBurDubaiOfficeCards,
  ...featuredBurDubaiOfficeCards,
];

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with DubaiCoworking',
  subtitle: 'Explore flexible coworking solutions, premium amenities and prime locations across Bur Dubai',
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

export const topBurDubaiCoworkingLocations = [
  {
    "id": 1,
    "name": "Burjuman, Karama & Mankhool",
    "ctaText": "View 4 spaces",
    "image": "/images/bur-dubai/wo-rk-by-the-co-spaces/1.webp"
  },
  {
    "id": 2,
    "name": "Oud Metha & Healthcare City",
    "ctaText": "View 6 spaces",
    "image": "/images/bur-dubai/rove-healthcare-city/1.webp"
  },
  {
    "id": 3,
    "name": "Al Jaddaf & Port Rashid",
    "ctaText": "View 3 spaces",
    "image": "/images/bur-dubai/ink-hotel/1.webp"
  }
];
