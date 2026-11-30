import Link from "next/link";
import { company, footerLinks, legalLinks } from "@/data/site";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line bg-bg-alt">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-fg-2">{company.intro}</p>
          </div>

          <nav aria-label="Footer">
            <p className="text-sm font-semibold text-fg">Pages</p>
            <ul className="mt-3 flex flex-col gap-2">
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block text-sm text-fg-2 transition-[color,transform] duration-(--duration-fast) ease-(--ease-out-soft) hover:text-rose motion-safe:hover:translate-x-0.5"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-sm font-semibold text-fg">Contact</p>
            <address className="mt-3 flex flex-col gap-2 text-sm not-italic text-fg-2">
              <span>{company.legalName}</span>
              <a
                href={`mailto:${company.email}`}
                className="inline-flex items-center gap-2 transition-colors duration-(--duration-fast) hover:text-rose"
              >
                <Icon name="mail" size={16} />
                {company.email}
              </a>
              {company.phone ? (
                <a
                  href={company.phoneHref}
                  className="inline-flex items-center gap-2 transition-colors duration-(--duration-fast) hover:text-rose"
                >
                  <Icon name="headset" size={16} />
                  {company.phone}
                </a>
              ) : null}
              {company.address ? (
                <span className="flex items-start gap-2">
                  <span className="mt-0.5 shrink-0">
                    <Icon name="pin" size={16} />
                  </span>
                  <span>
                    {company.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </span>
              ) : null}
            </address>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button href="/book-demo" size="sm">
                Book a Demo
              </Button>
              <Button href="/contact#enquiry" size="sm" variant="secondary">
                Send an enquiry
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-fg-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.legalName}. All rights reserved.
          </p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-5 gap-y-1">
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors duration-(--duration-fast) hover:text-rose"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
