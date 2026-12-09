/**
 * Dubai Internet City Coworking Spaces data & sub-area filters.
 *
 * Compiled on 7 December 2026 from public listings (letswork.io) and Dubai Internet City's own
 * in5 page (dic.ae). Each card keeps its `source` URL so it can be re-checked.
 *
 * - price/period: a starting price published on the source, in its published unit (Day).
 *   "On Request" when none was found (in5 Tech publishes no price; the Skinny Genie Letswork listing shows AED 0).
 *   Prices may exclude VAT.
 * - rating: only where the Letswork listing publishes one.
 * - Staybridge Suites carries the Internet City name but sits on Sheikh Zayed Road (Al Salam Tecom Tower),
 *   by the Internet City metro station.
 * - images: stored locally in public/images/internet-city, copied from the listing and operator sites.
 *   They belong to those sites or operators: get permission or replace them before going live.
 */
import perfectBannerImage from '../../home/images/cityimages/form-image.jpg';
import customBannerImage from '../../sections/virtual-office-bg.jpg';
import helpBannerImage from '../../home/images/cityimages/dubai-internet-city.jpg';

export const internetCityNeighborhoods = [
  "in5 Tech Campus",
  "Innovation Hub",
  "Abdullah Omran Taryam Street",
  "Sheikh Zayed Road"
];

export const internetCityOfficeCards = [
  {
    "id": 1,
    "name": "in5 Tech",
    "badge": null,
    "rating": null,
    "area": "in5 Tech Campus",
    "location": "in5 Tech, King Salman Bin Abdulaziz Al Saud Street, Dubai Internet City",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/internet-city/in5-tech/1.webp",
      "/images/internet-city/in5-tech/2.webp",
      "/images/internet-city/in5-tech/3.webp",
      "/images/internet-city/in5-tech/4.webp"
    ],
    "source": "https://www.dic.ae/offerings/in5-centres"
  },
  {
    "id": 2,
    "name": "Coffee Planet - Innovation Hub",
    "badge": null,
    "rating": null,
    "area": "Innovation Hub",
    "location": "Innovation Hub, Al Sufouh, Dubai Internet City",
    "price": "AED 25",
    "period": "/ Day",
    "priceFormatted": "AED 25 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/internet-city/coffee-planet-innovation-hub/1.webp",
      "/images/internet-city/coffee-planet-innovation-hub/2.webp",
      "/images/internet-city/coffee-planet-innovation-hub/3.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/coffee-planet-innovation-hub-internet-city/cowork"
  },
  {
    "id": 3,
    "name": "Cornelia's Craft Kitchen",
    "badge": null,
    "rating": 5,
    "area": "Innovation Hub",
    "location": "Innovation Hub Building 2, Dubai Internet City",
    "price": "AED 15",
    "period": "/ Day",
    "priceFormatted": "AED 15 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/internet-city/cornelias-craft-kitchen/1.webp",
      "/images/internet-city/cornelias-craft-kitchen/2.webp",
      "/images/internet-city/cornelias-craft-kitchen/3.webp",
      "/images/internet-city/cornelias-craft-kitchen/4.webp",
      "/images/internet-city/cornelias-craft-kitchen/5.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/cornelias-craft-kitchen/cowork"
  },
  {
    "id": 4,
    "name": "Staybridge Suites Dubai Internet City",
    "badge": null,
    "rating": 4.7,
    "area": "Sheikh Zayed Road",
    "location": "Charlie Lane, Al Salam Tecom Tower, Sheikh Zayed Road",
    "price": "AED 20",
    "period": "/ Day",
    "priceFormatted": "AED 20 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/internet-city/staybridge-suites-dubai-internet-city/1.webp",
      "/images/internet-city/staybridge-suites-dubai-internet-city/2.webp",
      "/images/internet-city/staybridge-suites-dubai-internet-city/3.webp",
      "/images/internet-city/staybridge-suites-dubai-internet-city/4.webp",
      "/images/internet-city/staybridge-suites-dubai-internet-city/5.webp",
      "/images/internet-city/staybridge-suites-dubai-internet-city/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/staybridge-suites-dubai-internet-city/cowork"
  }
];

export const moreInternetCityOfficeCards = [];

export const finalInternetCityOfficeCards = [
  {
    "id": 5,
    "name": "Skinny Genie - Internet City",
    "badge": null,
    "rating": null,
    "area": "Abdullah Omran Taryam Street",
    "location": "Abdullah Omran Taryam Street, Al Sufouh, Dubai Internet City",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/internet-city/skinny-genie-internet-city/1.webp",
      "/images/internet-city/skinny-genie-internet-city/2.webp",
      "/images/internet-city/skinny-genie-internet-city/3.webp",
      "/images/internet-city/skinny-genie-internet-city/4.webp",
      "/images/internet-city/skinny-genie-internet-city/5.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/skinny-genie-internet-city/cowork"
  }
];

export const featuredInternetCityOfficeCards = [];

export const allInternetCityOfficeCards = [
  ...internetCityOfficeCards,
  ...moreInternetCityOfficeCards,
  ...finalInternetCityOfficeCards,
  ...featuredInternetCityOfficeCards,
];

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with DubaiCoworking',
  subtitle: 'Explore flexible coworking solutions, premium amenities and prime locations across Dubai Internet City',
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

export const topInternetCityCoworkingLocations = [
  {
    "id": 1,
    "name": "in5 Tech Campus",
    "ctaText": "View 1 space",
    "image": "/images/internet-city/in5-tech/1.webp"
  },
  {
    "id": 2,
    "name": "Innovation Hub",
    "ctaText": "View 2 spaces",
    "image": "/images/internet-city/cornelias-craft-kitchen/1.webp"
  },
  {
    "id": 3,
    "name": "Abdullah Omran Taryam Street",
    "ctaText": "View 1 space",
    "image": "/images/internet-city/skinny-genie-internet-city/1.webp"
  },
  {
    "id": 4,
    "name": "Sheikh Zayed Road",
    "ctaText": "View 1 space",
    "image": "/images/internet-city/staybridge-suites-dubai-internet-city/1.webp"
  }
];
