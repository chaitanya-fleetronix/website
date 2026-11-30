import Image from "next/image";
import { TextLink } from "@/components/ui/Button";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/motion";
import { companyIntro } from "@/data/home";

export function CompanyIntro() {
  return (
    <section className="relative overflow-hidden border-t border-line/60 bg-white/3" aria-labelledby="company-heading">
      {/* Photograph: beside the copy on wide screens, a dimmed backdrop on small ones. */}
      <FadeIn
        trigger="view"
        from="none"
        duration={1}
        className="pointer-events-none absolute inset-0 lg:inset-y-0 lg:left-auto lg:right-0 lg:w-1/2"
      >
        <div className="absolute inset-0" aria-hidden>
          <Image
            src="/images/road-dusk.jpg"
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover opacity-30 lg:opacity-60"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-bg-alt via-bg-alt/80 to-bg-alt lg:hidden" />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-bg-alt via-bg-alt/70 to-transparent lg:block" />
        </div>
      </FadeIn>
      <div className="container-page relative py-16 sm:py-20 lg:py-24">
        <Stagger stagger={0.12} className="max-w-xl">
          <StaggerItem>
            <h2 id="company-heading" className="text-h2 font-semibold text-fg">
              {companyIntro.headline}
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="mt-5 text-base leading-relaxed text-fg-2 sm:text-lg">{companyIntro.body}</p>
          </StaggerItem>
          <StaggerItem>
            <TextLink href="/about" arrow className="mt-6">
              About Fleetronix
            </TextLink>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
