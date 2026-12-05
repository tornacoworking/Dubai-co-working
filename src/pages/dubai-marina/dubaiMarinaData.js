/**
 * Dubai Marina (including JBR and Bluewaters) Coworking Spaces data & sub-area filters.
 *
 * Compiled on 3 December 2026 from public listings (letswork.io, hotdesk.com, workin.space)
 * and the operators' own sites (Servcorp, myOffice, Oh My Desk, Office Square).
 * Each card keeps its `source` URL so it can be re-checked.
 *
 * - price/period: a starting price published on the source, in its published unit (Day or Month).
 *   Prices may exclude VAT. The Regus price is the "coworking desk, per person" rate from workin.space.
 * - rating: only where the Letswork listing publishes one.
 * - images: stored in public/images/dubai-marina, copied from the listing and operator sites.
 *   They belong to those sites or operators: get permission or replace them before going live.
 */
import perfectBannerImage from '../../home/images/cityimages/form-image.jpg';
import customBannerImage from '../../sections/virtual-office-bg.jpg';
import helpBannerImage from '../../home/images/cityimages/dubai-marina.jpg';

export const dubaiMarinaNeighborhoods = [
  "Marina Towers",
  "JBR & The Walk",
  "Marina Hotels & Cafés",
  "Bluewaters Island"
];

export const dubaiMarinaOfficeCards = [
  {
    "id": 1,
    "name": "Servcorp - Al Habtoor Business Tower",
    "badge": null,
    "rating": null,
    "area": "Marina Towers",
    "location": "Level 21, Al Habtoor Business Tower, Al Falea Street, Dubai Marina",
    "price": "AED 790",
    "period": "/ Month",
    "priceFormatted": "AED 790 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/dubai-marina/servcorp-al-habtoor-business-tower/1.webp",
      "/images/dubai-marina/servcorp-al-habtoor-business-tower/2.webp",
      "/images/dubai-marina/servcorp-al-habtoor-business-tower/3.webp",
      "/images/dubai-marina/servcorp-al-habtoor-business-tower/4.webp",
      "/images/dubai-marina/servcorp-al-habtoor-business-tower/5.webp",
      "/images/dubai-marina/servcorp-al-habtoor-business-tower/6.webp"
    ],
    "source": "https://www.servcorp.ae/en/coworking/locations/dubai/al-habtoor-business-tower/"
  },
  {
    "id": 2,
    "name": "Oh My Desk - JBR",
    "badge": null,
    "rating": null,
    "area": "JBR & The Walk",
    "location": "Offices 201 & 202, 2nd Floor, Al Fattan Business Hub, Al Sufouh Road, JBR",
    "price": "AED 1,500",
    "period": "/ Month",
    "priceFormatted": "AED 1,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/dubai-marina/oh-my-desk-jbr/1.webp",
      "/images/dubai-marina/oh-my-desk-jbr/2.webp",
      "/images/dubai-marina/oh-my-desk-jbr/3.webp",
      "/images/dubai-marina/oh-my-desk-jbr/4.webp",
      "/images/dubai-marina/oh-my-desk-jbr/5.webp",
      "/images/dubai-marina/oh-my-desk-jbr/6.webp"
    ],
    "source": "https://www.ohmydesk.com/locations/jbr"
  },
  {
    "id": 3,
    "name": "myOffice - Marina Plaza",
    "badge": null,
    "rating": null,
    "area": "Marina Towers",
    "location": "Levels 27-29 & 32, Marina Plaza, Al Marsa Street, Dubai Marina",
    "price": "AED 2,000",
    "period": "/ Month",
    "priceFormatted": "AED 2,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/dubai-marina/myoffice-marina-plaza/1.webp",
      "/images/dubai-marina/myoffice-marina-plaza/2.webp",
      "/images/dubai-marina/myoffice-marina-plaza/3.webp",
      "/images/dubai-marina/myoffice-marina-plaza/4.webp",
      "/images/dubai-marina/myoffice-marina-plaza/5.webp"
    ],
    "source": "https://www.myoffice.ae/serviced-offices-dubai"
  },
  {
    "id": 4,
    "name": "Office Square - Al Fattan Business Hub",
    "badge": null,
    "rating": null,
    "area": "JBR & The Walk",
    "location": "Levels 9 & 10, Al Fattan Business Hub, Al Sufouh Road, JBR",
    "price": "AED 152",
    "period": "/ Day",
    "priceFormatted": "AED 152 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/dubai-marina/office-square-al-fattan-business-hub/1.webp",
      "/images/dubai-marina/office-square-al-fattan-business-hub/2.webp",
      "/images/dubai-marina/office-square-al-fattan-business-hub/3.webp",
      "/images/dubai-marina/office-square-al-fattan-business-hub/4.webp",
      "/images/dubai-marina/office-square-al-fattan-business-hub/5.webp",
      "/images/dubai-marina/office-square-al-fattan-business-hub/6.webp"
    ],
    "source": "https://officesquare.com/offices-al-fattan-business-hub-dubai-marina"
  }
];

export const moreDubaiMarinaOfficeCards = [];

export const finalDubaiMarinaOfficeCards = [
  {
    "id": 5,
    "name": "Regus - Marina Gate",
    "badge": null,
    "rating": null,
    "area": "Marina Towers",
    "location": "R-311-315 Mezzanine Floor, Jumeirah Living Marina Gate 3, Dubai Marina",
    "price": "AED 383",
    "period": "/ Day",
    "priceFormatted": "AED 383 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/dubai-marina/regus-marina-gate/1.webp",
      "/images/dubai-marina/regus-marina-gate/2.webp",
      "/images/dubai-marina/regus-marina-gate/3.webp",
      "/images/dubai-marina/regus-marina-gate/4.webp",
      "/images/dubai-marina/regus-marina-gate/5.webp",
      "/images/dubai-marina/regus-marina-gate/6.webp"
    ],
    "source": "https://workin.space/en/united-arab-emirates/media-city-dubai/regus-dubai-marina-gate"
  },
  {
    "id": 6,
    "name": "Rove JBR - The Daily",
    "badge": null,
    "rating": 4.9,
    "area": "JBR & The Walk",
    "location": "Murjan Cluster, Jumeirah Beach Residence",
    "price": "AED 30",
    "period": "/ Day",
    "priceFormatted": "AED 30 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/dubai-marina/rove-jbr-the-daily/1.webp",
      "/images/dubai-marina/rove-jbr-the-daily/2.webp",
      "/images/dubai-marina/rove-jbr-the-daily/3.webp",
      "/images/dubai-marina/rove-jbr-the-daily/4.webp",
      "/images/dubai-marina/rove-jbr-the-daily/5.webp",
      "/images/dubai-marina/rove-jbr-the-daily/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/daily-restaurant-rove-jbr/cowork"
  },
  {
    "id": 7,
    "name": "Rove Dubai Marina - The Daily",
    "badge": null,
    "rating": 4.9,
    "area": "Marina Hotels & Cafés",
    "location": "Seba Street, Dubai Marina",
    "price": "AED 30",
    "period": "/ Day",
    "priceFormatted": "AED 30 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/dubai-marina/rove-dubai-marina-the-daily/1.webp",
      "/images/dubai-marina/rove-dubai-marina-the-daily/2.webp",
      "/images/dubai-marina/rove-dubai-marina-the-daily/3.webp",
      "/images/dubai-marina/rove-dubai-marina-the-daily/4.webp",
      "/images/dubai-marina/rove-dubai-marina-the-daily/5.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/rove-dubai-marina/cowork"
  },
  {
    "id": 8,
    "name": "Sheraton The Walk - Jones the Grocer",
    "badge": null,
    "rating": 4.7,
    "area": "JBR & The Walk",
    "location": "Bahar 7, The Walk, Jumeirah Beach Residence",
    "price": "AED 15",
    "period": "/ Day",
    "priceFormatted": "AED 15 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/dubai-marina/sheraton-the-walk-jones-the-grocer/1.webp",
      "/images/dubai-marina/sheraton-the-walk-jones-the-grocer/2.webp",
      "/images/dubai-marina/sheraton-the-walk-jones-the-grocer/3.webp",
      "/images/dubai-marina/sheraton-the-walk-jones-the-grocer/4.webp",
      "/images/dubai-marina/sheraton-the-walk-jones-the-grocer/5.webp",
      "/images/dubai-marina/sheraton-the-walk-jones-the-grocer/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/jones-the-grocer-jbr/cowork"
  }
];

export const featuredDubaiMarinaOfficeCards = [
  {
    "id": 9,
    "name": "Back to Roots - JBR",
    "badge": null,
    "rating": null,
    "area": "JBR & The Walk",
    "location": "Bahar 4, GM09, The Walk, Jumeirah Beach Residence",
    "price": "AED 25",
    "period": "/ Day",
    "priceFormatted": "AED 25 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/dubai-marina/back-to-roots-jbr/1.webp",
      "/images/dubai-marina/back-to-roots-jbr/2.webp",
      "/images/dubai-marina/back-to-roots-jbr/3.webp",
      "/images/dubai-marina/back-to-roots-jbr/4.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/back-to-roots-btr-jbr/cowork"
  },
  {
    "id": 10,
    "name": "Bounty Beets - Le Meridien Mina Seyahi",
    "badge": null,
    "rating": null,
    "area": "Marina Hotels & Cafés",
    "location": "Le Meridien Mina Seyahi Beach Resort & Marina, Dubai Marina",
    "price": "AED 25",
    "period": "/ Day",
    "priceFormatted": "AED 25 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/dubai-marina/bounty-beets-le-meridien-mina-seyahi/1.webp",
      "/images/dubai-marina/bounty-beets-le-meridien-mina-seyahi/2.webp",
      "/images/dubai-marina/bounty-beets-le-meridien-mina-seyahi/3.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/bounty-beets-le-meridien-mina-seyahi/cowork"
  },
  {
    "id": 11,
    "name": "The Spaniel - Bluewaters Island",
    "badge": null,
    "rating": 5,
    "area": "Bluewaters Island",
    "location": "The Wharf, Bluewaters Island",
    "price": "AED 20",
    "period": "/ Day",
    "priceFormatted": "AED 20 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/dubai-marina/the-spaniel-bluewaters-island/1.webp",
      "/images/dubai-marina/the-spaniel-bluewaters-island/2.webp",
      "/images/dubai-marina/the-spaniel-bluewaters-island/3.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/the-spaniel/cowork"
  }
];

export const allDubaiMarinaOfficeCards = [
  ...dubaiMarinaOfficeCards,
  ...moreDubaiMarinaOfficeCards,
  ...finalDubaiMarinaOfficeCards,
  ...featuredDubaiMarinaOfficeCards,
];

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with DubaiCoworking',
  subtitle: 'Explore flexible coworking solutions, premium amenities and prime locations across Dubai Marina and JBR',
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

export const topDubaiMarinaCoworkingLocations = [
  {
    "id": 1,
    "name": "Marina Towers",
    "ctaText": "View 3 spaces",
    "image": "/images/dubai-marina/servcorp-al-habtoor-business-tower/1.webp"
  },
  {
    "id": 2,
    "name": "JBR & The Walk",
    "ctaText": "View 5 spaces",
    "image": "/images/dubai-marina/oh-my-desk-jbr/1.webp"
  },
  {
    "id": 3,
    "name": "Marina Hotels & Cafés",
    "ctaText": "View 2 spaces",
    "image": "/images/dubai-marina/rove-dubai-marina-the-daily/1.webp"
  },
  {
    "id": 4,
    "name": "Bluewaters Island",
    "ctaText": "View 1 space",
    "image": "/images/dubai-marina/the-spaniel-bluewaters-island/1.webp"
  }
];
