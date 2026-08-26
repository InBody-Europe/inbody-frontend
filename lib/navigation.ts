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

export const navigation: NavItem[] = [
  {
    label: "About Us",
    hasDropdown: true,
    columns: [
      {
        groups: [
          group(
            "Company",
            [
              { label: "About Us", href: "/about-us" },
              { label: "Events", href: "/events" },
              { label: "Testing Location:" },
              { label: "Find a location", href: "/find-a-location", indent: true, icon: "arrow" },
              { label: "Register a location", href: "/register-a-location", indent: true, icon: "arrow" },
              { label: "How to Order", href: "/how-to-order" },
              { label: "Job Openings", href: "/job-openings" },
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
              { label: "Support Centre", href: "/support" },
              { label: "FAQ", href: "/faq" },
              { label: "InBody Data Integration", href: "/data-integration" },
              { label: "Safety and Sanitation Tips", href: "/safety-and-sanitation" },
              { label: "InBody Academy", href: "/academy" },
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
              { label: "How to make money with InBody", href: "/how-to-make-money", icon: "download" },
              { label: "Result Sheet Interpretation Guide", href: "/result-sheet", icon: "download" },
              { label: "InBody and the Immune System", href: "/immune-system", icon: "download" },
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
          group("Software Solutions", [
            { label: "InBody Data Integration", href: "/data-integration" },
          ], "software"),
          group("InBody Academy", [
            { label: "Online Course Registration", href: "/academy/register" },
          ], "academy"),
        ],
      },
    ],
  },
  {
    label: "Applications",
    hasDropdown: true,
    columns: [
      {
        groups: [
          group("Health And Wellness", [
            { label: "Fitness", href: "/applications/fitness" },
            { label: "Corporate Wellness", href: "/applications/corporate-wellness" },
            { label: "Pharmacy", href: "/applications/pharmacy" },
            { label: "Beauty", href: "/applications/beauty" },
            { label: "Medical", href: "/applications/medical" },
          ], "wellness"),
        ],
      },
      {
        groups: [
          group("Medical and Clinical", [
            { label: "Bariatrics", href: "/applications/bariatrics" },
            { label: "Cardiology", href: "/applications/cardiology" },
            { label: "Diabetes", href: "/applications/diabetes" },
            { label: "Intensive Care", href: "/applications/intensive-care" },
            { label: "Frailty and Aging", href: "/applications/frailty-and-aging" },
            { label: "Pediatrics", href: "/applications/pediatrics" },
            { label: "Lymphedema", href: "/applications/lymphedema" },
            { label: "Disease Prevention", href: "/applications/disease-prevention" },
            { label: "Nephrology", href: "/applications/nephrology" },
            { label: "Oncology", href: "/applications/oncology" },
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
