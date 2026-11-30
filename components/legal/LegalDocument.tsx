import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { FadeIn } from "@/components/ui/motion";
import { LegalTableOfContents } from "./LegalTableOfContents";
import type { LegalBlock, LegalDocument as LegalDocumentData } from "@/types";

/** Stable anchor id derived from a heading's text. */
function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

/** One unique id per heading block (repeated titles such as "Definitions" get a numeric suffix). */
function assignHeadingIds(blocks: LegalBlock[]): (string | undefined)[] {
  const used = new Map<string, number>();
  return blocks.map((b) => {
    if (b.type !== "heading") return undefined;
    const base = slugify(b.text);
    const n = (used.get(base) ?? 0) + 1;
    used.set(base, n);
    return n === 1 ? base : `${base}-${n}`;
  });
}

function Block({ block, id }: { block: LegalBlock; id?: string }) {
  switch (block.type) {
    case "heading": {
      return block.level === 2 ? (
        <h2 id={id} className="scroll-mt-28 pt-4 text-h3 font-semibold text-fg first:pt-0 sm:text-[1.5rem]">
          {block.text}
        </h2>
      ) : (
        <h3 id={id} className="scroll-mt-28 pt-2 text-[1.0625rem] font-semibold text-fg">
          {block.text}
        </h3>
      );
    }
    case "paragraph":
      return (
        <p className={block.emphasis ? "font-medium text-fg" : "text-fg-2"}>{block.text}</p>
      );
    case "list":
      return (
        <ul className="flex flex-col gap-2 pl-1">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3 text-fg-2">
              <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-rose" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "definitions":
      return (
        <dl className="grid gap-4 rounded-lg border border-line bg-card p-5 sm:grid-cols-[minmax(10rem,14rem)_1fr] sm:gap-x-6 sm:gap-y-4 sm:p-6">
          {block.items.map((item) => (
            <div key={item.term} className="contents">
              <dt className="text-sm font-semibold text-fg sm:text-[0.9375rem]">{item.term}</dt>
              <dd className="text-sm text-fg-2 sm:text-[0.9375rem]">{item.description}</dd>
            </div>
          ))}
        </dl>
      );
  }
}

/** Long-form legal page: hero, in-page contents on wide screens, and the verbatim document. */
export function LegalDocument({ document }: { document: LegalDocumentData }) {
  const ids = assignHeadingIds(document.blocks);
  const sections = document.blocks.flatMap((b, i) =>
    b.type === "heading" && b.level === 2 && ids[i] ? [{ id: ids[i], label: b.text }] : [],
  );

  return (
    <>
      <PageHero kicker="Legal" title={document.title} description={document.description}>
        <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
          {document.effectiveDate ? (
            <div>
              <dt className="text-fg-muted">Effective date</dt>
              <dd className="mt-0.5 font-medium text-fg">{document.effectiveDate}</dd>
            </div>
          ) : null}
          <div>
            <dt className="text-fg-muted">Applies to</dt>
            <dd className="mt-0.5 font-medium text-fg">Fleetronix Systems Pvt Ltd and www.fleetronix.io</dd>
          </div>
        </dl>
      </PageHero>

      <section className="border-b border-line/60 bg-bg py-12 sm:py-16 lg:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
          {sections.length > 1 ? <LegalTableOfContents sections={sections} /> : <div className="hidden lg:block" />}

          <FadeIn distance={16} duration={0.8} className="min-w-0">
            <article className="flex max-w-3xl flex-col gap-5 text-[0.9375rem] leading-relaxed sm:text-base">
              {document.intro ? <p className="text-lead text-fg-2">{document.intro}</p> : null}
              {document.blocks.map((block, i) => (
                <Block key={i} block={block} id={ids[i]} />
              ))}
            </article>
          </FadeIn>
        </div>
      </section>

      <CtaBand
        title="Questions about this document?"
        description="Write to us and we will respond to every enquiry."
        primary={{ label: "Contact us", href: "/contact#enquiry" }}
        secondary={{ label: "Book a Demo", href: "/book-demo" }}
      />
    </>
  );
}
