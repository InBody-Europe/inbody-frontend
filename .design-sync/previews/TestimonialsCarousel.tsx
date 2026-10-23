import { TestimonialsCarousel } from "../../components/TestimonialsCarousel";
import type { Testimonial } from "../../lib/graphql/testimonials";

function placeholder(label: string, w = 176, h = 176) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="100%" height="100%" fill="#D1D2D4"/><text x="50%" y="50%" font-family="sans-serif" font-size="18" fill="#474745" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Dr. Maria Lindqvist",
    quoteParagraphs: [
      "The segmental lean analysis changed how we counsel patients through GLP-1 treatment.",
      "We can show muscle preservation in a single visit.",
    ],
    avatar: { src: placeholder("MLq"), alt: "Dr. Maria Lindqvist" },
  },
  {
    id: "2",
    name: "Tom Reyes, Head Coach",
    quoteParagraphs: ["InBody gives our athletes objective numbers they trust, every two weeks."],
    avatar: { src: placeholder("TR"), alt: "Tom Reyes" },
  },
  {
    id: "3",
    name: "Anke Devos, Pharmacist",
    quoteParagraphs: ["A five-minute scan became our most requested in-store service."],
    avatar: null,
  },
];

export function Default() {
  return <TestimonialsCarousel testimonials={testimonials} themeSlug="medical" />;
}

export function FitnessTheme() {
  return (
    <TestimonialsCarousel
      testimonials={testimonials}
      themeSlug="fitness"
      headingLine="What our"
      headingHighlight="athletes say..."
    />
  );
}
