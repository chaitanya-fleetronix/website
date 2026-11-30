import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { HeroSceneLoader } from "@/components/3d/HeroSceneLoader";
import { hero } from "@/data/home";

/**
 * Home hero. Copy and actions are server-rendered and sit above the visual
 * layer; the 3D scene loads independently and never intercepts the pointer.
 * The copy enters line by line on first paint.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line/60">
      <HeroSceneLoader />

      <div className="container-page relative">
        <div className="flex min-h-[calc(100svh-4rem)] max-h-[56rem] flex-col justify-center py-16 sm:py-24 lg:min-h-[40rem]">
          <Stagger trigger="mount" stagger={0.16} className="max-w-2xl">
            <StaggerItem as="p" className="text-sm font-medium text-rose">
              {hero.kicker}
            </StaggerItem>
            <StaggerItem>
              <h1 className="mt-4 text-display font-semibold text-fg">{hero.headline}</h1>
            </StaggerItem>
            <StaggerItem>
              <p className="mt-6 max-w-xl text-lead text-fg-2">{hero.supporting}</p>
            </StaggerItem>
            <StaggerItem className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="/book-demo" size="lg" className="w-full sm:w-auto">
                Book a Demo
              </Button>
              <Button href="/solutions" size="lg" variant="secondary" className="w-full sm:w-auto">
                Explore Our Solution
              </Button>
            </StaggerItem>
          </Stagger>

          <Stagger
            as="ul"
            trigger="mount"
            stagger={0.09}
            className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-fg-2 sm:mt-14"
            aria-label="What Fleetronix delivers"
          >
            {hero.highlights.map((h) => (
              <StaggerItem as="li" key={h.label} className="inline-flex items-center gap-2">
                <span className="text-rose">
                  <Icon name={h.icon} size={18} />
                </span>
                {h.label}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
