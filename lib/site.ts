export const SITE_URL = "https://redcat.lk";

// Add verified phone/address details when available.
export const CONTACT = {
  phone: null as string | null,
  whatsapp: null as string | null,
  address: null as string | null,
};

export const STATS = {
  expressPoints: "930+",
  regionalHubs: 57,
  districts: 25,
};

// Switch on when the customer tracking system or franchise applications are ready for public launch.
export const FEATURES = {
  tracking: false,
  franchiseApplications: false,
};

export const HUB_MAP_HREF = "/#hubs";
export const FRANCHISE_OPTIONS_HREF = "/dealers#roles";
export const HUB_APPLICATION_HREF = "/dealers/hub-franchise";
export const POINT_APPLICATION_HREF = "/dealers/point/application";
export const FRANCHISE_APPLICATION_LINKS = FEATURES.franchiseApplications
  ? [
      { href: HUB_APPLICATION_HREF, label: "Apply for a regional hub" },
      { href: POINT_APPLICATION_HREF, label: "Apply for a RedCat Point" },
    ]
  : [];

export function hubMapHref(hubId: string) {
  return `/?hub=${encodeURIComponent(hubId)}#hubs`;
}

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/hr", label: "Careers" },
  { href: FRANCHISE_OPTIONS_HREF, label: "Franchise" },
  { href: "/social-impact", label: "Social Impact" },
];
