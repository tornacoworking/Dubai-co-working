/**
 * Sheikh Zayed Road Coworking Spaces data & sub-area filters.
 *
 * Compiled on 8 December 2026 from public listings (letswork.io, hotdesk.com, workin.space).
 * Each card keeps its `source` URL so it can be re-checked. Spaces already shown on the Downtown, DIFC and
 * Business Bay pages (Burj Gate, Emirates Towers, Latifa Towers, Single Business Tower...) are not repeated here.
 *
 * - price/period: a starting price published on the source, in its published unit (Day, Month or Year).
 *   Workin.space prices are the "coworking desk, per person" monthly rate; Hotdesk prices are the venue's
 *   own desk listing (A B C H Business Center publishes only a yearly private office price; iSpace a monthly
 *   dedicated desk). "On Request" when none was found. Prices may exclude VAT.
 * - rating: only where the Letswork or Hotdesk listing publishes one.
 * - images: stored locally in public/images/sheikh-zayed-road, downloaded from the listing and operator sites.
 *   They belong to those sites or operators: get permission or replace them before going live.
 */
import perfectBannerImage from '../../home/images/cityimages/form-image.jpg';
import customBannerImage from '../../sections/virtual-office-bg.jpg';
import helpBannerImage from '../../home/images/cityimages/sheikh-zayed-road.jpg';

export const sheikhZayedRoadNeighborhoods = [
  "Trade Centre & DWTC",
  "One Central",
  "Trade Centre 1 Towers",
  "Al Wasl & Al Quoz"
];

export const sheikhZayedRoadOfficeCards = [
  {
    "id": 1,
    "name": "Regus - DWTC District",
    "badge": null,
    "rating": null,
    "area": "Trade Centre & DWTC",
    "location": "Level 1, C1 Building, Central One District, Dubai World Trade Centre",
    "price": "AED 1,775",
    "period": "/ Month",
    "priceFormatted": "AED 1,775 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/sheikh-zayed-road/regus-dwtc-district/1.webp",
      "/images/sheikh-zayed-road/regus-dwtc-district/2.webp",
      "/images/sheikh-zayed-road/regus-dwtc-district/3.webp",
      "/images/sheikh-zayed-road/regus-dwtc-district/4.webp",
      "/images/sheikh-zayed-road/regus-dwtc-district/5.webp",
      "/images/sheikh-zayed-road/regus-dwtc-district/6.webp"
    ],
    "source": "https://workin.space/en/united-arab-emirates/dubai/regus-dubai-dwtc-district"
  },
  {
    "id": 2,
    "name": "WeWork - One Central",
    "badge": null,
    "rating": null,
    "area": "One Central",
    "location": "8th & 9th Floor, The Offices 4, One Central, DWTC",
    "price": "AED 1,450",
    "period": "/ Month",
    "priceFormatted": "AED 1,450 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/sheikh-zayed-road/wework-one-central/1.webp",
      "/images/sheikh-zayed-road/wework-one-central/2.webp",
      "/images/sheikh-zayed-road/wework-one-central/3.webp",
      "/images/sheikh-zayed-road/wework-one-central/4.webp",
      "/images/sheikh-zayed-road/wework-one-central/5.webp",
      "/images/sheikh-zayed-road/wework-one-central/6.webp"
    ],
    "source": "https://workin.space/en/united-arab-emirates/dubai/wework-one-central"
  },
  {
    "id": 3,
    "name": "UNBOX - API World Tower",
    "badge": null,
    "rating": 4.9,
    "area": "Trade Centre 1 Towers",
    "location": "Level G, API World Tower, Sheikh Zayed Road",
    "price": "AED 150",
    "period": "/ Day",
    "priceFormatted": "AED 150 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/sheikh-zayed-road/unbox-api-world-tower/1.webp",
      "/images/sheikh-zayed-road/unbox-api-world-tower/2.webp",
      "/images/sheikh-zayed-road/unbox-api-world-tower/3.webp",
      "/images/sheikh-zayed-road/unbox-api-world-tower/4.webp",
      "/images/sheikh-zayed-road/unbox-api-world-tower/5.webp",
      "/images/sheikh-zayed-road/unbox-api-world-tower/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/unbox-1/cowork"
  },
  {
    "id": 4,
    "name": "Hotdesk HQ - One Central",
    "badge": null,
    "rating": 5,
    "area": "One Central",
    "location": "1st Floor, The Offices 4, One Central, Trade Centre Street",
    "price": "AED 150",
    "period": "/ Day",
    "priceFormatted": "AED 150 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/sheikh-zayed-road/hotdesk-hq-one-central/1.webp",
      "/images/sheikh-zayed-road/hotdesk-hq-one-central/2.webp",
      "/images/sheikh-zayed-road/hotdesk-hq-one-central/3.webp",
      "/images/sheikh-zayed-road/hotdesk-hq-one-central/4.webp",
      "/images/sheikh-zayed-road/hotdesk-hq-one-central/5.webp",
      "/images/sheikh-zayed-road/hotdesk-hq-one-central/6.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/hotdesk-hq"
  },
  {
    "id": 5,
    "name": "HQ - Sheikh Rashid Tower",
    "badge": null,
    "rating": null,
    "area": "Trade Centre & DWTC",
    "location": "8th Floor, Sheikh Rashid Tower, Trade Centre 2, Sheikh Zayed Road",
    "price": "AED 1,639",
    "period": "/ Month",
    "priceFormatted": "AED 1,639 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/sheikh-zayed-road/hq-sheikh-rashid-tower/1.webp",
      "/images/sheikh-zayed-road/hq-sheikh-rashid-tower/2.webp",
      "/images/sheikh-zayed-road/hq-sheikh-rashid-tower/3.webp",
      "/images/sheikh-zayed-road/hq-sheikh-rashid-tower/4.webp",
      "/images/sheikh-zayed-road/hq-sheikh-rashid-tower/5.webp",
      "/images/sheikh-zayed-road/hq-sheikh-rashid-tower/6.webp"
    ],
    "source": "https://workin.space/en/united-arab-emirates/dubai/hq-sheikh-rashid-tower"
  },
  {
    "id": 6,
    "name": "Sentinel Business Centres",
    "badge": null,
    "rating": null,
    "area": "Trade Centre 1 Towers",
    "location": "25th Floor, H Hotel Office Tower, Trade Centre 1, Sheikh Zayed Road",
    "price": "AED 210",
    "period": "/ Day",
    "priceFormatted": "AED 210 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/sheikh-zayed-road/sentinel-business-centres/1.webp",
      "/images/sheikh-zayed-road/sentinel-business-centres/2.webp",
      "/images/sheikh-zayed-road/sentinel-business-centres/3.webp",
      "/images/sheikh-zayed-road/sentinel-business-centres/4.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/sentinel-business-centres"
  },
  {
    "id": 7,
    "name": "Sheraton Grand Hotel",
    "badge": null,
    "rating": 4.7,
    "area": "Trade Centre 1 Towers",
    "location": "Sheraton Grand Hotel, Sheikh Zayed Road, Trade Centre",
    "price": "AED 25",
    "period": "/ Day",
    "priceFormatted": "AED 25 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/sheikh-zayed-road/sheraton-grand-hotel/1.webp",
      "/images/sheikh-zayed-road/sheraton-grand-hotel/2.webp",
      "/images/sheikh-zayed-road/sheraton-grand-hotel/3.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/sheraton-grand-hotel/cowork"
  },
  {
    "id": 8,
    "name": "Dunkin' - Lamtara",
    "badge": null,
    "rating": 5,
    "area": "Al Wasl & Al Quoz",
    "location": "206 Sheikh Zayed Road, Al Wasl",
    "price": "AED 15",
    "period": "/ Day",
    "priceFormatted": "AED 15 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/sheikh-zayed-road/dunkin-lamtara/1.webp",
      "/images/sheikh-zayed-road/dunkin-lamtara/2.webp",
      "/images/sheikh-zayed-road/dunkin-lamtara/3.webp",
      "/images/sheikh-zayed-road/dunkin-lamtara/4.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/dunkin-lamtara/cowork"
  }
];

export const moreSheikhZayedRoadOfficeCards = [
  {
    "id": 9,
    "name": "Maktabi Business Center - DWTC",
    "badge": null,
    "rating": null,
    "area": "Trade Centre & DWTC",
    "location": "18th Floor, Sheikh Rashid Tower, Trade Centre 2",
    "price": "AED 105",
    "period": "/ Day",
    "priceFormatted": "AED 105 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/sheikh-zayed-road/maktabi-business-center-dwtc/1.webp",
      "/images/sheikh-zayed-road/maktabi-business-center-dwtc/2.webp",
      "/images/sheikh-zayed-road/maktabi-business-center-dwtc/3.webp",
      "/images/sheikh-zayed-road/maktabi-business-center-dwtc/4.webp",
      "/images/sheikh-zayed-road/maktabi-business-center-dwtc/5.webp",
      "/images/sheikh-zayed-road/maktabi-business-center-dwtc/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/maktabi-business-center-dwtc/cowork"
  },
  {
    "id": 10,
    "name": "The Executive Centre - One Central",
    "badge": null,
    "rating": 5,
    "area": "One Central",
    "location": "3rd Floor, The Offices 3, One Central, DWTC",
    "price": "AED 150",
    "period": "/ Day",
    "priceFormatted": "AED 150 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/sheikh-zayed-road/the-executive-centre-one-central/1.webp",
      "/images/sheikh-zayed-road/the-executive-centre-one-central/2.webp",
      "/images/sheikh-zayed-road/the-executive-centre-one-central/3.webp",
      "/images/sheikh-zayed-road/the-executive-centre-one-central/4.webp",
      "/images/sheikh-zayed-road/the-executive-centre-one-central/5.webp",
      "/images/sheikh-zayed-road/the-executive-centre-one-central/6.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/the-executive-centre-dubai"
  },
  {
    "id": 11,
    "name": "Blackcoffee by Cafe Younes - Duja Tower",
    "badge": null,
    "rating": null,
    "area": "Trade Centre 1 Towers",
    "location": "Duja Tower, Sheikh Zayed Road, Trade Centre",
    "price": "AED 25",
    "period": "/ Day",
    "priceFormatted": "AED 25 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/sheikh-zayed-road/blackcoffee-duja-tower/1.webp",
      "/images/sheikh-zayed-road/blackcoffee-duja-tower/2.webp",
      "/images/sheikh-zayed-road/blackcoffee-duja-tower/3.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/blackcoffee-by-cafe-younes-duja-tower/cowork"
  },
  {
    "id": 12,
    "name": "Coffee Planet - Gold & Diamond Park",
    "badge": null,
    "rating": null,
    "area": "Al Wasl & Al Quoz",
    "location": "Gold & Diamond Park, 757 Sheikh Zayed Road, Al Quoz",
    "price": "AED 25",
    "period": "/ Day",
    "priceFormatted": "AED 25 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/sheikh-zayed-road/coffee-planet-gold-diamond-park/1.webp",
      "/images/sheikh-zayed-road/coffee-planet-gold-diamond-park/2.webp",
      "/images/sheikh-zayed-road/coffee-planet-gold-diamond-park/3.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/coffee-planet-gold-diamond-park/cowork"
  },
  {
    "id": 13,
    "name": "Italiacamp Dubai Hub",
    "badge": null,
    "rating": 5,
    "area": "Trade Centre & DWTC",
    "location": "Level 4, Convention Tower, Dubai World Trade Centre",
    "price": "AED 70",
    "period": "/ Day",
    "priceFormatted": "AED 70 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/sheikh-zayed-road/italiacamp-dubai-hub/1.webp",
      "/images/sheikh-zayed-road/italiacamp-dubai-hub/2.webp",
      "/images/sheikh-zayed-road/italiacamp-dubai-hub/3.webp",
      "/images/sheikh-zayed-road/italiacamp-dubai-hub/4.webp",
      "/images/sheikh-zayed-road/italiacamp-dubai-hub/5.webp",
      "/images/sheikh-zayed-road/italiacamp-dubai-hub/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/italiacamp-dubai-hub/cowork"
  },
  {
    "id": 14,
    "name": "iSpace - One Central",
    "badge": null,
    "rating": null,
    "area": "One Central",
    "location": "Level 3, The Offices 2, One Central, DWTC",
    "price": "AED 1,800",
    "period": "/ Month",
    "priceFormatted": "AED 1,800 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/sheikh-zayed-road/ispace-dwtc/1.webp",
      "/images/sheikh-zayed-road/ispace-dwtc/2.webp",
      "/images/sheikh-zayed-road/ispace-dwtc/3.webp",
      "/images/sheikh-zayed-road/ispace-dwtc/4.webp",
      "/images/sheikh-zayed-road/ispace-dwtc/5.webp",
      "/images/sheikh-zayed-road/ispace-dwtc/6.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/ispace"
  },
  {
    "id": 15,
    "name": "A B C H Business Center - H Hotel",
    "badge": null,
    "rating": null,
    "area": "Trade Centre 1 Towers",
    "location": "14th Floor, H Hotel, Sheikh Zayed Road, Trade Centre 1",
    "price": "AED 66,650",
    "period": "/ Year",
    "priceFormatted": "AED 66,650 / Year",
    "ctaText": "Get Quote",
    "images": [
      "/images/sheikh-zayed-road/abch-business-center-h-hotel/1.webp",
      "/images/sheikh-zayed-road/abch-business-center-h-hotel/2.webp",
      "/images/sheikh-zayed-road/abch-business-center-h-hotel/3.webp",
      "/images/sheikh-zayed-road/abch-business-center-h-hotel/4.webp",
      "/images/sheikh-zayed-road/abch-business-center-h-hotel/5.webp",
      "/images/sheikh-zayed-road/abch-business-center-h-hotel/6.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/a-b-c-h-business-center"
  },
  {
    "id": 16,
    "name": "Tomserg",
    "badge": null,
    "rating": null,
    "area": "Al Wasl & Al Quoz",
    "location": "15A Street, off Sheikh Zayed Road, Al Quoz",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/sheikh-zayed-road/tomserg/1.webp",
      "/images/sheikh-zayed-road/tomserg/2.webp",
      "/images/sheikh-zayed-road/tomserg/3.webp",
      "/images/sheikh-zayed-road/tomserg/4.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/tomserg/cowork"
  }
];

export const finalSheikhZayedRoadOfficeCards = [
  {
    "id": 17,
    "name": "Zentral DWTC",
    "badge": null,
    "rating": null,
    "area": "Trade Centre & DWTC",
    "location": "Zentral, Trade Centre 2, Dubai World Trade Centre",
    "price": "AED 158",
    "period": "/ Day",
    "priceFormatted": "AED 158 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/sheikh-zayed-road/zentral-dwtc/1.webp",
      "/images/sheikh-zayed-road/zentral-dwtc/2.webp",
      "/images/sheikh-zayed-road/zentral-dwtc/3.webp",
      "/images/sheikh-zayed-road/zentral-dwtc/4.webp",
      "/images/sheikh-zayed-road/zentral-dwtc/5.webp",
      "/images/sheikh-zayed-road/zentral-dwtc/6.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/zentral-dwtc"
  },
  {
    "id": 18,
    "name": "Parlour Boutique Cafe - One Central",
    "badge": null,
    "rating": 5,
    "area": "One Central",
    "location": "One Central, Dubai World Trade Centre",
    "price": "AED 20",
    "period": "/ Day",
    "priceFormatted": "AED 20 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/sheikh-zayed-road/parlour-boutique-cafe/1.webp",
      "/images/sheikh-zayed-road/parlour-boutique-cafe/2.webp",
      "/images/sheikh-zayed-road/parlour-boutique-cafe/3.webp",
      "/images/sheikh-zayed-road/parlour-boutique-cafe/4.webp",
      "/images/sheikh-zayed-road/parlour-boutique-cafe/5.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/parlour-boutique-cafe/cowork"
  }
];

export const featuredSheikhZayedRoadOfficeCards = [];

export const allSheikhZayedRoadOfficeCards = [
  ...sheikhZayedRoadOfficeCards,
  ...moreSheikhZayedRoadOfficeCards,
  ...finalSheikhZayedRoadOfficeCards,
  ...featuredSheikhZayedRoadOfficeCards,
];

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with DubaiCoworking',
  subtitle: 'Explore flexible coworking solutions, premium amenities and prime locations across Sheikh Zayed Road',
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

export const topSheikhZayedRoadCoworkingLocations = [
  {
    "id": 1,
    "name": "Trade Centre & DWTC",
    "ctaText": "View 5 spaces",
    "image": "/images/sheikh-zayed-road/regus-dwtc-district/1.webp"
  },
  {
    "id": 2,
    "name": "One Central",
    "ctaText": "View 5 spaces",
    "image": "/images/sheikh-zayed-road/wework-one-central/1.webp"
  },
  {
    "id": 3,
    "name": "Trade Centre 1 Towers",
    "ctaText": "View 5 spaces",
    "image": "/images/sheikh-zayed-road/unbox-api-world-tower/1.webp"
  },
  {
    "id": 4,
    "name": "Al Wasl & Al Quoz",
    "ctaText": "View 3 spaces",
    "image": "/images/sheikh-zayed-road/dunkin-lamtara/1.webp"
  }
];
