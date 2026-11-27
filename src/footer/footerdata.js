// ============================================================================
// QUICK LINKS: NAVBAR TABS & LINK HELPERS
// Used by Footer.jsx (Quick links columns)
// ============================================================================
// Navbar tabs and their links, shared by the navbar and the footer "Quick links"
export const navItems = [
  { name: 'Coworking'},
  { name: 'Virtual Office'},
  { name: 'Business Plans'},
  { name: 'List Your Space Free'}
];

export const navLinkLabel = (link) =>
  link.replace('#', '').replace('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase());

export const navLinkTarget = (item, link) => (item.name === 'Coworking' ? '/coworking' : link);

// ============================================================================
// 15. FOOTER QUICK LINKS & DIRECTORY DATA (ALL 18 CITIES)
// Displayed under the platform description on the Home page
// Features:
//  - Company brand logo & brief narrative
//  - 3 columns of Quick Links covering all 18 top cities from the top hero grid
// ============================================================================
export const footerQuickLinksData = {
  brand: {
    name: "DubaiCoworking",
    description: "DubaiCoworking is Dubai's leading marketplace for flexible workspaces, delivering tailored, ready-to-move-in office solutions to startups, freelancers and corporate teams. Our network covers coworking spaces, private offices, meeting rooms and virtual offices across Dubai's main business districts and free zones, with transparent pricing and zero brokerage."
  },
  columns: [
    {
      id: "col-1",
      title: "Quick links",
      cities: [
        "Business Bay",
        "Downtown Dubai",
        "DIFC",
        "Jumeirah Lake Towers",
        "Dubai Marina",
        "Internet City"
      ]
    },
    {
      id: "col-2",
      title: "Quick links",
      cities: [
        "Media City",
        "Sheikh Zayed Road",
        "Deira",
        "Bur Dubai",
        "Al Barsha",
        "Silicon Oasis"
      ]
    },
    {
      id: "col-3",
      title: "Quick links",
      cities: [
        "Jumeirah",
        "Design District",
        "Al Quoz",
        "Palm Jumeirah",
        "Dubai South",
        "Meydan"
      ]
    }
  ]
};


