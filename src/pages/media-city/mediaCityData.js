/**
 * Dubai Media City Coworking Spaces data & sub-area filters.
 *
 * Compiled on 5 December 2026 from public listings (letswork.io, hotdesk.com, workin.space)
 * and the operator's own site (Workstation Centre).
 * Each card keeps its `source` URL so it can be re-checked.
 *
 * - price/period: a starting price published on the source, in its published unit (Day, Month or Year).
 *   "On Request" when none was found. Prices may exclude VAT. The Spaces price is the "coworking desk,
 *   per person" day rate from workin.space; the Austria Business Center price is Hotdesk's yearly "from" price.
 * - rating: only where the Letswork listing publishes one.
 * - Workstation Centre is in Al Sufouh 1, just outside the Media City free zone, next to it.
 * - images: stored in public/images/media-city, copied from the listing and operator sites.
 *   They belong to those sites or operators: get permission or replace them before going live.
 */
import perfectBannerImage from '../../home/images/cityimages/form-image.jpg';
import customBannerImage from '../../sections/virtual-office-bg.jpg';
import helpBannerImage from '../../home/images/cityimages/dubai-media-city.jpg';

export const mediaCityNeighborhoods = [
  "Arjaan Office Tower",
  "Media One Tower",
  "Concord Tower",
  "Media City Hotels & Cafés",
  "Al Sufouh"
];

export const mediaCityOfficeCards = [
  {
    "id": 1,
    "name": "Spaces - Media City",
    "badge": null,
    "rating": null,
    "area": "Arjaan Office Tower",
    "location": "MB Floor, Arjaan Office Tower, Dubai Media City",
    "price": "AED 383",
    "period": "/ Day",
    "priceFormatted": "AED 383 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/media-city/spaces-media-city/1.webp",
      "/images/media-city/spaces-media-city/2.webp",
      "/images/media-city/spaces-media-city/3.webp",
      "/images/media-city/spaces-media-city/4.webp",
      "/images/media-city/spaces-media-city/5.webp",
      "/images/media-city/spaces-media-city/6.webp"
    ],
    "source": "https://workin.space/en/united-arab-emirates/media-city-dubai/spaces-media-city"
  },
  {
    "id": 2,
    "name": "One Business Centre - Media One Hotel",
    "badge": null,
    "rating": 5,
    "area": "Media One Tower",
    "location": "Levels 9 & 38, Media One Hotel, Dubai Media City",
    "price": "AED 200",
    "period": "/ Day",
    "priceFormatted": "AED 200 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/media-city/one-business-centre-media-one-hotel/1.webp",
      "/images/media-city/one-business-centre-media-one-hotel/2.webp",
      "/images/media-city/one-business-centre-media-one-hotel/3.webp",
      "/images/media-city/one-business-centre-media-one-hotel/4.webp",
      "/images/media-city/one-business-centre-media-one-hotel/5.webp",
      "/images/media-city/one-business-centre-media-one-hotel/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/one-business-centre-media-one-hotel-1/cowork"
  },
  {
    "id": 3,
    "name": "REACH Business Center",
    "badge": null,
    "rating": 4.7,
    "area": "Concord Tower",
    "location": "Concord Tower, Dubai Media City",
    "price": "AED 90",
    "period": "/ Day",
    "priceFormatted": "AED 90 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/media-city/reach-business-center/1.webp",
      "/images/media-city/reach-business-center/2.webp",
      "/images/media-city/reach-business-center/3.webp",
      "/images/media-city/reach-business-center/4.webp",
      "/images/media-city/reach-business-center/5.webp",
      "/images/media-city/reach-business-center/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/reach-business-center/cowork"
  },
  {
    "id": 4,
    "name": "Seven Seeds at Avani",
    "badge": null,
    "rating": 4.8,
    "area": "Media City Hotels & Cafés",
    "location": "Avani Palm View Dubai Hotel & Suites, Dubai Media City",
    "price": "AED 30",
    "period": "/ Day",
    "priceFormatted": "AED 30 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/media-city/seven-seeds-at-avani/1.webp",
      "/images/media-city/seven-seeds-at-avani/2.webp",
      "/images/media-city/seven-seeds-at-avani/3.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/seven-seeds-at-avani/cowork"
  }
];

export const moreMediaCityOfficeCards = [];

export const finalMediaCityOfficeCards = [
  {
    "id": 5,
    "name": "Austria Business Center - Concord Tower",
    "badge": null,
    "rating": null,
    "area": "Concord Tower",
    "location": "Concord Tower, Dubai Media City, Al Sufouh 2",
    "price": "AED 17,640",
    "period": "/ Year",
    "priceFormatted": "AED 17,640 / Year",
    "ctaText": "Get Quote",
    "images": [
      "/images/media-city/austria-business-center/1.webp",
      "/images/media-city/austria-business-center/2.webp",
      "/images/media-city/austria-business-center/3.webp",
      "/images/media-city/austria-business-center/4.webp",
      "/images/media-city/austria-business-center/5.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/austria-business-center"
  },
  {
    "id": 6,
    "name": "Succeed Business Center",
    "badge": null,
    "rating": 3,
    "area": "Concord Tower",
    "location": "Level 9, Concord Tower, Dubai Media City",
    "price": "AED 80",
    "period": "/ Day",
    "priceFormatted": "AED 80 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/media-city/succeed-business-center/1.webp",
      "/images/media-city/succeed-business-center/2.webp",
      "/images/media-city/succeed-business-center/3.webp",
      "/images/media-city/succeed-business-center/4.webp",
      "/images/media-city/succeed-business-center/5.webp",
      "/images/media-city/succeed-business-center/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/succeed-business-center/cowork"
  },
  {
    "id": 7,
    "name": "Slice - Grand Plaza Mövenpick Media City",
    "badge": null,
    "rating": 5,
    "area": "Media City Hotels & Cafés",
    "location": "Slice, Grand Plaza Mövenpick, Al Falak Street, Dubai Media City",
    "price": "AED 15",
    "period": "/ Day",
    "priceFormatted": "AED 15 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/media-city/slice-grand-plaza-movenpick/1.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/grand-plaza-movenpick-media-city/cowork"
  },
  {
    "id": 8,
    "name": "Workstation Centre - Liberty Lane",
    "badge": null,
    "rating": null,
    "area": "Al Sufouh",
    "location": "Liberty Lane Building, Al Sufouh 1 (next to Dubai Media City)",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/media-city/workstation-centre/1.webp",
      "/images/media-city/workstation-centre/2.webp"
    ],
    "source": "https://workstationcentre.com/coworking-space-in-dubai/"
  }
];

export const featuredMediaCityOfficeCards = [];

export const allMediaCityOfficeCards = [
  ...mediaCityOfficeCards,
  ...moreMediaCityOfficeCards,
  ...finalMediaCityOfficeCards,
  ...featuredMediaCityOfficeCards,
];

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with DubaiCoworking',
  subtitle: 'Explore flexible coworking solutions, premium amenities and prime locations across Dubai Media City',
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
  subtitle: 'Tell us your budget, team size and preferred tower, and we will shortlist options for you.',
  ctaText: 'Talk to Our Expert',
  bgImage: helpBannerImage,
};

export const topMediaCityCoworkingLocations = [
  {
    "id": 1,
    "name": "Arjaan Office Tower",
    "ctaText": "View 1 space",
    "image": "/images/media-city/spaces-media-city/1.webp"
  },
  {
    "id": 2,
    "name": "Media One Tower",
    "ctaText": "View 1 space",
    "image": "/images/media-city/one-business-centre-media-one-hotel/1.webp"
  },
  {
    "id": 3,
    "name": "Concord Tower",
    "ctaText": "View 3 spaces",
    "image": "/images/media-city/reach-business-center/1.webp"
  },
  {
    "id": 4,
    "name": "Media City Hotels & Cafés",
    "ctaText": "View 2 spaces",
    "image": "/images/media-city/seven-seeds-at-avani/1.webp"
  },
  {
    "id": 5,
    "name": "Al Sufouh",
    "ctaText": "View 1 space",
    "image": "/images/media-city/workstation-centre/1.webp"
  }
];
