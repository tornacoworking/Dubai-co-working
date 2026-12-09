/**
 * Downtown Dubai Coworking Spaces data & sub-area filters.
 *
 * Compiled on 30 November 2026 from public listings (letswork.io, hotdesk.com, workin.space) and the
 * operators' own sites (One Business Centre, myOffice, Workspace Downtown, Oh My Desk).
 * Each card keeps its `source` URL so it can be re-checked.
 *
 * - price/period: a starting price published on the source, in its published unit (Day or Month).
 *   "On Request" when none was found. Prices may exclude VAT.
 * - rating: only where the Letswork listing publishes one.
 * - images: stored in public/images/downtown-dubai, copied from the listing and operator sites.
 *   They belong to those sites or operators: get permission or replace them before going live.
 */
import perfectBannerImage from '../../home/images/cityimages/form-image.jpg';
import customBannerImage from '../../sections/virtual-office-bg.jpg';
import helpBannerImage from '../../home/images/cityimages/downtown-dubai.jpg';

export const downtownDubaiNeighborhoods = [
  "Emaar Square",
  "Boulevard Plaza",
  "Souk Al Bahar",
  "Dubai Mall",
  "Boulevard & Opera District",
  "Burj Gate & Sheikh Zayed Road",
  "Al Mustaqbal Street",
  "Other Downtown"
];

export const downtownDubaiOfficeCards = [
  {
    "id": 1,
    "name": "Braymont Offices",
    "badge": null,
    "rating": 5,
    "area": "Emaar Square",
    "location": "Levels 4 & 7, Building 3, Emaar Square, Downtown Dubai",
    "price": "AED 90",
    "period": "/ Day",
    "priceFormatted": "AED 90 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/braymont-offices/1.webp",
      "/images/downtown-dubai/braymont-offices/2.webp",
      "/images/downtown-dubai/braymont-offices/3.webp",
      "/images/downtown-dubai/braymont-offices/4.webp",
      "/images/downtown-dubai/braymont-offices/5.webp",
      "/images/downtown-dubai/braymont-offices/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/corporatedge/cowork"
  },
  {
    "id": 2,
    "name": "myOffice - Boulevard Plaza",
    "badge": null,
    "rating": null,
    "area": "Boulevard Plaza",
    "location": "Levels 3 & 14, Boulevard Plaza Tower 1, Sheikh Mohammed bin Rashid Boulevard",
    "price": "AED 2,000",
    "period": "/ Month",
    "priceFormatted": "AED 2,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/myoffice-boulevard-plaza/1.webp",
      "/images/downtown-dubai/myoffice-boulevard-plaza/2.webp",
      "/images/downtown-dubai/myoffice-boulevard-plaza/3.webp",
      "/images/downtown-dubai/myoffice-boulevard-plaza/4.webp",
      "/images/downtown-dubai/myoffice-boulevard-plaza/5.webp"
    ],
    "source": "https://www.myoffice.ae/serviced-offices-dubai"
  },
  {
    "id": 3,
    "name": "The Co-Spaces - Souk Al Bahar",
    "badge": null,
    "rating": 4.8,
    "area": "Souk Al Bahar",
    "location": "Office 304, Saaha Offices Block B, Souk Al Bahar, Downtown Dubai",
    "price": "AED 75",
    "period": "/ Day",
    "priceFormatted": "AED 75 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/the-co-spaces-souk-al-bahar/1.webp",
      "/images/downtown-dubai/the-co-spaces-souk-al-bahar/2.webp",
      "/images/downtown-dubai/the-co-spaces-souk-al-bahar/3.webp",
      "/images/downtown-dubai/the-co-spaces-souk-al-bahar/4.webp",
      "/images/downtown-dubai/the-co-spaces-souk-al-bahar/5.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/the-co-spaces/cowork"
  },
  {
    "id": 4,
    "name": "Cloud Spaces - Dubai Mall Fountain Views",
    "badge": null,
    "rating": 4.8,
    "area": "Dubai Mall",
    "location": "Mezzanine Floor, Dubai Mall Fountain Views, Downtown Dubai",
    "price": "AED 120",
    "period": "/ Day",
    "priceFormatted": "AED 120 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/cloud-spaces-dubai-mall-fountain-views/1.webp",
      "/images/downtown-dubai/cloud-spaces-dubai-mall-fountain-views/2.webp",
      "/images/downtown-dubai/cloud-spaces-dubai-mall-fountain-views/3.webp",
      "/images/downtown-dubai/cloud-spaces-dubai-mall-fountain-views/4.webp",
      "/images/downtown-dubai/cloud-spaces-dubai-mall-fountain-views/5.webp",
      "/images/downtown-dubai/cloud-spaces-dubai-mall-fountain-views/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/dubai-mall-fountain-veiws/cowork"
  },
  {
    "id": 5,
    "name": "The Bureau - Opera Grand",
    "badge": null,
    "rating": 4.9,
    "area": "Boulevard & Opera District",
    "location": "Ground Floor, Opera Grand Tower, Downtown Dubai",
    "price": "AED 80",
    "period": "/ Day",
    "priceFormatted": "AED 80 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/the-bureau-opera-grand/1.webp",
      "/images/downtown-dubai/the-bureau-opera-grand/2.webp",
      "/images/downtown-dubai/the-bureau-opera-grand/3.webp",
      "/images/downtown-dubai/the-bureau-opera-grand/4.webp",
      "/images/downtown-dubai/the-bureau-opera-grand/5.webp",
      "/images/downtown-dubai/the-bureau-opera-grand/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/the-bureau-opera-grand/cowork"
  },
  {
    "id": 6,
    "name": "OBK Business Centre",
    "badge": null,
    "rating": 4.5,
    "area": "Burj Gate & Sheikh Zayed Road",
    "location": "Level 20, 48 Burj Gate Tower, Sheikh Zayed Road, Downtown Dubai",
    "price": "AED 80",
    "period": "/ Day",
    "priceFormatted": "AED 80 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/obk-business-centre/1.webp",
      "/images/downtown-dubai/obk-business-centre/2.webp",
      "/images/downtown-dubai/obk-business-centre/3.webp",
      "/images/downtown-dubai/obk-business-centre/4.webp",
      "/images/downtown-dubai/obk-business-centre/5.webp",
      "/images/downtown-dubai/obk-business-centre/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/obk-business-centre/cowork"
  },
  {
    "id": 7,
    "name": "Rove Downtown",
    "badge": null,
    "rating": 4.8,
    "area": "Al Mustaqbal Street",
    "location": "312 Al Mustaqbal Street, Downtown Dubai",
    "price": "AED 30",
    "period": "/ Day",
    "priceFormatted": "AED 30 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/rove-downtown/1.webp",
      "/images/downtown-dubai/rove-downtown/2.webp",
      "/images/downtown-dubai/rove-downtown/3.webp",
      "/images/downtown-dubai/rove-downtown/4.webp",
      "/images/downtown-dubai/rove-downtown/5.webp",
      "/images/downtown-dubai/rove-downtown/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/rove-downtown/cowork"
  },
  {
    "id": 8,
    "name": "Oh My Desk - Al Fattan Downtown",
    "badge": null,
    "rating": 4.5,
    "area": "Other Downtown",
    "location": "Al Fattan Downtown, 32nd Street, Al Satwa (facing City Walk)",
    "price": "AED 120",
    "period": "/ Day",
    "priceFormatted": "AED 120 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/oh-my-desk-al-fattan-downtown/1.webp",
      "/images/downtown-dubai/oh-my-desk-al-fattan-downtown/2.webp",
      "/images/downtown-dubai/oh-my-desk-al-fattan-downtown/3.webp",
      "/images/downtown-dubai/oh-my-desk-al-fattan-downtown/4.webp",
      "/images/downtown-dubai/oh-my-desk-al-fattan-downtown/5.webp",
      "/images/downtown-dubai/oh-my-desk-al-fattan-downtown/6.webp"
    ],
    "source": "https://www.ohmydesk.com/locations"
  }
];

export const moreDowntownDubaiOfficeCards = [
  {
    "id": 9,
    "name": "One Business Centre - Emaar Square",
    "badge": null,
    "rating": 5,
    "area": "Emaar Square",
    "location": "Level 7, Building 6, Emaar Square, Downtown Dubai",
    "price": "AED 1,500",
    "period": "/ Month",
    "priceFormatted": "AED 1,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/one-business-centre-emaar-square/1.webp",
      "/images/downtown-dubai/one-business-centre-emaar-square/2.webp",
      "/images/downtown-dubai/one-business-centre-emaar-square/3.webp",
      "/images/downtown-dubai/one-business-centre-emaar-square/4.webp",
      "/images/downtown-dubai/one-business-centre-emaar-square/5.webp",
      "/images/downtown-dubai/one-business-centre-emaar-square/6.webp"
    ],
    "source": "https://onebusinesscentre.com/locations/emaar-square-dubai"
  },
  {
    "id": 10,
    "name": "Regus - Boulevard Plaza Tower 1",
    "badge": null,
    "rating": null,
    "area": "Boulevard Plaza",
    "location": "Level 9, Boulevard Plaza Tower 1, Sheikh Mohammed bin Rashid Boulevard",
    "price": "AED 362",
    "period": "/ Day",
    "priceFormatted": "AED 362 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/regus-boulevard-plaza-tower-1/1.webp",
      "/images/downtown-dubai/regus-boulevard-plaza-tower-1/2.webp",
      "/images/downtown-dubai/regus-boulevard-plaza-tower-1/3.webp",
      "/images/downtown-dubai/regus-boulevard-plaza-tower-1/4.webp",
      "/images/downtown-dubai/regus-boulevard-plaza-tower-1/5.webp",
      "/images/downtown-dubai/regus-boulevard-plaza-tower-1/6.webp"
    ],
    "source": "https://workin.space/en/united-arab-emirates/dubai/regus-dubai-boulevard-tower-1"
  },
  {
    "id": 11,
    "name": "Workspace Downtown",
    "badge": null,
    "rating": null,
    "area": "Burj Gate & Sheikh Zayed Road",
    "location": "Al Wasl Building, next to Burj Khalifa/Dubai Mall Metro, Sheikh Zayed Road",
    "price": "AED 70",
    "period": "/ Day",
    "priceFormatted": "AED 70 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/workspace-downtown/1.webp",
      "/images/downtown-dubai/workspace-downtown/2.webp",
      "/images/downtown-dubai/workspace-downtown/3.webp",
      "/images/downtown-dubai/workspace-downtown/4.webp",
      "/images/downtown-dubai/workspace-downtown/5.webp",
      "/images/downtown-dubai/workspace-downtown/6.webp"
    ],
    "source": "https://workspacedowntown.com/membership/"
  },
  {
    "id": 12,
    "name": "Regus - Standard Chartered Tower",
    "badge": null,
    "rating": null,
    "area": "Emaar Square",
    "location": "Level 5, Standard Chartered Tower, Emaar Square, Downtown Dubai",
    "price": "AED 1,935",
    "period": "/ Month",
    "priceFormatted": "AED 1,935 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/regus-standard-chartered-tower/1.webp",
      "/images/downtown-dubai/regus-standard-chartered-tower/2.webp",
      "/images/downtown-dubai/regus-standard-chartered-tower/3.webp",
      "/images/downtown-dubai/regus-standard-chartered-tower/4.webp",
      "/images/downtown-dubai/regus-standard-chartered-tower/5.webp",
      "/images/downtown-dubai/regus-standard-chartered-tower/6.webp"
    ],
    "source": "https://workin.space/en/united-arab-emirates/dubai/regus-dubai-downtown"
  }
];

export const finalDowntownDubaiOfficeCards = [
  {
    "id": 13,
    "name": "Zone Seven Business Incubator",
    "badge": null,
    "rating": null,
    "area": "Boulevard Plaza",
    "location": "Office 2503, Boulevard Plaza Tower 1, Sheikh Mohammed bin Rashid Boulevard",
    "price": "AED 250",
    "period": "/ Day",
    "priceFormatted": "AED 250 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/zone-seven-business-incubator/1.webp",
      "/images/downtown-dubai/zone-seven-business-incubator/2.webp",
      "/images/downtown-dubai/zone-seven-business-incubator/3.webp",
      "/images/downtown-dubai/zone-seven-business-incubator/4.webp",
      "/images/downtown-dubai/zone-seven-business-incubator/5.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/zone-seven-business-incubator-llc"
  },
  {
    "id": 14,
    "name": "Corporate Business Hub - Burj Gate",
    "badge": null,
    "rating": null,
    "area": "Burj Gate & Sheikh Zayed Road",
    "location": "48 Burj Gate Tower, Sheikh Zayed Road, Downtown Dubai",
    "price": "AED 8,952",
    "period": "/ Month",
    "priceFormatted": "AED 8,952 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/corporate-business-hub-burj-gate/1.webp",
      "/images/downtown-dubai/corporate-business-hub-burj-gate/2.webp",
      "/images/downtown-dubai/corporate-business-hub-burj-gate/3.webp",
      "/images/downtown-dubai/corporate-business-hub-burj-gate/4.webp",
      "/images/downtown-dubai/corporate-business-hub-burj-gate/5.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/corporate-business-hub-downtown-branch"
  },
  {
    "id": 15,
    "name": "The Coffee - Souk Al Bahar",
    "badge": null,
    "rating": null,
    "area": "Souk Al Bahar",
    "location": "Souk Al Bahar, Downtown Dubai",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/the-coffee-souk-al-bahar/1.webp",
      "/images/downtown-dubai/the-coffee-souk-al-bahar/2.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/the-coffee-souk-al-bahar/cowork"
  },
  {
    "id": 16,
    "name": "Juan Valdez - Dubai Mall",
    "badge": null,
    "rating": 4.9,
    "area": "Dubai Mall",
    "location": "Level LG, Dubai Mall, Downtown Dubai",
    "price": "AED 15",
    "period": "/ Day",
    "priceFormatted": "AED 15 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/juan-valdez-dubai-mall/1.webp",
      "/images/downtown-dubai/juan-valdez-dubai-mall/2.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/juan-valdez-dubai-mall/cowork"
  }
];

export const featuredDowntownDubaiOfficeCards = [
  {
    "id": 17,
    "name": "The Six Cafe - Burj Vista",
    "badge": null,
    "rating": 4.7,
    "area": "Boulevard & Opera District",
    "location": "Burj Vista, Sheikh Mohammed bin Rashid Boulevard",
    "price": "AED 15",
    "period": "/ Day",
    "priceFormatted": "AED 15 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/the-six-cafe-burj-vista/1.webp",
      "/images/downtown-dubai/the-six-cafe-burj-vista/2.webp",
      "/images/downtown-dubai/the-six-cafe-burj-vista/3.webp",
      "/images/downtown-dubai/the-six-cafe-burj-vista/4.webp",
      "/images/downtown-dubai/the-six-cafe-burj-vista/5.webp",
      "/images/downtown-dubai/the-six-cafe-burj-vista/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/the-six-cafe/cowork"
  },
  {
    "id": 18,
    "name": "The Kaf",
    "badge": null,
    "rating": null,
    "area": "Other Downtown",
    "location": "Downtown Dubai",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/the-kaf/1.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/the-kaf/cowork"
  },
  {
    "id": 19,
    "name": "Peet's Coffee - Fashion Avenue",
    "badge": null,
    "rating": null,
    "area": "Dubai Mall",
    "location": "First Floor, Fashion Avenue, Dubai Mall, Downtown Dubai",
    "price": "AED 25",
    "period": "/ Day",
    "priceFormatted": "AED 25 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/peet-s-coffee-fashion-avenue/1.webp",
      "/images/downtown-dubai/peet-s-coffee-fashion-avenue/2.webp",
      "/images/downtown-dubai/peet-s-coffee-fashion-avenue/3.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/peets-coffee-dubai-mall-fashion-avenue/cowork"
  },
  {
    "id": 20,
    "name": "Foundry Downtown",
    "badge": null,
    "rating": null,
    "area": "Boulevard & Opera District",
    "location": "Boulevard Crescent, Downtown Dubai",
    "price": "AED 25",
    "period": "/ Day",
    "priceFormatted": "AED 25 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/foundry-downtown/1.webp",
      "/images/downtown-dubai/foundry-downtown/2.webp",
      "/images/downtown-dubai/foundry-downtown/3.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/coffee-planet-foundry-downtown/cowork"
  },
  {
    "id": 21,
    "name": "Coffee Planet - Fountain Views",
    "badge": null,
    "rating": null,
    "area": "Dubai Mall",
    "location": "Dubai Mall Fountain Views, Boulevard Crescent, Downtown Dubai",
    "price": "AED 25",
    "period": "/ Day",
    "priceFormatted": "AED 25 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/downtown-dubai/coffee-planet-fountain-views/1.webp",
      "/images/downtown-dubai/coffee-planet-fountain-views/2.webp",
      "/images/downtown-dubai/coffee-planet-fountain-views/3.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/coffee-planet-dubai-mall-fountain-views/cowork"
  }
];

export const allDowntownDubaiOfficeCards = [
  ...downtownDubaiOfficeCards,
  ...moreDowntownDubaiOfficeCards,
  ...finalDowntownDubaiOfficeCards,
  ...featuredDowntownDubaiOfficeCards,
];

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with DubaiCoworking',
  subtitle: 'Explore flexible coworking solutions, premium amenities and prime locations across Downtown Dubai',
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

export const topDowntownDubaiCoworkingLocations = [
  {
    "id": 1,
    "name": "Emaar Square",
    "ctaText": "View 3 spaces",
    "image": "/images/downtown-dubai/braymont-offices/1.webp"
  },
  {
    "id": 2,
    "name": "Boulevard Plaza",
    "ctaText": "View 3 spaces",
    "image": "/images/downtown-dubai/regus-boulevard-plaza-tower-1/1.webp"
  },
  {
    "id": 3,
    "name": "Souk Al Bahar",
    "ctaText": "View 2 spaces",
    "image": "/images/downtown-dubai/the-co-spaces-souk-al-bahar/1.webp"
  },
  {
    "id": 4,
    "name": "Dubai Mall",
    "ctaText": "View 4 spaces",
    "image": "/images/downtown-dubai/cloud-spaces-dubai-mall-fountain-views/1.webp"
  },
  {
    "id": 5,
    "name": "Boulevard & Opera District",
    "ctaText": "View 3 spaces",
    "image": "/images/downtown-dubai/the-bureau-opera-grand/1.webp"
  },
  {
    "id": 6,
    "name": "Burj Gate & Sheikh Zayed Road",
    "ctaText": "View 3 spaces",
    "image": "/images/downtown-dubai/workspace-downtown/1.webp"
  },
  {
    "id": 7,
    "name": "Al Mustaqbal Street",
    "ctaText": "View 1 space",
    "image": "/images/downtown-dubai/rove-downtown/1.webp"
  },
  {
    "id": 8,
    "name": "Other Downtown",
    "ctaText": "View 2 spaces",
    "image": "/images/downtown-dubai/oh-my-desk-al-fattan-downtown/1.webp"
  }
];
