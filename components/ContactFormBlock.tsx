import Link from "next/link";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { GravityForm } from "@/components/gravity-forms/GravityForm";
import type { ContactFormBlockData } from "@/lib/graphql/contact-form";

// Homepage contact block — copy left, Gravity Form on a band that bleeds right.
export function ContactFormBlock({
  headingLine1,
  headingHighlight,
  description,
  supportLink,
  form,
}: ContactFormBlockData) {
  return (
    <section
      className="overflow-x-hidden bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="contact-form-heading"
    >
      <Container>
        <Reveal>
          <div className="grid items-start gap-10 lg:grid-cols-[396px_minmax(0,1fr)] lg:gap-12 xl:gap-16">
            <div className="mx-auto min-w-0 max-w-[396px] text-center lg:mx-0 lg:text-left">
              <h2
                id="contact-form-heading"
                className="text-[length:var(--text-h2)] leading-[var(--text-h2-lh)] font-[300] text-ink"
              >
                <span className="block">{headingLine1}</span>
                <span className="block font-[700] text-primary">
                  {headingHighlight}
                </span>
              </h2>

              {description.length > 0 ? (
                <div className="mt-5 space-y-4 text-body text-ink-muted sm:mt-6">
                  {description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              ) : null}

              {supportLink ? (
                <p className="mt-5 text-body text-ink-muted sm:mt-6">
                  <Link
                    href={supportLink.url}
                    className="underline underline-offset-4 transition-colors duration-[var(--duration-button)] ease-[var(--ease-button)] hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {supportLink.title}
                  </Link>
                </p>
              ) : null}
            </div>

            <div className="relative min-w-0">
              <div
                className="pointer-events-none absolute inset-y-0 left-0 z-0 w-screen rounded-l-[20px] bg-surface-muted"
                aria-hidden
              />
              <div className="relative z-10 py-8 pl-6 sm:py-10 sm:pl-8 lg:py-12 lg:pl-12 lg:pr-0">
                <GravityForm form={form} />
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
