/**
 * Jumeirah Lake Towers (JLT, Dubai) Coworking Spaces data & sub-area filters.
 *
 * Compiled on 2 December 2026 from public listings (letswork.io, hotdesk.com, workin.space, deskimo.com)
 * and the operators' own sites (Servcorp, AstroLabs, One Business Centre).
 * Each card keeps its `source` URL so it can be re-checked.
 *
 * - price/period: a starting price published on the source, in its published unit (Hour, Day or Month).
 *   Prices may exclude VAT. Regus prices are the "coworking desk, per person" rate from workin.space.
 * - rating: only where the Letswork listing publishes one.
 * - images: stored in public/images/jumeirah-lake-towers, copied from the listing and operator sites.
 *   They belong to those sites or operators: get permission or replace them before going live.
 */
import perfectBannerImage from '../../home/images/cityimages/form-image.jpg';
import customBannerImage from '../../sections/virtual-office-bg.jpg';
import helpBannerImage from '../../home/images/cityimages/jumeirah-lake-towers.jpg';

export const jumeirahLakeTowersNeighborhoods = [
  "Almas Tower & Mazaya Avenue",
  "One JLT (Al Sahel Street)",
  "Cluster O (Reef & Madina Towers)",
  "Cluster M (HDS Towers)",
  "Other JLT Clusters"
];

export const jumeirahLakeTowersOfficeCards = [
  {
    "id": 1,
    "name": "Servcorp - Almas Tower",
    "badge": null,
    "rating": null,
    "area": "Almas Tower & Mazaya Avenue",
    "location": "Level 54, Almas Tower, JLT (DMCC Free Zone)",
    "price": "AED 1,000",
    "period": "/ Month",
    "priceFormatted": "AED 1,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/jumeirah-lake-towers/servcorp-almas-tower/1.webp",
      "/images/jumeirah-lake-towers/servcorp-almas-tower/2.webp",
      "/images/jumeirah-lake-towers/servcorp-almas-tower/3.webp",
      "/images/jumeirah-lake-towers/servcorp-almas-tower/4.webp",
      "/images/jumeirah-lake-towers/servcorp-almas-tower/5.webp",
      "/images/jumeirah-lake-towers/servcorp-almas-tower/6.webp"
    ],
    "source": "https://www.servcorp.ae/en/coworking/locations/dubai/almas-tower/"
  },
  {
    "id": 2,
    "name": "Nook - One JLT",
    "badge": null,
    "rating": 4.8,
    "area": "One JLT (Al Sahel Street)",
    "location": "Level 2, One JLT Tower, Al Sahel Street, JLT",
    "price": "AED 80",
    "period": "/ Day",
    "priceFormatted": "AED 80 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/jumeirah-lake-towers/nook-one-jlt/1.webp",
      "/images/jumeirah-lake-towers/nook-one-jlt/2.webp",
      "/images/jumeirah-lake-towers/nook-one-jlt/3.webp",
      "/images/jumeirah-lake-towers/nook-one-jlt/4.webp",
      "/images/jumeirah-lake-towers/nook-one-jlt/5.webp",
      "/images/jumeirah-lake-towers/nook-one-jlt/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/nook/cowork"
  },
  {
    "id": 3,
    "name": "RSO Workplace - Reef Tower",
    "badge": null,
    "rating": 4.9,
    "area": "Cluster O (Reef & Madina Towers)",
    "location": "Level 1, Reef Tower, Cluster O, JLT",
    "price": "AED 80",
    "period": "/ Day",
    "priceFormatted": "AED 80 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/jumeirah-lake-towers/rso-workplace-reef-tower/1.webp",
      "/images/jumeirah-lake-towers/rso-workplace-reef-tower/2.webp",
      "/images/jumeirah-lake-towers/rso-workplace-reef-tower/3.webp",
      "/images/jumeirah-lake-towers/rso-workplace-reef-tower/4.webp",
      "/images/jumeirah-lake-towers/rso-workplace-reef-tower/5.webp",
      "/images/jumeirah-lake-towers/rso-workplace-reef-tower/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/rso-workplace/cowork"
  },
  {
    "id": 4,
    "name": "Regus - HDS Tower",
    "badge": null,
    "rating": null,
    "area": "Cluster M (HDS Towers)",
    "location": "34th Floor, HDS Tower, Cluster M, JLT",
    "price": "AED 1,895",
    "period": "/ Month",
    "priceFormatted": "AED 1,895 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/jumeirah-lake-towers/regus-hds-tower/1.webp",
      "/images/jumeirah-lake-towers/regus-hds-tower/2.webp",
      "/images/jumeirah-lake-towers/regus-hds-tower/3.webp",
      "/images/jumeirah-lake-towers/regus-hds-tower/4.webp",
      "/images/jumeirah-lake-towers/regus-hds-tower/5.webp",
      "/images/jumeirah-lake-towers/regus-hds-tower/6.webp"
    ],
    "source": "https://workin.space/en/united-arab-emirates/media-city-dubai/regus-dubai-hds-tower"
  }
];

export const moreJumeirahLakeTowersOfficeCards = [];

export const finalJumeirahLakeTowersOfficeCards = [
  {
    "id": 5,
    "name": "AstroLabs Dubai",
    "badge": null,
    "rating": null,
    "area": "Other JLT Clusters",
    "location": "Parkside Retail Level, Cluster R, JLT",
    "price": "AED 1,650",
    "period": "/ Month",
    "priceFormatted": "AED 1,650 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/jumeirah-lake-towers/astrolabs-dubai/1.webp",
      "/images/jumeirah-lake-towers/astrolabs-dubai/2.webp",
      "/images/jumeirah-lake-towers/astrolabs-dubai/3.webp",
      "/images/jumeirah-lake-towers/astrolabs-dubai/4.webp",
      "/images/jumeirah-lake-towers/astrolabs-dubai/5.webp"
    ],
    "source": "https://astrolabs.com/coworking-space-in-dubai"
  },
  {
    "id": 6,
    "name": "The Place - Mazaya Business Avenue",
    "badge": null,
    "rating": null,
    "area": "Almas Tower & Mazaya Avenue",
    "location": "36th Floor, Tower AA1, Mazaya Business Avenue, JLT (opposite Almas Tower)",
    "price": "AED 125",
    "period": "/ Day",
    "priceFormatted": "AED 125 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/jumeirah-lake-towers/the-place-mazaya-business-avenue/1.webp",
      "/images/jumeirah-lake-towers/the-place-mazaya-business-avenue/2.webp",
      "/images/jumeirah-lake-towers/the-place-mazaya-business-avenue/3.webp",
      "/images/jumeirah-lake-towers/the-place-mazaya-business-avenue/4.webp",
      "/images/jumeirah-lake-towers/the-place-mazaya-business-avenue/5.webp"
    ],
    "source": "https://www.deskimo.com/united-arab-emirates/location/jumeirah-lake-towers-level-36"
  },
  {
    "id": 7,
    "name": "One Business Centre - One JLT",
    "badge": null,
    "rating": null,
    "area": "One JLT (Al Sahel Street)",
    "location": "Levels 5 & 6, One JLT Tower 1, Al Sahel Street, JLT",
    "price": "AED 1,500",
    "period": "/ Month",
    "priceFormatted": "AED 1,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/jumeirah-lake-towers/one-business-centre-one-jlt/1.webp",
      "/images/jumeirah-lake-towers/one-business-centre-one-jlt/2.webp",
      "/images/jumeirah-lake-towers/one-business-centre-one-jlt/3.webp",
      "/images/jumeirah-lake-towers/one-business-centre-one-jlt/4.webp",
      "/images/jumeirah-lake-towers/one-business-centre-one-jlt/5.webp"
    ],
    "source": "https://onebusinesscentre.com/"
  },
  {
    "id": 8,
    "name": "Regus - Madina Tower",
    "badge": null,
    "rating": null,
    "area": "Cluster O (Reef & Madina Towers)",
    "location": "LG-Mezzanine 2, Madina Tower, Cluster O, JLT",
    "price": "AED 2,075",
    "period": "/ Month",
    "priceFormatted": "AED 2,075 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/jumeirah-lake-towers/regus-madina-tower/1.webp",
      "/images/jumeirah-lake-towers/regus-madina-tower/2.webp",
      "/images/jumeirah-lake-towers/regus-madina-tower/3.webp",
      "/images/jumeirah-lake-towers/regus-madina-tower/4.webp",
      "/images/jumeirah-lake-towers/regus-madina-tower/5.webp",
      "/images/jumeirah-lake-towers/regus-madina-tower/6.webp"
    ],
    "source": "https://workin.space/en/united-arab-emirates/media-city-dubai/regus-dubai-madina-tower-jlt"
  }
];

export const featuredJumeirahLakeTowersOfficeCards = [
  {
    "id": 9,
    "name": "Regus - JLT South (HDS Business Centre)",
    "badge": null,
    "rating": null,
    "area": "Cluster M (HDS Towers)",
    "location": "33rd Floor, HDS Business Centre Tower, Cluster M1, JLT",
    "price": "AED 269",
    "period": "/ Day",
    "priceFormatted": "AED 269 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/jumeirah-lake-towers/regus-jlt-south-hds-business-centre/1.webp",
      "/images/jumeirah-lake-towers/regus-jlt-south-hds-business-centre/2.webp",
      "/images/jumeirah-lake-towers/regus-jlt-south-hds-business-centre/3.webp",
      "/images/jumeirah-lake-towers/regus-jlt-south-hds-business-centre/4.webp",
      "/images/jumeirah-lake-towers/regus-jlt-south-hds-business-centre/5.webp",
      "/images/jumeirah-lake-towers/regus-jlt-south-hds-business-centre/6.webp"
    ],
    "source": "https://workin.space/en/united-arab-emirates/media-city-dubai/regus-dubai-jumeirah-lake-towers-south"
  },
  {
    "id": 10,
    "name": "Ascendris Business Centre - Swiss Tower",
    "badge": null,
    "rating": null,
    "area": "Other JLT Clusters",
    "location": "Swiss Tower, Cluster Y, JLT",
    "price": "AED 104",
    "period": "/ Hour",
    "priceFormatted": "AED 104 / Hour",
    "ctaText": "Get Quote",
    "images": [
      "/images/jumeirah-lake-towers/ascendris-business-centre-swiss-tower/1.webp",
      "/images/jumeirah-lake-towers/ascendris-business-centre-swiss-tower/2.webp",
      "/images/jumeirah-lake-towers/ascendris-business-centre-swiss-tower/3.webp",
      "/images/jumeirah-lake-towers/ascendris-business-centre-swiss-tower/4.webp",
      "/images/jumeirah-lake-towers/ascendris-business-centre-swiss-tower/5.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/ascendris-business-centre-dmcc"
  },
  {
    "id": 11,
    "name": "Simple Office Hub",
    "badge": null,
    "rating": null,
    "area": "Cluster O (Reef & Madina Towers)",
    "location": "28th Floor, Reef Tower, Cluster O, JLT",
    "price": "AED 100",
    "period": "/ Hour",
    "priceFormatted": "AED 100 / Hour",
    "ctaText": "Get Quote",
    "images": [
      "/images/jumeirah-lake-towers/simple-office-hub/1.webp",
      "/images/jumeirah-lake-towers/simple-office-hub/2.webp",
      "/images/jumeirah-lake-towers/simple-office-hub/3.webp",
      "/images/jumeirah-lake-towers/simple-office-hub/4.webp",
      "/images/jumeirah-lake-towers/simple-office-hub/5.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/simple-office-hub"
  },
  {
    "id": 12,
    "name": "Mayfair Executive Offices - JBC 2",
    "badge": null,
    "rating": null,
    "area": "Other JLT Clusters",
    "location": "37th Floor, Jumeirah Business Centre 2 (JBC 2), Cluster V, JLT",
    "price": "AED 5,250",
    "period": "/ Month",
    "priceFormatted": "AED 5,250 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/jumeirah-lake-towers/mayfair-executive-offices-jbc-2/1.webp",
      "/images/jumeirah-lake-towers/mayfair-executive-offices-jbc-2/2.webp",
      "/images/jumeirah-lake-towers/mayfair-executive-offices-jbc-2/3.webp",
      "/images/jumeirah-lake-towers/mayfair-executive-offices-jbc-2/4.webp",
      "/images/jumeirah-lake-towers/mayfair-executive-offices-jbc-2/5.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/mayfair-executive-offices-dmcc"
  },
  {
    "id": 13,
    "name": "Dunkin' - JLT Lakes Promenade",
    "badge": null,
    "rating": 4.3,
    "area": "Other JLT Clusters",
    "location": "DMCC Metro Station, Cluster D, JLT",
    "price": "AED 15",
    "period": "/ Day",
    "priceFormatted": "AED 15 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/jumeirah-lake-towers/dunkin-jlt-lakes-promenade/1.webp",
      "/images/jumeirah-lake-towers/dunkin-jlt-lakes-promenade/2.webp",
      "/images/jumeirah-lake-towers/dunkin-jlt-lakes-promenade/3.webp",
      "/images/jumeirah-lake-towers/dunkin-jlt-lakes-promenade/4.webp",
      "/images/jumeirah-lake-towers/dunkin-jlt-lakes-promenade/5.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/dunkin-jlt/cowork"
  }
];

export const allJumeirahLakeTowersOfficeCards = [
  ...jumeirahLakeTowersOfficeCards,
  ...moreJumeirahLakeTowersOfficeCards,
  ...finalJumeirahLakeTowersOfficeCards,
  ...featuredJumeirahLakeTowersOfficeCards,
];

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with DubaiCoworking',
  subtitle: 'Explore flexible coworking solutions, premium amenities and prime locations across Jumeirah Lake Towers',
  ctaText: 'Enquire Now',
  bgImage: perfectBannerImage,
};

export const customizedOfficeBanner = {
  title: 'Customized Office Solutions for Your Team',
  features: [
    { id: 1, text: 'Private offices for any team size' },
    { id: 2, text: 'DMCC licence and Ejari options' },
    { id: 3, text: 'Flexible monthly and yearly terms' },
    { id: 4, text: 'Zero brokerage' },
  ],
  ctaText: 'Get a Free Quote',
  bgImage: customBannerImage,
};

export const stillNotFindingBanner = {
  title: 'Still not able to find a coworking space?',
  subtitle: 'Tell us your budget, team size and preferred cluster, and we will shortlist options for you.',
  ctaText: 'Talk to Our Expert',
  bgImage: helpBannerImage,
};

export const topJumeirahLakeTowersCoworkingLocations = [
  {
    "id": 1,
    "name": "Almas Tower & Mazaya Avenue",
    "ctaText": "View 2 spaces",
    "image": "/images/jumeirah-lake-towers/servcorp-almas-tower/1.webp"
  },
  {
    "id": 2,
    "name": "One JLT (Al Sahel Street)",
    "ctaText": "View 2 spaces",
    "image": "/images/jumeirah-lake-towers/nook-one-jlt/1.webp"
  },
  {
    "id": 3,
    "name": "Cluster O (Reef & Madina Towers)",
    "ctaText": "View 3 spaces",
    "image": "/images/jumeirah-lake-towers/rso-workplace-reef-tower/1.webp"
  },
  {
    "id": 4,
    "name": "Cluster M (HDS Towers)",
    "ctaText": "View 2 spaces",
    "image": "/images/jumeirah-lake-towers/regus-hds-tower/1.webp"
  },
  {
    "id": 5,
    "name": "Other JLT Clusters",
    "ctaText": "View 4 spaces",
    "image": "/images/jumeirah-lake-towers/astrolabs-dubai/1.webp"
  }
];
