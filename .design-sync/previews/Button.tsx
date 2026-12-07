import { Button } from "../../components/ui/Button";

export function Primary() {
  return <Button variant="primary">Request a quote</Button>;
}

export function Secondary() {
  return <Button variant="secondary">Learn more</Button>;
}

export function Ghost() {
  return (
    <div className="bg-ink p-6">
      <Button variant="ghost">Explore</Button>
    </div>
  );
}

export function Sizes() {
  return (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}

export function AsLink() {
  return <Button href="/product-overview" variant="primary">
    View products
  </Button>;
}

export function Disabled() {
  return <Button variant="primary" disabled>
    Unavailable
  </Button>;
}
