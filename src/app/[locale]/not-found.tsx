import { Link } from "@/i18n/navigation";

export default function NotFound() {
  return (
    <main className="section-shell relative z-10 py-40">
      <h1 className="font-display text-4xl">Page not found</h1>
      <Link href="/" className="mt-6 inline-block text-cyan">
        Back home
      </Link>
    </main>
  );
}
