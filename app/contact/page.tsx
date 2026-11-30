import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/layout/CtaBand";
import { TextLink } from "@/components/ui/Button";
import { DevPlaceholder } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/motion";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { company } from "@/data/site";
import { enquiryForm } from "@/data/forms";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Fleetronix Systems Private Limited about cargo protection, vehicle tracking, control-tower monitoring, analytics, integration or partnership.",
};

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line/60 bg-bg ambient-burgundy">
        <div className="container-page grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:py-24">
          {/* Contact information */}
          <div>
            <Stagger trigger="mount" stagger={0.15}>
              <StaggerItem as="p" className="text-sm font-medium text-rose">
                Contact Fleetronix
              </StaggerItem>
              <StaggerItem>
                <h1 className="mt-4 text-h1 font-semibold text-fg">Let&rsquo;s talk about your logistics.</h1>
              </StaggerItem>
              <StaggerItem>
                <p className="mt-5 max-w-lg text-lead text-fg-2">
                  Tell us what you need to protect, track and improve. We reply to every enquiry.
                </p>
              </StaggerItem>
            </Stagger>

            <Stagger
              as="dl"
              trigger="mount"
              stagger={0.09}
              className="mt-10 flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:gap-x-10 sm:gap-y-6"
            >
              <StaggerItem className="flex gap-3">
                <span className="mt-0.5 shrink-0 text-rose">
                  <Icon name="building" size={22} />
                </span>
                <div>
                  <dt className="text-sm text-fg-muted">Company</dt>
                  <dd className="mt-1 text-sm font-medium text-fg">{company.legalName}</dd>
                </div>
              </StaggerItem>
              <StaggerItem className="flex gap-3">
                <span className="mt-0.5 shrink-0 text-rose">
                  <Icon name="mail" size={22} />
                </span>
                <div>
                  <dt className="text-sm text-fg-muted">Email</dt>
                  <dd className="mt-1 text-sm font-medium">
                    <a href={`mailto:${company.email}`} className="text-link">
                      {company.email}
                    </a>
                  </dd>
                </div>
              </StaggerItem>
              {company.phone ? (
                <StaggerItem className="flex gap-3">
                  <span className="mt-0.5 shrink-0 text-rose">
                    <Icon name="headset" size={22} />
                  </span>
                  <div>
                    <dt className="text-sm text-fg-muted">Phone</dt>
                    <dd className="mt-1 text-sm font-medium">
                      <a href={company.phoneHref} className="text-link">
                        {company.phone}
                      </a>
                    </dd>
                  </div>
                </StaggerItem>
              ) : null}
              <StaggerItem className="flex gap-3">
                <span className="mt-0.5 shrink-0 text-rose">
                  <Icon name="pin" size={22} />
                </span>
                <div>
                  <dt className="text-sm text-fg-muted">Office address</dt>
                  <dd className="mt-1 text-sm font-medium text-fg">
                    {company.address ? (
                      company.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))
                    ) : (
                      <>
                        <span className="text-fg-2">To be confirmed</span>
                        <DevPlaceholder className="mt-2" label="Approved address to be added" />
                      </>
                    )}
                  </dd>
                </div>
              </StaggerItem>
            </Stagger>

            {/* Office location */}
            <FadeIn trigger="view" distance={20}>
              <div className="mt-10 overflow-hidden rounded-xl border border-line bg-card">
                <div className="relative aspect-[16/10] w-full sm:aspect-[16/9]">
                  <iframe
                    src={company.mapEmbedUrl}
                    title="Map showing the Fleetronix Systems Private Limited office in Gachibowli, Hyderabad"
                    className="absolute inset-0 h-full w-full border-0 grayscale-[35%] contrast-[1.05] transition-[filter] duration-(--duration-slow) hover:grayscale-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
                <div className="flex flex-col gap-2 p-4 text-sm sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-fg-2">Janardhan Hills, Gachibowli, Hyderabad</span>
                  <a
                    href={company.mapLink}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-link group/link inline-flex items-center gap-1.5 text-sm font-medium"
                  >
                    Open in Google Maps
                    <Icon
                      name="arrow-right"
                      size={14}
                      className="transition-transform duration-(--duration-base) ease-(--ease-out-soft) group-hover/link:translate-x-1"
                    />
                  </a>
                </div>
              </div>
            </FadeIn>

            {/* Demo prompt: image sits behind the copy so the card grows with its text on small screens. */}
            <FadeIn trigger="view" distance={20} delay={0.1}>
              <div className="group relative mt-10 overflow-hidden rounded-xl border border-line bg-card">
                <div className="absolute inset-0" aria-hidden>
                  <Image
                    src="/images/seal-container.jpg"
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 520px, 100vw"
                    className="object-cover object-right opacity-80 transition-transform duration-[900ms] ease-(--ease-out-soft) group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-card via-card/95 to-card/40 sm:via-card/70 sm:to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-b from-card via-card/50 to-transparent" />
                </div>
                <div className="relative flex min-h-48 flex-col justify-center p-6 sm:min-h-56 sm:p-8">
                  <p className="text-sm font-medium text-rose">Prefer a product walkthrough?</p>
                  <h2 className="mt-2 max-w-xs text-h3 font-semibold text-fg">See how Fleetronix fits into your operations.</h2>
                  <TextLink href="/book-demo" arrow className="mt-4">
                    Book a Demo
                  </TextLink>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Enquiry form */}
          <FadeIn delay={0.35} distance={24}>
            <div
              id="enquiry"
              className="scroll-mt-24 rounded-xl border border-line bg-card p-5 shadow-(--shadow-card) sm:p-8"
            >
              <h2 className="text-h2 font-semibold text-fg">{enquiryForm.heading}</h2>
              <p className="mt-2 text-base text-fg-2">{enquiryForm.intro}</p>
              <div className="mt-8">
                <EnquiryForm />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <CtaBand
        title="Would you rather see it first?"
        description="A tailored walkthrough of sealing, tracking, alerts and reporting on a real trip."
        primary={{ label: "Book a Demo", href: "/book-demo" }}
      />
    </>
  );
}
