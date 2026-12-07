import type { ColumnIconName, ItemIconName } from "@/components/icons";

export type NavLink = {
  label: string;
  href?: string;
  indent?: boolean;
  hasIcon?: boolean;
  icon?: ItemIconName;
};

export type NavGroup = {
  heading: string;
  icon?: ColumnIconName;
  links: NavLink[];
};

export type NavColumn = {
  groups: NavGroup[];
};

export type NavItem = {
  label: string;
  href?: string;
  hasDropdown?: boolean;
  columns?: NavColumn[];
};

function group(heading: string, links: NavLink[], icon?: NavGroup["icon"]): NavGroup {
  return { heading, icon, links };
}

/** LookinBody Web Cloud — NL vs UK/FR/DE. Default UK (EN). Set NEXT_PUBLIC_SITE_MARKET=nl|uk|fr|de. */
function lookinBodyCloudHref() {
  const market = (process.env.NEXT_PUBLIC_SITE_MARKET ?? "uk").toLowerCase();
  return market === "nl" || market === "nld"
    ? "https://nld.lookinbody.com/"
    : "https://gbr.lookinbody.com/";
}

export const navigation: NavItem[] = [
  {
    label: "About Us",
    href: "/about-us",
    hasDropdown: true,
    columns: [
      {
        groups: [
          group(
            "Company",
            [
              { label: "About Us", href: "/about-us" },
              { label: "Testing Location:" },
              { label: "Find a location", href: "/find-a-location", indent: true, icon: "arrow" },
              { label: "Register a location", href: "/register-a-location", indent: true, icon: "arrow" },
              { label: "Job Openings", href: "https://career.inbody.com/" },
              { label: "Contact Us", href: "/contact" },
            ],
            "company",
          ),
        ],
      },
      {
        groups: [
          group(
            "Support",
            [
              { label: "FAQ", href: "/faq" },
              { label: "InBody Academy", href: "https://academyeu.inbody.com/" },
            ],
            "support",
          ),
        ],
      },
      {
        groups: [
          group(
            "How It Works",
            [
              { label: "What is Body Composition?", href: "/body-composition" },
              { label: "InBody Technology", href: "/technology" },
            ],
            "howItWorks",
          ),
        ],
      },
      {
        groups: [
          group(
            "Follow us",
            [
              { label: "InBody Blog", href: "/blog", icon: "blog" },
              { label: "LinkedIn", href: "#", icon: "linkedin" },
              { label: "Instagram", href: "#", icon: "instagram" },
              { label: "Facebook", href: "#", icon: "facebook" },
              { label: "YouTube", href: "#", icon: "youtube" },
              { label: "Subscribe", href: "#", icon: "subscribe" },
            ],
            "followUs",
          ),
        ],
      },
    ],
  },
  {
    label: "Products",
    href: "/product-overview",
    hasDropdown: true,
    columns: [
      {
        groups: [
          group("Body Composition Analyzers", [
            { label: "InBody 270S", href: "/product/inbody-270s" },
            { label: "InBody 380", href: "/product/inbody-380" },
            { label: "InBody 580", href: "/product/inbody-580" },
            { label: "InBody 770S", href: "/product/inbody-770s" },
            { label: "InBody 970S", href: "/product/inbody-970s" },
            { label: "InBody S10", href: "/product/inbody-s10" },
            { label: "InBody BWA2.0S", href: "/product/inbody-bwa2-0s" },
            { label: "InBody FRA", href: "/product/inbody-fra" },
            { label: "InBody BSM 170", href: "/product/inbody-bsm-170" },
          ], "analyzers"),
          group("Hand Dynamometer", [
            { label: "InBody InGrip", href: "/product/inbody-ingrip" },
          ], "dynamometer"),
        ],
      },
      {
        groups: [
          group("Blood Pressure Monitors", [
            { label: "InBody BPBIO 750", href: "/product/inbody-bpbio-750" },
          ], "bloodPressure"),
          group(
            "Software Solutions",
            [
              {
                label: "lookinBody Web Cloud Database Management",
                href: lookinBodyCloudHref(),
              },
              { label: "lookinBody Web", href: "/lookinbody-web" },
              { label: "InBody App", href: "/inbody-app" },
              { label: "InBody Touch", href: "/product/inbody-touch" },
            ],
            "software",
          ),
          group("InBody Academy", [
            { label: "Online Courses Registration", href: "https://academyeu.inbody.com/" },
          ], "academy"),
        ],
      },
    ],
  },
  {
    label: "Applications",
    href: "/sector",
    hasDropdown: true,
    columns: [
      {
        groups: [
          group("Health And Wellness", [
            { label: "Fitness", href: "/sector/fitness" },
            { label: "Corporate Wellness", href: "/sector/corporate" },
            { label: "Pharmacy", href: "/sector/pharmacy" },
            { label: "Beauty", href: "/sector/beauty" },
            { label: "Medical", href: "/sector/medical" },
          ], "wellness"),
        ],
      },
      {
        groups: [
          group("Medical and Clinical", [
            { label: "Cardiology", href: "/sector/medical/cardiology" },
            { label: "Diabetes", href: "/sector/medical/diabetes" },
            { label: "Geriatrics", href: "/sector/medical/geriatrics" },
            { label: "Lymphology", href: "/sector/medical/lymphology" },
            { label: "Nephrology", href: "/sector/medical/nephrology" },
            { label: "Nutritional Medicine", href: "/sector/medical/nutritional-medicine" },
            { label: "Preventive Healthcare", href: "/sector/medical/preventive-healthcare" },
            { label: "Research", href: "/sector/medical/research" },
            { label: "Sports Medicine", href: "/sector/medical/sports-medicine" },
            {
              label: "Physiotherapy and Rehabilitation",
              href: "/sector/medical/physiotherapy",
            },
          ], "clinical"),
        ],
      },
    ],
  },
  { label: "Shop", href: "/shop" },
];

export function navGroups(item: NavItem) {
  return item.columns?.flatMap((column) => column.groups) ?? [];
}

export function isActivePath(pathname: string, href?: string) {
  if (!href || href === "#") return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function isItemActive(pathname: string, item: NavItem) {
  if (isActivePath(pathname, item.href)) return true;
  return navGroups(item).some((group) =>
    group.links.some((link) => isActivePath(pathname, link.href)),
  );
}

export type SearchHit = {
  label: string;
  href: string;
  group?: string;
};

export function searchableLinks() {
  const hits: SearchHit[] = [];
  const seen = new Set<string>();

  function add(label: string, href: string, group?: string) {
    if (!href || href === "#" || seen.has(href)) return;
    seen.add(href);
    hits.push({ label, href, group });
  }

  for (const item of navigation) {
    add(item.label, item.href ?? "");
    for (const group of navGroups(item)) {
      for (const link of group.links) {
        add(link.label, link.href ?? "", group.heading);
      }
    }
  }

  return hits;
}

export function filterSearchHits(query: string, limit = 8) {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];

  return searchableLinks()
    .filter(
      (hit) =>
        hit.label.toLowerCase().includes(needle) ||
        hit.group?.toLowerCase().includes(needle),
    )
    .slice(0, limit);
}
