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
        { label: "InBody 270S", href: "/product/inbody-270s" },
        { label: "InBody 380", href: "/product/inbody-380" },
        { label: "InBody 580", href: "/product/inbody-580" },
        { label: "InBody 770S", href: "/product/inbody-770s" },
        { label: "InBody 970S", href: "/product/inbody-970s" },
        { label: "InBody S10", href: "/product/inbody-s10" },
        { label: "InBody BWA2.0S", href: "/product/inbody-bwa2-0s" },
        { label: "InBody FRA", href: "/product/inbody-fra" },
        { label: "InBody BSM 170", href: "/product/inbody-bsm-170" },
        { label: "InBody BPBIO 750", href: "/product/inbody-bpbio-750" },
        { label: "InBody InGrip", href: "/product/inbody-ingrip" },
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
