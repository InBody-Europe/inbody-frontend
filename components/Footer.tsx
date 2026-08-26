import Link from "next/link";
import { Container } from "@/components/Container";
import { FooterMark } from "@/components/FooterMark";
import { PhoneIcon, PinIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { footerColumns, footerPolicies, type FooterLink } from "@/lib/footer";

function FooterNavLink({ link }: { link: FooterLink }) {
  return (
    <Link
      href={link.href}
      className="text-mega-item transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
    >
      {link.label}
    </Link>
  );
}

export function Footer() {
  const [products, knowledge, customers] = footerColumns;

  return (
    <footer className="footer-shell relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <FooterMark />
      </div>

      <Container className="relative z-10 flex flex-col justify-center py-16 lg:min-h-[859px] lg:py-24">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:gap-x-10 lg:grid-cols-4 lg:gap-x-12 lg:gap-y-0">
          <Reveal delay={0}>
            <nav aria-label="Products">
              {products.map((group) => (
                <div key={group.heading}>
                  <h2 className="text-footer-heading">{group.heading}</h2>
                  <ul className="mt-3 flex flex-col gap-1">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <FooterNavLink link={link} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </Reveal>

          <Reveal delay={80}>
            <nav aria-label="Knowledge and sectors" className="flex flex-col gap-10">
              {knowledge.map((group) => (
                <div key={group.heading}>
                  <h2 className="text-footer-heading">{group.heading}</h2>
                  <ul className="mt-3 flex flex-col gap-1">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <FooterNavLink link={link} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </Reveal>

          <Reveal delay={160}>
            <nav aria-label="Customers" className="flex flex-col">
              {customers.map((group) => (
                <div key={group.heading}>
                  <h2 className="text-footer-heading">{group.heading}</h2>
                  <ul className="mt-3 flex flex-col gap-1">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <FooterNavLink link={link} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <ul className="mt-10 flex flex-col gap-1">
                {footerPolicies.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-footer-heading transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:text-[#7d1627] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>

          <Reveal delay={240}>
            <div>
              <h2 className="text-footer-heading">Contact</h2>
              <p className="mt-3 text-mega-item font-bold text-ink">
                InBody European Headquarters
              </p>
              <div className="mt-4 flex gap-3">
                <PinIcon className="mt-1 shrink-0 text-primary" />
                <address className="not-italic text-mega-item text-ink">
                  Gyroscoopweg 122
                  <br />
                  1042 AZ Amsterdam
                  <br />
                  The Netherlands
                </address>
              </div>
              <a
                href="tel:+31202386080"
                className="mt-5 flex items-center gap-3 text-mega-item text-ink transition-colors duration-[var(--duration-fast)] ease-[var(--ease-out)] hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary motion-reduce:transition-none"
              >
                <PhoneIcon className="shrink-0 text-primary" />
                +31 20 2386080
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </footer>
  );
}
