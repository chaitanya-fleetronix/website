import Image from "next/image";
import { IconTile } from "@/components/ui/Card";
import { FadeIn, Stagger, StaggerItem } from "@/components/ui/motion";
import { useCases, vehicleNote } from "@/data/solutions";

export function UseCases() {
  return (
    <div>
      <Stagger as="ul" stagger={0.14} className="grid gap-5 lg:grid-cols-2">
        {useCases.map((u) => (
          <StaggerItem
            as="li"
            key={u.id}
            effect="scale"
            className="group relative overflow-hidden rounded-lg border border-line bg-card"
          >
            <div className="relative aspect-[16/9] w-full sm:aspect-[16/7]">
              {u.image ? (
                <Image
                  src={u.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="object-cover opacity-75 transition-transform duration-[900ms] ease-(--ease-out-soft) group-hover:scale-[1.04]"
                  loading="lazy"
                />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
            </div>
            <div className="relative -mt-12 p-5 sm:p-6">
              <IconTile name={u.icon} className="glass" />
              <h3 className="mt-4 text-h3 font-semibold text-fg">{u.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-2">{u.description}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
      <FadeIn trigger="view" as="p" className="mt-5 text-sm text-fg-2" distance={10}>
        {vehicleNote}
      </FadeIn>
    </div>
  );
}
