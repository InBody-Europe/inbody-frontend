import { BlogTeaser } from "../../components/BlogTeaser";
import type { BlogTeaserPost } from "../../lib/graphql/blog-teaser";

function placeholder(label: string, w = 640, h = 400) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#E7E7E8"/><text x="50%" y="50%" font-family="sans-serif" font-size="22" fill="#67767F" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const posts: BlogTeaserPost[] = [
  {
    id: "1",
    title: "How body composition analysis supports GLP-1 treatment",
    excerptHtml:
      "<p>Tracking lean mass alongside weight loss helps clinicians spot muscle loss early and adjust care plans.</p>",
    uri: "/blog/body-composition-glp1",
    image: { src: placeholder("Blog 1"), alt: "Clinician reviewing a body composition result sheet", width: 640, height: 400 },
  },
  {
    id: "2",
    title: "InBody in elite sport: what coaches actually track",
    excerptHtml: "<p>Segmental lean analysis, phase angle, and visceral fat trends across a season.</p>",
    uri: "/blog/inbody-elite-sport",
    image: { src: placeholder("Blog 2"), alt: "Athlete during an InBody scan", width: 640, height: 400 },
  },
  {
    id: "3",
    title: "Setting up your first InBody wellness program",
    excerptHtml: "<p>A practical checklist for pharmacies and corporate wellness launches.</p>",
    uri: "/blog/first-wellness-program",
    image: { src: placeholder("Blog 3"), alt: "InBody device in a pharmacy setting", width: 640, height: 400 },
  },
];

export function Default() {
  return (
    <BlogTeaser
      heading="from the InBody blog"
      subheading="Research, case studies, and product updates"
      description="Straight from our clinical and product teams."
      posts={posts}
    />
  );
}

export function NoDescription() {
  return (
    <BlogTeaser
      heading="from the InBody blog"
      subheading="Research, case studies, and product updates"
      description=""
      posts={posts}
    />
  );
}
