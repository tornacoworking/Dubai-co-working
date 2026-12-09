/**
 * Business Bay (Dubai) Coworking Spaces data & sub-area filters.
 *
 * Compiled on 28 November 2026 from public listings: hotdesk.com, letswork.io, workin.space,
 * coworkingfinder.ae, coworkingspaces.me and the operators' own sites (Jetset, Flowork, Centrum,
 * Blue Matrix, Oh My Desk). Each card keeps its `source` URL so it can be re-checked.
 *
 * - price/period: the starting price published on the listing, in its published unit
 *   (Month, Day, Hour or Year). "On Request" when none was found. Prices may exclude VAT.
 * - rating: only where the Letswork listing publishes one.
 * - images: stored in public/images/business-bay, copied from the listing and operator sites.
 *   They belong to those sites or operators: get permission or replace them before going live.
 *   `imageNote` marks photos that do not show that exact centre.
 */
import perfectBannerImage from '../../home/images/cityimages/form-image.jpg';
import customBannerImage from '../../sections/virtual-office-bg.jpg';
import helpBannerImage from '../../home/images/cityimages/business-bay.jpg';

export const businessBayNeighborhoods = [
  "Marasi Drive",
  "Al Mustaqbal Street",
  "Bay Square",
  "Sheikh Zayed Road",
  "Vision Tower",
  "Prime Tower",
  "Opal Tower",
  "Al Khaleej Al Tejari Street",
  "Other Business Bay"
];

export const businessBayOfficeCards = [
  {
    "id": 1,
    "name": "Ascendris - Business Bay",
    "badge": null,
    "rating": null,
    "area": "Marasi Drive",
    "location": "18th Floor, Burlington Tower, Marasi Drive, Business Bay",
    "price": "AED 129",
    "period": "/ Hour",
    "priceFormatted": "AED 129 / Hour",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/ascendris-business-bay/1.webp",
      "/images/business-bay/ascendris-business-bay/2.webp",
      "/images/business-bay/ascendris-business-bay/3.webp",
      "/images/business-bay/ascendris-business-bay/4.webp",
      "/images/business-bay/ascendris-business-bay/5.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/ascendris-business-bay"
  },
  {
    "id": 2,
    "name": "Al Ekhtyar Al Mumayz Business Center",
    "badge": null,
    "rating": null,
    "area": "Al Mustaqbal Street",
    "location": "Iris Bay Tower, Al Mustaqbal Street, Business Bay",
    "price": "AED 45,000",
    "period": "/ Year",
    "priceFormatted": "AED 45,000 / Year",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/al-ekhtyar-al-mumayz-business-center/1.webp",
      "/images/business-bay/al-ekhtyar-al-mumayz-business-center/2.webp",
      "/images/business-bay/al-ekhtyar-al-mumayz-business-center/3.webp",
      "/images/business-bay/al-ekhtyar-al-mumayz-business-center/4.webp",
      "/images/business-bay/al-ekhtyar-al-mumayz-business-center/5.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/al-ekhtyar-al-mumayz-business-center"
  },
  {
    "id": 3,
    "name": "Black Swan Business Centre",
    "badge": null,
    "rating": 4.3,
    "area": "Sheikh Zayed Road",
    "location": "Office 2005, 20th Floor, The Citadel Tower, Business Bay",
    "price": "AED 120",
    "period": "/ Day",
    "priceFormatted": "AED 120 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/black-swan-business-centre/1.webp",
      "/images/business-bay/black-swan-business-centre/2.webp",
      "/images/business-bay/black-swan-business-centre/3.webp",
      "/images/business-bay/black-swan-business-centre/4.webp",
      "/images/business-bay/black-swan-business-centre/5.webp",
      "/images/business-bay/black-swan-business-centre/6.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/black-swan-business-centre"
  },
  {
    "id": 4,
    "name": "Oh My Desk - Bay Square",
    "badge": null,
    "rating": 5,
    "area": "Bay Square",
    "location": "Building 12, Bay Square, Business Bay",
    "price": "AED 950",
    "period": "/ Month",
    "priceFormatted": "AED 950 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/oh-my-desk-bay-square/1.webp",
      "/images/business-bay/oh-my-desk-bay-square/2.webp",
      "/images/business-bay/oh-my-desk-bay-square/3.webp",
      "/images/business-bay/oh-my-desk-bay-square/4.webp",
      "/images/business-bay/oh-my-desk-bay-square/5.webp",
      "/images/business-bay/oh-my-desk-bay-square/6.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/oh-my-desk-business-bay"
  },
  {
    "id": 5,
    "name": "Flowork - Vision Tower",
    "badge": null,
    "rating": null,
    "area": "Vision Tower",
    "location": "Level C, Vision Tower, Business Bay",
    "price": "AED 1,500",
    "period": "/ Month",
    "priceFormatted": "AED 1,500 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/flowork-vision-tower/1.webp",
      "/images/business-bay/flowork-vision-tower/2.webp",
      "/images/business-bay/flowork-vision-tower/3.webp",
      "/images/business-bay/flowork-vision-tower/4.webp",
      "/images/business-bay/flowork-vision-tower/5.webp",
      "/images/business-bay/flowork-vision-tower/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/flowork-vision-tower/cowork"
  },
  {
    "id": 6,
    "name": "Jetset Business Center - Prime Tower",
    "badge": null,
    "rating": 4.8,
    "area": "Prime Tower",
    "location": "20th Floor, Prime Tower, Business Bay",
    "price": "AED 1,800",
    "period": "/ Month",
    "priceFormatted": "AED 1,800 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/jetset-business-center-prime-tower/1.webp",
      "/images/business-bay/jetset-business-center-prime-tower/2.webp",
      "/images/business-bay/jetset-business-center-prime-tower/3.webp",
      "/images/business-bay/jetset-business-center-prime-tower/4.webp",
      "/images/business-bay/jetset-business-center-prime-tower/5.webp",
      "/images/business-bay/jetset-business-center-prime-tower/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/jetset-business-center/cowork"
  },
  {
    "id": 7,
    "name": "Regus - Opal Tower 13",
    "badge": null,
    "rating": null,
    "area": "Opal Tower",
    "location": "13th Floor, Opal Tower, Burj Khalifa Street, Business Bay",
    "price": "AED 5,457",
    "period": "/ Month",
    "priceFormatted": "AED 5,457 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/regus-opal-tower-13/1.webp",
      "/images/business-bay/regus-opal-tower-13/2.webp",
      "/images/business-bay/regus-opal-tower-13/3.webp",
      "/images/business-bay/regus-opal-tower-13/4.webp",
      "/images/business-bay/regus-opal-tower-13/5.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/regus-dubai-opal-tower-13",
    "imageNote": "Regus brand photo"
  },
  {
    "id": 8,
    "name": "Empire One Business Center",
    "badge": null,
    "rating": 5,
    "area": "Al Khaleej Al Tejari Street",
    "location": "23rd Floor, Anantara Business Tower, Al Khaleej Al Tejari 1 Street, Business Bay",
    "price": "AED 150",
    "period": "/ Day",
    "priceFormatted": "AED 150 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/empire-one-business-center/1.webp",
      "/images/business-bay/empire-one-business-center/2.webp",
      "/images/business-bay/empire-one-business-center/3.webp",
      "/images/business-bay/empire-one-business-center/4.webp",
      "/images/business-bay/empire-one-business-center/5.webp",
      "/images/business-bay/empire-one-business-center/6.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/empire-one-business-center"
  }
];

export const moreBusinessBayOfficeCards = [
  {
    "id": 9,
    "name": "Beyond Limits Business Center",
    "badge": null,
    "rating": null,
    "area": "Other Business Bay",
    "location": "19th Floor, Exchange Tower, Business Bay",
    "price": "AED 275",
    "period": "/ Hour",
    "priceFormatted": "AED 275 / Hour",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/beyond-limits-business-center/1.webp",
      "/images/business-bay/beyond-limits-business-center/2.webp",
      "/images/business-bay/beyond-limits-business-center/3.webp",
      "/images/business-bay/beyond-limits-business-center/4.webp",
      "/images/business-bay/beyond-limits-business-center/5.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/beyond-limits-business-center"
  },
  {
    "id": 10,
    "name": "Quantum Executive Business Center",
    "badge": null,
    "rating": null,
    "area": "Marasi Drive",
    "location": "13th Floor, Burlington Tower, Marasi Drive, Business Bay",
    "price": "AED 4,200",
    "period": "/ Month",
    "priceFormatted": "AED 4,200 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/quantum-executive-business-center/1.webp",
      "/images/business-bay/quantum-executive-business-center/2.webp",
      "/images/business-bay/quantum-executive-business-center/3.webp",
      "/images/business-bay/quantum-executive-business-center/4.webp",
      "/images/business-bay/quantum-executive-business-center/5.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/quantum-executive-business-center"
  },
  {
    "id": 11,
    "name": "Expedia Business Centre - Iris Bay",
    "badge": null,
    "rating": null,
    "area": "Al Mustaqbal Street",
    "location": "Level 7, Iris Bay Tower, Al Mustaqbal Street, Business Bay",
    "price": "AED 150",
    "period": "/ Hour",
    "priceFormatted": "AED 150 / Hour",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/expedia-business-centre-iris-bay/1.webp",
      "/images/business-bay/expedia-business-centre-iris-bay/2.webp",
      "/images/business-bay/expedia-business-centre-iris-bay/3.webp",
      "/images/business-bay/expedia-business-centre-iris-bay/4.webp",
      "/images/business-bay/expedia-business-centre-iris-bay/5.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/expedia-business-centres-iris-bay-tower"
  },
  {
    "id": 12,
    "name": "Espada Business Center",
    "badge": null,
    "rating": null,
    "area": "Sheikh Zayed Road",
    "location": "31st Floor, Single Business Tower, Sheikh Zayed Road, Business Bay",
    "price": "AED 105",
    "period": "/ Hour",
    "priceFormatted": "AED 105 / Hour",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/espada-business-center/1.webp",
      "/images/business-bay/espada-business-center/2.webp",
      "/images/business-bay/espada-business-center/3.webp",
      "/images/business-bay/espada-business-center/4.webp",
      "/images/business-bay/espada-business-center/5.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/espada-business-center-business-bay"
  },
  {
    "id": 13,
    "name": "UNBOX - Bay Square",
    "badge": null,
    "rating": 4.5,
    "area": "Bay Square",
    "location": "2nd Floor, Building 4, Bay Square, Business Bay",
    "price": "AED 150",
    "period": "/ Day",
    "priceFormatted": "AED 150 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/unbox-bay-square/1.webp",
      "/images/business-bay/unbox-bay-square/2.webp",
      "/images/business-bay/unbox-bay-square/3.webp",
      "/images/business-bay/unbox-bay-square/4.webp",
      "/images/business-bay/unbox-bay-square/5.webp",
      "/images/business-bay/unbox-bay-square/6.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/unbox-bay-square"
  },
  {
    "id": 14,
    "name": "RSO Workplace - Sobha Sapphire",
    "badge": null,
    "rating": null,
    "area": "Al Khaleej Al Tejari Street",
    "location": "Level 11, Sobha Sapphire, Al Khaleej Al Tejari Street, Business Bay",
    "price": "AED 160",
    "period": "/ Hour",
    "priceFormatted": "AED 160 / Hour",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/rso-workplace-sobha-sapphire/1.webp",
      "/images/business-bay/rso-workplace-sobha-sapphire/2.webp",
      "/images/business-bay/rso-workplace-sobha-sapphire/3.webp",
      "/images/business-bay/rso-workplace-sobha-sapphire/4.webp",
      "/images/business-bay/rso-workplace-sobha-sapphire/5.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/rso-workplace-business-bay"
  },
  {
    "id": 15,
    "name": "RAG Biz HQ",
    "badge": null,
    "rating": null,
    "area": "Other Business Bay",
    "location": "Addiyar Building, Al Wasl Area, Business Bay",
    "price": "AED 3,150",
    "period": "/ Month",
    "priceFormatted": "AED 3,150 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/rag-biz-hq/1.webp",
      "/images/business-bay/rag-biz-hq/2.webp",
      "/images/business-bay/rag-biz-hq/3.webp",
      "/images/business-bay/rag-biz-hq/4.webp",
      "/images/business-bay/rag-biz-hq/5.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/rag-biz-hq"
  },
  {
    "id": 16,
    "name": "NW Business Centre",
    "badge": null,
    "rating": null,
    "area": "Marasi Drive",
    "location": "The Burlington Tower, Marasi Drive, Business Bay",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/nw-business-centre/1.webp",
      "/images/business-bay/nw-business-centre/2.webp",
      "/images/business-bay/nw-business-centre/3.webp",
      "/images/business-bay/nw-business-centre/4.webp",
      "/images/business-bay/nw-business-centre/5.webp",
      "/images/business-bay/nw-business-centre/6.webp"
    ],
    "source": "https://coworkingfinder.ae/coworking-Space/nw-business-centre-office-space-business-bay-dubai/"
  }
];

export const finalBusinessBayOfficeCards = [
  {
    "id": 17,
    "name": "Centrum Spaces - The Bay Gate",
    "badge": null,
    "rating": null,
    "area": "Al Mustaqbal Street",
    "location": "The Bay Gate Tower, Al Mustaqbal Street, Business Bay",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/centrum-spaces-the-bay-gate/1.webp",
      "/images/business-bay/centrum-spaces-the-bay-gate/2.webp",
      "/images/business-bay/centrum-spaces-the-bay-gate/3.webp",
      "/images/business-bay/centrum-spaces-the-bay-gate/4.webp",
      "/images/business-bay/centrum-spaces-the-bay-gate/5.webp",
      "/images/business-bay/centrum-spaces-the-bay-gate/6.webp"
    ],
    "source": "https://www.centrumspaces.com/business-bay-dubai"
  },
  {
    "id": 18,
    "name": "Regus - Single Business Tower",
    "badge": null,
    "rating": null,
    "area": "Sheikh Zayed Road",
    "location": "35th Floor, Single Business Tower, Sheikh Zayed Road",
    "price": "AED 512",
    "period": "/ Day",
    "priceFormatted": "AED 512 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/regus-single-business-tower/1.webp",
      "/images/business-bay/regus-single-business-tower/2.webp",
      "/images/business-bay/regus-single-business-tower/3.webp",
      "/images/business-bay/regus-single-business-tower/4.webp",
      "/images/business-bay/regus-single-business-tower/5.webp",
      "/images/business-bay/regus-single-business-tower/6.webp"
    ],
    "source": "https://workin.space/en/united-arab-emirates/dubai/regus-dubai-single-business-tower",
    "imageNote": "Regus brand photo"
  },
  {
    "id": 19,
    "name": "Upside",
    "badge": null,
    "rating": 4.5,
    "area": "Other Business Bay",
    "location": "Business Bay",
    "price": "AED 150",
    "period": "/ Day",
    "priceFormatted": "AED 150 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/upside/1.webp",
      "/images/business-bay/upside/2.webp",
      "/images/business-bay/upside/3.webp",
      "/images/business-bay/upside/4.webp",
      "/images/business-bay/upside/5.webp",
      "/images/business-bay/upside/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/upside/cowork"
  },
  {
    "id": 20,
    "name": "Expedia Business Centre - Clover Bay",
    "badge": null,
    "rating": null,
    "area": "Marasi Drive",
    "location": "2nd Floor, Clover Bay Tower, Marasi Drive, Business Bay",
    "price": "AED 100",
    "period": "/ Hour",
    "priceFormatted": "AED 100 / Hour",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/expedia-business-centre-clover-bay/1.webp",
      "/images/business-bay/expedia-business-centre-clover-bay/2.webp",
      "/images/business-bay/expedia-business-centre-clover-bay/3.webp",
      "/images/business-bay/expedia-business-centre-clover-bay/4.webp",
      "/images/business-bay/expedia-business-centre-clover-bay/5.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/expedia-business-centre-clover-bay"
  }
];

export const featuredBusinessBayOfficeCards = [
  {
    "id": 21,
    "name": "Fuze Cafe - Al Habtoor City",
    "badge": null,
    "rating": null,
    "area": "Sheikh Zayed Road",
    "location": "Al Habtoor City, Business Bay",
    "price": "AED 25",
    "period": "/ Day",
    "priceFormatted": "AED 25 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/fuze-cafe-al-habtoor-city/1.webp",
      "/images/business-bay/fuze-cafe-al-habtoor-city/2.webp",
      "/images/business-bay/fuze-cafe-al-habtoor-city/3.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/fuze-cafe-al-habtoor-city-specialty-coffee/cowork"
  },
  {
    "id": 22,
    "name": "Mama Shelter Dubai",
    "badge": null,
    "rating": 4.6,
    "area": "Other Business Bay",
    "location": "Business Bay",
    "price": "AED 25",
    "period": "/ Day",
    "priceFormatted": "AED 25 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/mama-shelter-dubai/1.webp",
      "/images/business-bay/mama-shelter-dubai/2.webp",
      "/images/business-bay/mama-shelter-dubai/3.webp",
      "/images/business-bay/mama-shelter-dubai/4.webp",
      "/images/business-bay/mama-shelter-dubai/5.webp",
      "/images/business-bay/mama-shelter-dubai/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/mama-shelter-dubai/cowork"
  },
  {
    "id": 23,
    "name": "Satguru Business Center",
    "badge": null,
    "rating": null,
    "area": "Marasi Drive",
    "location": "XL Tower, Marasi Drive, Business Bay",
    "price": "AED 105",
    "period": "/ Hour",
    "priceFormatted": "AED 105 / Hour",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/satguru-business-center/1.webp",
      "/images/business-bay/satguru-business-center/2.webp",
      "/images/business-bay/satguru-business-center/3.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/satguru-business-center"
  },
  {
    "id": 24,
    "name": "Jones Social - Business Bay",
    "badge": null,
    "rating": 5,
    "area": "Other Business Bay",
    "location": "Embassy Suites by Hilton, Business Bay",
    "price": "AED 20",
    "period": "/ Day",
    "priceFormatted": "AED 20 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/jones-social-business-bay/1.webp",
      "/images/business-bay/jones-social-business-bay/2.webp",
      "/images/business-bay/jones-social-business-bay/3.webp",
      "/images/business-bay/jones-social-business-bay/4.webp",
      "/images/business-bay/jones-social-business-bay/5.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/jones-social-best-restaurant-bar-business-bay/cowork"
  }
];

export const pageTwoBusinessBayOfficeCards = [
  {
    "id": 25,
    "name": "Regus - Empire Heights",
    "badge": null,
    "rating": null,
    "area": "Marasi Drive",
    "location": "8th Floor, Empire Heights Tower, Marasi Drive, Business Bay",
    "price": "AED 3,638",
    "period": "/ Month",
    "priceFormatted": "AED 3,638 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/regus-empire-heights/3.webp",
      "/images/business-bay/regus-empire-heights/1.webp",
      "/images/business-bay/regus-empire-heights/2.webp",
      "/images/business-bay/regus-empire-heights/4.webp",
      "/images/business-bay/regus-empire-heights/5.webp",
      "/images/business-bay/regus-empire-heights/6.webp"
    ],
    "source": "https://workin.space/en/united-arab-emirates/dubai/hq-dubai-empire-heights",
    "imageNote": "Regus brand photo"
  },
  {
    "id": 26,
    "name": "Holiday Inn Business Bay",
    "badge": null,
    "rating": 5,
    "area": "Marasi Drive",
    "location": "Marasi Drive, Business Bay",
    "price": "AED 15",
    "period": "/ Day",
    "priceFormatted": "AED 15 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/holiday-inn-business-bay/1.webp",
      "/images/business-bay/holiday-inn-business-bay/2.webp",
      "/images/business-bay/holiday-inn-business-bay/3.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/holiday-inn-business-bay/cowork"
  },
  {
    "id": 27,
    "name": "Hotel Indigo Dubai Downtown",
    "badge": null,
    "rating": 4.7,
    "area": "Marasi Drive",
    "location": "Marasi Drive, Business Bay",
    "price": "AED 45",
    "period": "/ Day",
    "priceFormatted": "AED 45 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/hotel-indigo-dubai-downtown/1.webp",
      "/images/business-bay/hotel-indigo-dubai-downtown/2.webp",
      "/images/business-bay/hotel-indigo-dubai-downtown/3.webp",
      "/images/business-bay/hotel-indigo-dubai-downtown/4.webp",
      "/images/business-bay/hotel-indigo-dubai-downtown/5.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/hotel-indigo-dubai-downtown/cowork"
  },
  {
    "id": 28,
    "name": "Isola Space - The Lana Promenade",
    "badge": null,
    "rating": null,
    "area": "Marasi Drive",
    "location": "The Lana Promenade, Marasi Drive, Business Bay",
    "price": "AED 25",
    "period": "/ Day",
    "priceFormatted": "AED 25 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/isola-space-the-lana-promenade/1.webp",
      "/images/business-bay/isola-space-the-lana-promenade/2.webp",
      "/images/business-bay/isola-space-the-lana-promenade/3.webp",
      "/images/business-bay/isola-space-the-lana-promenade/4.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/isola-space-business-bay-the-lana-promenade/cowork"
  },
  {
    "id": 29,
    "name": "Jetset Business Center - Regal Tower",
    "badge": null,
    "rating": null,
    "area": "Al Mustaqbal Street",
    "location": "18th Floor, Regal Tower, Al Mustaqbal Street, Business Bay",
    "price": "AED 3,000",
    "period": "/ Month",
    "priceFormatted": "AED 3,000 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/jetset-business-center-regal-tower/1.webp",
      "/images/business-bay/jetset-business-center-regal-tower/2.webp",
      "/images/business-bay/jetset-business-center-regal-tower/3.webp",
      "/images/business-bay/jetset-business-center-regal-tower/4.webp",
      "/images/business-bay/jetset-business-center-regal-tower/5.webp",
      "/images/business-bay/jetset-business-center-regal-tower/6.webp"
    ],
    "source": "https://www.jetsetbc.com/services/coworking"
  },
  {
    "id": 30,
    "name": "Blue Matrix Business Center",
    "badge": null,
    "rating": null,
    "area": "Prime Tower",
    "location": "Offices 2701-2708, Prime Tower, Business Bay",
    "price": "AED 60,000",
    "period": "/ Year",
    "priceFormatted": "AED 60,000 / Year",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/blue-matrix-business-center/1.webp",
      "/images/business-bay/blue-matrix-business-center/2.webp",
      "/images/business-bay/blue-matrix-business-center/3.webp",
      "/images/business-bay/blue-matrix-business-center/4.webp",
      "/images/business-bay/blue-matrix-business-center/5.webp"
    ],
    "source": "https://coworkingfinder.ae/coworking-Space/blue-matrix-business-center-luxury-coworking-space-dubai-business-bay/"
  },
  {
    "id": 31,
    "name": "HQ - Opal Tower 14",
    "badge": null,
    "rating": null,
    "area": "Opal Tower",
    "location": "14th Floor, Opal Tower, Burj Khalifa Street, Business Bay",
    "price": "AED 99",
    "period": "/ Hour",
    "priceFormatted": "AED 99 / Hour",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/regus-opal-tower-13/3.webp",
      "/images/business-bay/regus-opal-tower-13/1.webp",
      "/images/business-bay/regus-opal-tower-13/2.webp",
      "/images/business-bay/regus-opal-tower-13/4.webp",
      "/images/business-bay/regus-opal-tower-13/5.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/hq-dubai-opal-tower-14",
    "imageNote": "Regus brand photo"
  },
  {
    "id": 32,
    "name": "Forward UAE",
    "badge": null,
    "rating": null,
    "area": "Other Business Bay",
    "location": "Office 513, Blue Bay Tower, Al Abraj Street, Business Bay",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/business-bay/forward-uae/1.webp"
    ],
    "source": "https://coworkingspaces.me/dubai/d400/",
    "imageNote": "Area photo: Business Bay"
  }
];

export const pageTwoMoreBusinessBayOfficeCards = [];

export const allBusinessBayOfficeCards = [
  ...businessBayOfficeCards,
  ...moreBusinessBayOfficeCards,
  ...finalBusinessBayOfficeCards,
  ...featuredBusinessBayOfficeCards,
  ...pageTwoBusinessBayOfficeCards,
  ...pageTwoMoreBusinessBayOfficeCards,
];

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with DubaiCoworking',
  subtitle: 'Explore flexible coworking solutions, premium amenities and prime locations across Business Bay',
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

export const paginationData = { initialPage: 1, totalPages: 2 };

export const topBusinessBayCoworkingLocations = [
  {
    "id": 1,
    "name": "Marasi Drive",
    "ctaText": "View 9 spaces",
    "image": "/images/business-bay/ascendris-business-bay/1.webp"
  },
  {
    "id": 2,
    "name": "Al Mustaqbal Street",
    "ctaText": "View 4 spaces",
    "image": "/images/business-bay/centrum-spaces-the-bay-gate/1.webp"
  },
  {
    "id": 3,
    "name": "Bay Square",
    "ctaText": "View 2 spaces",
    "image": "/images/business-bay/oh-my-desk-bay-square/1.webp"
  },
  {
    "id": 4,
    "name": "Sheikh Zayed Road",
    "ctaText": "View 4 spaces",
    "image": "/images/business-bay/black-swan-business-centre/1.webp"
  },
  {
    "id": 5,
    "name": "Vision Tower",
    "ctaText": "View 1 space",
    "image": "/images/business-bay/flowork-vision-tower/1.webp"
  },
  {
    "id": 6,
    "name": "Prime Tower",
    "ctaText": "View 2 spaces",
    "image": "/images/business-bay/jetset-business-center-prime-tower/1.webp"
  },
  {
    "id": 7,
    "name": "Opal Tower",
    "ctaText": "View 2 spaces",
    "image": "/images/business-bay/regus-opal-tower-13/1.webp"
  },
  {
    "id": 8,
    "name": "Al Khaleej Al Tejari Street",
    "ctaText": "View 2 spaces",
    "image": "/images/business-bay/rso-workplace-sobha-sapphire/1.webp"
  },
  {
    "id": 9,
    "name": "Other Business Bay",
    "ctaText": "View 6 spaces",
    "image": "/images/business-bay/upside/1.webp"
  }
];
