import Image from "next/image";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";
import { DevPlaceholder } from "./Badge";
import type { ProductPreview } from "@/types";

interface ScreenshotFrameProps {
  preview: ProductPreview;
  className?: string;
  priority?: boolean;
}

/**
 * Browser-style frame for product screenshots. Renders a labelled placeholder
 * frame until an approved screenshot is supplied via `preview.src`.
 */
export function ScreenshotFrame({ preview, className, priority = false }: ScreenshotFrameProps) {
  return (
    <figure className={cn("group", className)}>
      <div className="overflow-hidden rounded-lg border border-line bg-card shadow-(--shadow-card) transition-[border-color,box-shadow,transform] duration-(--duration-base) ease-(--ease-out-soft) group-hover:border-rose/40 group-hover:shadow-(--shadow-glow) motion-safe:group-hover:-translate-y-0.5">
        <div className="flex items-center gap-1.5 border-b border-line bg-bg-alt px-3 py-2" aria-hidden>
          <span className="size-2 rounded-full bg-line-input/70" />
          <span className="size-2 rounded-full bg-line-input/50" />
          <span className="size-2 rounded-full bg-line-input/30" />
          <span className="ml-3 h-4 flex-1 rounded-xs bg-bg/80" />
        </div>
        <div className="relative aspect-[16/10] w-full bg-bg">
          {preview.src ? (
            <Image
              src={preview.src}
              alt={`${preview.title} screenshot: ${preview.caption}`}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover object-top"
              priority={priority}
            />
          ) : (
            <div className="tracking-grid absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
              <span className="inline-flex size-12 items-center justify-center rounded-md border border-line bg-card text-rose">
                <Icon name={preview.icon} size={24} />
              </span>
              <p className="text-sm font-medium text-fg">{preview.title} screenshot</p>
              <DevPlaceholder label="Approved screenshot to be added" />
            </div>
          )}
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-fg-2">
        <span className="font-medium text-fg">{preview.title}.</span> {preview.caption}
      </figcaption>
    </figure>
  );
}
