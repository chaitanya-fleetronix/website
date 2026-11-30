import { LogoGrid } from "@/components/ui/LogoGrid";
import { clientLogos } from "@/data/home";

export function TrustedClients() {
  return (
    <section className="border-t border-line/60 bg-white/3 py-12 sm:py-14" aria-labelledby="clients-heading">
      <div className="container-page grid gap-6 lg:grid-cols-[14rem_1fr] lg:items-center">
        <div>
          <h2 id="clients-heading" className="text-h3 font-semibold text-fg">
            Trusted clients
          </h2>
          <p className="mt-1 text-sm text-fg-2">
            45+ clients, from regional TMT manufacturers to Fortune 500 companies.
          </p>
        </div>
        <LogoGrid logos={clientLogos} />
      </div>
    </section>
  );
}
