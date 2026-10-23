import { Button } from "../../components/ui/Button";

export function Primary() {
  return <Button>Request a quote</Button>;
}

export function Secondary() {
  return <Button variant="secondary">Learn more</Button>;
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
  return <Button href="/product-overview">View products</Button>;
}

export function Disabled() {
  return (
    <Button disabled>Unavailable</Button>
  );
}
