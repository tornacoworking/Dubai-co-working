/**
 * Deira Coworking Spaces data & sub-area filters.
 *
 * Compiled on 8 December 2026 from public listings (letswork.io, hotdesk.com, workin.space).
 * Each card keeps its `source` URL so it can be re-checked.
 *
 * - price/period: a starting price published on the source, in its published unit (Day, Month or Year).
 *   Regus Deira City Centre lists no coworking desk on workin.space, so its price is the private office
 *   monthly rate; Spaces Jewel of the Creek lists workspace "On request". Hotdesk prices are the venue's own
 *   desk listing (Al Basma: yearly flexi desk with Ejari; Alliance: smallest monthly serviced office).
 *   Prices may exclude VAT.
 * - rating: only where the Letswork or Hotdesk listing publishes one.
 * - images: stored locally in public/images/deira, downloaded from the listing and operator sites.
 *   They belong to those sites or operators: get permission or replace them before going live.
 */
import perfectBannerImage from '../../home/images/cityimages/form-image.jpg';
import customBannerImage from '../../sections/virtual-office-bg.jpg';
import helpBannerImage from '../../home/images/cityimages/deira.jpg';

export const deiraNeighborhoods = [
  "Port Saeed & City Centre",
  "Business Village",
  "Al Garhoud",
  "Baniyas & Rigga"
];

export const deiraOfficeCards = [
  {
    "id": 1,
    "name": "Regus - Deira City Centre",
    "badge": null,
    "rating": null,
    "area": "Port Saeed & City Centre",
    "location": "Port Saeed Road, next to Pullman City Centre Hotel, Deira",
    "price": "AED 3,990",
    "period": "/ Month",
    "priceFormatted": "AED 3,990 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/deira/regus-deira-city-centre/1.webp",
      "/images/deira/regus-deira-city-centre/2.webp",
      "/images/deira/regus-deira-city-centre/3.webp",
      "/images/deira/regus-deira-city-centre/4.webp",
      "/images/deira/regus-deira-city-centre/5.webp",
      "/images/deira/regus-deira-city-centre/6.webp"
    ],
    "source": "https://workin.space/en/united-arab-emirates/dubai/regus-dubai-deira-city-center"
  },
  {
    "id": 2,
    "name": "Spaces - Jewel of the Creek",
    "badge": null,
    "rating": null,
    "area": "Port Saeed & City Centre",
    "location": "1st Floor, Towers M2 & M3, Marriott Marquis, Jewel of the Creek, Port Saeed",
    "price": "On Request",
    "period": "",
    "priceFormatted": "On Request",
    "ctaText": "Get Quote",
    "images": [
      "/images/deira/spaces-jewel-of-the-creek/1.webp",
      "/images/deira/spaces-jewel-of-the-creek/2.webp",
      "/images/deira/spaces-jewel-of-the-creek/3.webp",
      "/images/deira/spaces-jewel-of-the-creek/4.webp",
      "/images/deira/spaces-jewel-of-the-creek/5.webp",
      "/images/deira/spaces-jewel-of-the-creek/6.webp"
    ],
    "source": "https://workin.space/en/united-arab-emirates/dubai/spaces-dubai-deira-jewel-of-the-creek"
  },
  {
    "id": 3,
    "name": "Phygital Business Center",
    "badge": null,
    "rating": null,
    "area": "Business Village",
    "location": "6th Floor, Business Village Block A, Port Saeed, Deira",
    "price": "AED 100",
    "period": "/ Day",
    "priceFormatted": "AED 100 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/deira/phygital-business-center/1.webp",
      "/images/deira/phygital-business-center/2.webp",
      "/images/deira/phygital-business-center/3.webp",
      "/images/deira/phygital-business-center/4.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/phygital-business-center-llc"
  },
  {
    "id": 4,
    "name": "DBS Corporate Services",
    "badge": null,
    "rating": 5,
    "area": "Al Garhoud",
    "location": "Offices 613, 810 & 811, Al Fattan Plaza, Al Garhoud",
    "price": "AED 80",
    "period": "/ Day",
    "priceFormatted": "AED 80 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/deira/dbs-corporate-services/1.webp",
      "/images/deira/dbs-corporate-services/2.webp",
      "/images/deira/dbs-corporate-services/3.webp",
      "/images/deira/dbs-corporate-services/4.webp",
      "/images/deira/dbs-corporate-services/5.webp",
      "/images/deira/dbs-corporate-services/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/dbs-corporate-services/cowork"
  },
  {
    "id": 5,
    "name": "The PLACE Business Center - Dubai Chambers",
    "badge": null,
    "rating": null,
    "area": "Baniyas & Rigga",
    "location": "Dubai Chambers of Commerce, Baniyas Street, Deira",
    "price": "AED 126",
    "period": "/ Day",
    "priceFormatted": "AED 126 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/deira/the-place-dubai-chambers/1.webp",
      "/images/deira/the-place-dubai-chambers/2.webp",
      "/images/deira/the-place-dubai-chambers/3.webp",
      "/images/deira/the-place-dubai-chambers/4.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/the-place-business-center"
  },
  {
    "id": 6,
    "name": "Rove City Centre",
    "badge": null,
    "rating": 4.8,
    "area": "Port Saeed & City Centre",
    "location": "19B Street, near Deira City Centre, Deira",
    "price": "AED 30",
    "period": "/ Day",
    "priceFormatted": "AED 30 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/deira/rove-city-centre/1.webp",
      "/images/deira/rove-city-centre/2.webp",
      "/images/deira/rove-city-centre/3.webp",
      "/images/deira/rove-city-centre/4.webp",
      "/images/deira/rove-city-centre/5.webp",
      "/images/deira/rove-city-centre/6.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/rove-city-centre/cowork"
  },
  {
    "id": 7,
    "name": "Alliance Business Centers - Business Village",
    "badge": null,
    "rating": null,
    "area": "Business Village",
    "location": "Floor 4, Block B, Entrance 2, Business Village, Al Maktoum Road, Deira",
    "price": "AED 2,100",
    "period": "/ Month",
    "priceFormatted": "AED 2,100 / Month",
    "ctaText": "Get Quote",
    "images": [
      "/images/deira/alliance-business-centers-deira/1.webp",
      "/images/deira/alliance-business-centers-deira/2.webp",
      "/images/deira/alliance-business-centers-deira/3.webp",
      "/images/deira/alliance-business-centers-deira/4.webp",
      "/images/deira/alliance-business-centers-deira/5.webp",
      "/images/deira/alliance-business-centers-deira/6.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/alliance-business-centers-network-deira-branch-bus"
  },
  {
    "id": 8,
    "name": "Excelsa Cafe",
    "badge": null,
    "rating": 4.8,
    "area": "Al Garhoud",
    "location": "Shop 10, Airport View Building, Al Garhoud",
    "price": "AED 30",
    "period": "/ Day",
    "priceFormatted": "AED 30 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/deira/excelsa-cafe/1.webp",
      "/images/deira/excelsa-cafe/2.webp",
      "/images/deira/excelsa-cafe/3.webp",
      "/images/deira/excelsa-cafe/4.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/excelsa-cafe/cowork"
  }
];

export const moreDeiraOfficeCards = [
  {
    "id": 9,
    "name": "Dhanguard Business Center - Deira",
    "badge": null,
    "rating": null,
    "area": "Baniyas & Rigga",
    "location": "Al Marfa Tower, 6B Street, Rigga Al Buteen, Deira",
    "price": "AED 150",
    "period": "/ Day",
    "priceFormatted": "AED 150 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/deira/dhanguard-business-center-deira/1.webp",
      "/images/deira/dhanguard-business-center-deira/2.webp",
      "/images/deira/dhanguard-business-center-deira/3.webp",
      "/images/deira/dhanguard-business-center-deira/4.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/dhanguard-business-center-2"
  },
  {
    "id": 10,
    "name": "Aloft Dubai Creek",
    "badge": null,
    "rating": 4.8,
    "area": "Port Saeed & City Centre",
    "location": "Aloft Dubai Creek, by Deira City Centre",
    "price": "AED 20",
    "period": "/ Day",
    "priceFormatted": "AED 20 / Day",
    "ctaText": "Get Quote",
    "images": [
      "/images/deira/aloft-dubai-creek/1.webp",
      "/images/deira/aloft-dubai-creek/2.webp",
      "/images/deira/aloft-dubai-creek/3.webp",
      "/images/deira/aloft-dubai-creek/4.webp"
    ],
    "source": "https://www.letswork.io/venues/united-arab-emirates/dubai/aloft-dubai-creek/cowork"
  },
  {
    "id": 11,
    "name": "Al Basma Business Center",
    "badge": null,
    "rating": null,
    "area": "Al Garhoud",
    "location": "Floor 1, Block B, Al Kazim Building, Garhoud Street, near GGICO Metro",
    "price": "AED 8,500",
    "period": "/ Year",
    "priceFormatted": "AED 8,500 / Year",
    "ctaText": "Get Quote",
    "images": [
      "/images/deira/al-basma-business-center/1.webp",
      "/images/deira/al-basma-business-center/2.webp",
      "/images/deira/al-basma-business-center/3.webp",
      "/images/deira/al-basma-business-center/4.webp",
      "/images/deira/al-basma-business-center/5.webp",
      "/images/deira/al-basma-business-center/6.webp"
    ],
    "source": "https://www.hotdesk.com/workspaces/united-arab-emirates/dubai/al-basma-business-center"
  }
];

export const finalDeiraOfficeCards = [];

export const featuredDeiraOfficeCards = [];

export const allDeiraOfficeCards = [
  ...deiraOfficeCards,
  ...moreDeiraOfficeCards,
  ...finalDeiraOfficeCards,
  ...featuredDeiraOfficeCards,
];

export const perfectWorkspaceBanner = {
  title: 'Discover your perfect workspace with DubaiCoworking',
  subtitle: 'Explore flexible coworking solutions, premium amenities and prime locations across Deira',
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

export const topDeiraCoworkingLocations = [
  {
    "id": 1,
    "name": "Port Saeed & City Centre",
    "ctaText": "View 4 spaces",
    "image": "/images/deira/regus-deira-city-centre/1.webp"
  },
  {
    "id": 2,
    "name": "Business Village",
    "ctaText": "View 2 spaces",
    "image": "/images/deira/phygital-business-center/1.webp"
  },
  {
    "id": 3,
    "name": "Al Garhoud",
    "ctaText": "View 3 spaces",
    "image": "/images/deira/dbs-corporate-services/1.webp"
  },
  {
    "id": 4,
    "name": "Baniyas & Rigga",
    "ctaText": "View 2 spaces",
    "image": "/images/deira/the-place-dubai-chambers/1.webp"
  }
];
