/**
 * Al Barsha Coworking Spaces data & sub-area filters.
 *
 * Compiled on 9 December 2026 from public listings (letswork.io, hotdesk.com).
 * Each card keeps its `source` URL so it can be re-checked.
 *
 * - price/period: a starting price published on the source, in its published unit (Day or Month).
 *   Letswork prices are the venue's day pass; Hotdesk prices are the venue's own desk listing (Dhanguard: daily desk space;
 *   Hoomanix: monthly hot desk). Barsha Heights (TECOM) and the Mall of the Emirates / Science Park side are
 *   grouped here as part of Al Barsha. Spaces on the Internet City and Media City pages are not repeated.
 *   "On Request" when none was found. Prices may exclude VAT.
 * - rating: only where the Letswork or Hotdesk listing publishes one.
 * - images: stored locally in public/images/al-barsha, downloaded from the listing and operator sites.
 *   They belong to those sites or operators: get permission or replace them before going live.
 */
import perfectBannerImage from '../../home/images/cityimages/form-image.jpg';
import customBannerImage from '../../sections/virtual-office-bg.jpg';
import helpBannerImage from '../../home/images/cityimages/al-barsha.jpg';

export const alBarshaNeighborhoods = [
  "Al Barsha 1, 2 & 3",
  "Barsha Heights (TECOM)",
  "Mall of the Emirates & Science Park"
];

export const alBarshaOfficeCards = [
  {
    "id": 1,
    "name": "UNBOX - API Trio Tower",
    "badge": null,
    "rating": 4.6,
    "area": "Al Barsha 1, 2 & 3",
    "location": "37th & 38th Floor, API Trio Tower, Al Barsha 1",
    "price": "AED 150",
    "period": "/ Day",
    "priceFormatted": "AED 150 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/al-barsha/unbox-api-trio-tower/1.webp",
      "/images/al-barsha/unbox-api-trio-tower/2.webp",
      "/images/al-barsha/unbox-api-trio-tower/3.webp",
      "/images/al-barsha/unbox-api-trio-tower/4.webp",
      "/images/al-barsha/unbox-api-trio-tower/5.webp",
      "/images/al-barsha/unbox-api-trio-tower/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/unbox-api-trio-tower/cowork"
  },
  {
    "id": 2,
    "name": "Innov8 Space - I-Rise Tower",
    "badge": null,
    "rating": 4.6,
    "area": "Barsha Heights (TECOM)",
    "location": "Level 12, I-Rise Tower, Barsha Heights",
    "price": "AED 65",
    "period": "/ Day",
    "priceFormatted": "AED 65 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/al-barsha/innov8-space/1.webp",
      "/images/al-barsha/innov8-space/2.webp",
      "/images/al-barsha/innov8-space/3.webp",
      "/images/al-barsha/innov8-space/4.webp",
      "/images/al-barsha/innov8-space/5.webp",
      "/images/al-barsha/innov8-space/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/innov8-space/cowork"
  },
  {
    "id": 3,
    "name": "Sheraton Mall of the Emirates",
    "badge": null,
    "rating": 4.8,
    "area": "Mall of the Emirates & Science Park",
    "location": "Sheraton Mall of the Emirates Hotel, Al Barsha 1",
    "price": "AED 20",
    "period": "/ Day",
    "priceFormatted": "AED 20 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/al-barsha/sheraton-mall-of-the-emirates/1.webp",
      "/images/al-barsha/sheraton-mall-of-the-emirates/2.webp",
      "/images/al-barsha/sheraton-mall-of-the-emirates/3.webp",
      "/images/al-barsha/sheraton-mall-of-the-emirates/4.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/sheraton-mall-of-the-emirates/cowork"
  },
  {
    "id": 4,
    "name": "The PLACE Business Center - B1 Mall",
    "badge": null,
    "rating": null,
    "area": "Al Barsha 1, 2 & 3",
    "location": "B1 Mall, Al Barsha 1",
    "price": "AED 50",
    "period": "/ Day",
    "priceFormatted": "AED 50 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/al-barsha/the-place-b1-mall/1.webp",
      "/images/al-barsha/the-place-b1-mall/2.webp",
      "/images/al-barsha/the-place-b1-mall/3.webp",
      "/images/al-barsha/the-place-b1-mall/4.webp",
      "/images/al-barsha/the-place-b1-mall/5.webp",
      "/images/al-barsha/the-place-b1-mall/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/the-place-b1-mall-al-barsha-first/cowork"
  },
  {
    "id": 5,
    "name": "OneSpace - I-Rise Tower",
    "badge": null,
    "rating": 4.8,
    "area": "Barsha Heights (TECOM)",
    "location": "29th Floor, I-Rise Tower, Barsha Heights",
    "price": "AED 50",
    "period": "/ Day",
    "priceFormatted": "AED 50 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/al-barsha/onespace-barsha-heights/1.webp",
      "/images/al-barsha/onespace-barsha-heights/2.webp",
      "/images/al-barsha/onespace-barsha-heights/3.webp",
      "/images/al-barsha/onespace-barsha-heights/4.webp",
      "/images/al-barsha/onespace-barsha-heights/5.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/onespace-barsha-heights/cowork"
  },
  {
    "id": 6,
    "name": "Work From Park - Barsha Pond Park",
    "badge": null,
    "rating": 4.8,
    "area": "Mall of the Emirates & Science Park",
    "location": "Barsha Pond Park, Al Barsha",
    "price": "AED 50",
    "period": "/ Day",
    "priceFormatted": "AED 50 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/al-barsha/work-from-park/1.webp",
      "/images/al-barsha/work-from-park/2.webp",
      "/images/al-barsha/work-from-park/3.webp",
      "/images/al-barsha/work-from-park/4.webp",
      "/images/al-barsha/work-from-park/5.webp",
      "/images/al-barsha/work-from-park/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/work-from-park/cowork"
  },
  {
    "id": 7,
    "name": "NAS House - Al Barsha 1",
    "badge": null,
    "rating": 4.6,
    "area": "Al Barsha 1, 2 & 3",
    "location": "29th Street, Al Barsha 1",
    "price": "AED 75",
    "period": "/ Day",
    "priceFormatted": "AED 75 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/al-barsha/nas-house/1.webp",
      "/images/al-barsha/nas-house/2.webp",
      "/images/al-barsha/nas-house/3.webp",
      "/images/al-barsha/nas-house/4.webp",
      "/images/al-barsha/nas-house/5.webp",
      "/images/al-barsha/nas-house/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/nas-house/cowork"
  },
  {
    "id": 8,
    "name": "Jobetter - The One Tower",
    "badge": null,
    "rating": 4.6,
    "area": "Barsha Heights (TECOM)",
    "location": "45th Floor, The One Tower, Barsha Heights",
    "price": "AED 40",
    "period": "/ Day",
    "priceFormatted": "AED 40 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/al-barsha/jobetter-barsha-heights/1.webp",
      "/images/al-barsha/jobetter-barsha-heights/2.webp",
      "/images/al-barsha/jobetter-barsha-heights/3.webp",
      "/images/al-barsha/jobetter-barsha-heights/4.webp",
      "/images/al-barsha/jobetter-barsha-heights/5.webp",
      "/images/al-barsha/jobetter-barsha-heights/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/jobetter-barsha-heights/cowork"
  }
];

export const moreAlBarshaOfficeCards = [
  {
    "id": 9,
    "name": "Roasters Cafe - Dubai Science Park",
    "badge": null,
    "rating": 4.5,
    "area": "Mall of the Emirates & Science Park",
    "location": "Dubai Science Park, Al Barsha South Second",
    "price": "AED 25",
    "period": "/ Day",
    "priceFormatted": "AED 25 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/al-barsha/roasters-cafe-science-park/1.webp",
      "/images/al-barsha/roasters-cafe-science-park/2.webp",
      "/images/al-barsha/roasters-cafe-science-park/3.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/roasters-cafe-dubai-science-park-1/cowork"
  },
  {
    "id": 10,
    "name": "Ostro - Barsha Heights",
    "badge": null,
    "rating": 4.7,
    "area": "Barsha Heights (TECOM)",
    "location": "Barsha Heights (TECOM)",
    "price": "AED 30",
    "period": "/ Day",
    "priceFormatted": "AED 30 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/al-barsha/ostro/1.webp",
      "/images/al-barsha/ostro/2.webp",
      "/images/al-barsha/ostro/3.webp",
      "/images/al-barsha/ostro/4.webp",
      "/images/al-barsha/ostro/5.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/ostro/cowork"
  },
  {
    "id": 11,
    "name": "Artisan Bakers - Art of Living Mall",
    "badge": null,
    "rating": null,
    "area": "Al Barsha 1, 2 & 3",
    "location": "Art of Living Mall, Al Barsha 2",
    "price": "AED 25",
    "period": "/ Day",
    "priceFormatted": "AED 25 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/al-barsha/artisan-bakers-art-of-living-mall/1.webp",
      "/images/al-barsha/artisan-bakers-art-of-living-mall/2.webp",
      "/images/al-barsha/artisan-bakers-art-of-living-mall/3.webp",
      "/images/al-barsha/artisan-bakers-art-of-living-mall/4.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/artisan-bakers-art-of-living-mall/cowork"
  },
  {
    "id": 12,
    "name": "Brambles - Citadines Barsha Heights",
    "badge": null,
    "rating": 4.7,
    "area": "Barsha Heights (TECOM)",
    "location": "Citadines Hotel, Barsha Heights",
    "price": "AED 25",
    "period": "/ Day",
    "priceFormatted": "AED 25 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/al-barsha/brambles/1.webp",
      "/images/al-barsha/brambles/2.webp",
      "/images/al-barsha/brambles/3.webp",
      "/images/al-barsha/brambles/4.webp",
      "/images/al-barsha/brambles/5.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/brambles/cowork"
  },
  {
    "id": 13,
    "name": "RSO Workplace - Cayan Business Center",
    "badge": null,
    "rating": 2.5,
    "area": "Barsha Heights (TECOM)",
    "location": "12th Floor, Cayan Business Center, Barsha Heights",
    "price": "AED 80",
    "period": "/ Day",
    "priceFormatted": "AED 80 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/al-barsha/rso-workplace-barsha-heights/1.webp",
      "/images/al-barsha/rso-workplace-barsha-heights/2.webp",
      "/images/al-barsha/rso-workplace-barsha-heights/3.webp",
      "/images/al-barsha/rso-workplace-barsha-heights/4.webp",
      "/images/al-barsha/rso-workplace-barsha-heights/5.webp",
      "/images/al-barsha/rso-workplace-barsha-heights/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/rso-workplace-barsha-heights/cowork"
  },
  {
    "id": 14,
    "name": "Artisan Bakers - Sajaya Plaza",
    "badge": null,
    "rating": null,
    "area": "Al Barsha 1, 2 & 3",
    "location": "Sajaya Plaza, Hessa Street, near ENOC, Al Barsha 3",
    "price": "AED 25",
    "period": "/ Day",
    "priceFormatted": "AED 25 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/al-barsha/artisan-bakers-al-barsha/1.webp",
      "/images/al-barsha/artisan-bakers-al-barsha/2.webp",
      "/images/al-barsha/artisan-bakers-al-barsha/3.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/artisan-bakers-al-barsha/cowork"
  },
  {
    "id": 15,
    "name": "Dhanguard Business Center - Barsha Heights",
    "badge": null,
    "rating": null,
    "area": "Barsha Heights (TECOM)",
    "location": "DAMAC Executive Heights, Abdullah Omran Taryam Street, Barsha Heights",
    "price": "AED 150",
    "period": "/ Day",
    "priceFormatted": "AED 150 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/al-barsha/dhanguard-business-center-al-barsha/1.webp",
      "/images/al-barsha/dhanguard-business-center-al-barsha/2.webp",
      "/images/al-barsha/dhanguard-business-center-al-barsha/3.webp",
      "/images/al-barsha/dhanguard-business-center-al-barsha/4.webp",
      "/images/al-barsha/dhanguard-business-center-al-barsha/5.webp",
      "/images/al-barsha/dhanguard-business-center-al-barsha/6.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/dhanguard-business-center-a-al-barsha-branch"
  },
  {
    "id": 16,
    "name": "Hoomanix Business Center - The One Tower",
    "badge": null,
    "rating": null,
    "area": "Barsha Heights (TECOM)",
    "location": "31st Floor, The One Tower, Sheikh Zayed Road, Barsha Heights",
    "price": "AED 3,000",
    "period": "/ Month",
    "priceFormatted": "AED 3,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/al-barsha/hoomanix-business-center/1.webp",
      "/images/al-barsha/hoomanix-business-center/2.webp",
      "/images/al-barsha/hoomanix-business-center/3.webp",
      "/images/al-barsha/hoomanix-business-center/4.webp",
      "/images/al-barsha/hoomanix-business-center/5.webp",
      "/images/al-barsha/hoomanix-business-center/6.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/hoomanix-business-center-l-l-c"
  }
];

export const finalAlBarshaOfficeCards = [];

export const featuredAlBarshaOfficeCards = [];

export const allAlBarshaOfficeCards = [
  ...alBarshaOfficeCards,
  ...moreAlBarshaOfficeCards,
  ...finalAlBarshaOfficeCards,
  ...featuredAlBarshaOfficeCards,
];

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with DubaiCoworking',
  subtitle: 'Explore flexible coworking solutions, premium amenities and prime locations across Al Barsha',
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

export const topAlBarshaCoworkingLocations = [
  {
    "id": 1,
    "name": "Al Barsha 1, 2 & 3",
    "ctaText": "View 5 spaces",
    "image": "/images/al-barsha/unbox-api-trio-tower/1.webp"
  },
  {
    "id": 2,
    "name": "Barsha Heights (TECOM)",
    "ctaText": "View 8 spaces",
    "image": "/images/al-barsha/innov8-space/1.webp"
  },
  {
    "id": 3,
    "name": "Mall of the Emirates & Science Park",
    "ctaText": "View 3 spaces",
    "image": "/images/al-barsha/sheraton-mall-of-the-emirates/1.webp"
  }
];
