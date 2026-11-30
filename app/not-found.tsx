import { EmptyState } from "@/components/ui/states";

export default function NotFound() {
  return (
    <section className="bg-bg py-24">
      <div className="container-page max-w-xl">
        <EmptyState
          title="Page not found"
          description="The page you were looking for does not exist or has moved. Use the navigation above or return to the home page."
          action={{ label: "Go to home page", href: "/" }}
        />
      </div>
    </section>
  );
}
