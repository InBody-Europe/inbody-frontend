import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section
      className="relative flex min-h-[calc(100svh-var(--navbar-height))] items-center overflow-hidden bg-white py-20 sm:py-28"
      aria-labelledby="not-found-heading"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(139deg, #F6F7F9 0%, #E8E8EA 49.84%, #F6F7F9 100.33%)",
        }}
        aria-hidden
      />

      <Container className="relative z-10 flex w-full flex-col items-center text-center">
        <p className="text-h4 font-[700] text-primary">404</p>
        <h1 id="not-found-heading" className="mt-4 max-w-xl text-balance text-h1">
          <span className="!font-[300] text-ink">Page </span>
          <span className="!font-[700] text-primary">not found</span>
        </h1>
        <p className="mt-5 max-w-md text-body text-ink-muted">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Button href="/" variant="primary" size="lg">
            Back to home
          </Button>
          <Button href="/product-overview" variant="secondary" size="lg">
            View products
          </Button>
        </div>
      </Container>
    </section>
  );
}
