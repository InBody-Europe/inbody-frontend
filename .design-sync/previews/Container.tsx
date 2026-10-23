import { Container } from "../../components/Container";

export function Default() {
  return (
    <Container className="border border-dashed border-[#c7c7c9] py-6">
      <p className="text-body text-ink">
        Content constrained to the site&rsquo;s max-width and horizontal padding.
      </p>
    </Container>
  );
}

export function AsSection() {
  return (
    <Container as="section" className="border border-dashed border-[#c7c7c9] py-6">
      <h2 className="text-h3 font-medium text-ink">Rendered as a section element</h2>
    </Container>
  );
}
