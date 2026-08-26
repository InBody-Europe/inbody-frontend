export type FooterLink = {
  label: string;
  href: string;
};

export type FooterGroup = {
  heading: string;
  links: FooterLink[];
};

export const footerColumns: FooterGroup[][] = [
  [
    {
      heading: "Products",
      links: [
        { label: "InBody 270S", href: "/products/inbody-270" },
        { label: "InBody 380", href: "/products/inbody-380" },
        { label: "InBody 580", href: "/products/inbody-580" },
        { label: "InBody 770S", href: "/products/inbody-770" },
        { label: "InBody 970S", href: "/products/inbody-970" },
        { label: "InBody S10", href: "/products/inbody-s10" },
        { label: "InBody BWA 2.0S", href: "/products/inbody-bwa-2" },
        { label: "InBody FRA", href: "/products/inbody-fra" },
        { label: "InBody Touch", href: "/products/inbody-touch" },
        { label: "InBody InGrip", href: "/products/ingrip" },
      ],
    },
  ],
  [
    {
      heading: "Knowledge",
      links: [
        { label: "Body Composition", href: "/body-composition" },
        { label: "InBody Technology", href: "/technology" },
        { label: "InBody Result Sheet", href: "/result-sheet" },
        { label: "Blog", href: "/blog" },
      ],
    },
    {
      heading: "Sectors",
      links: [
        { label: "Medical", href: "/applications/medical" },
        { label: "Fitness", href: "/applications/fitness" },
        { label: "Beauty", href: "/applications/beauty" },
        { label: "Corporate", href: "/applications/corporate-wellness" },
        { label: "Pharmacy", href: "/applications/pharmacy" },
      ],
    },
  ],
  [
    {
      heading: "Customers",
      links: [
        { label: "FAQ", href: "/faq" },
        { label: "Data Integration", href: "/data-integration" },
        { label: "Customer Service", href: "/support" },
        { label: "InBody Academy", href: "/academy" },
        { label: "Shop", href: "/shop" },
        { label: "Career", href: "/job-openings" },
      ],
    },
  ],
];

export const footerPolicies: FooterLink[] = [
  { label: "Terms of use Policy", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Cookies", href: "/cookies" },
];
