import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "PEWAL — Project Ledger and Field Operations",
  description: "Project expenses, workforce records and financial operations for authorized business teams.",
  alternates: { canonical: "/products/pewal" },
  robots: { index: false, follow: true },
};

const capabilities = [
  "Project expense management",
  "Offline-first expense recording",
  "Daily workforce tracking",
  "Manager and worker advances",
  "Owner financial dashboard",
  "Role-based and account-scoped access",
];

export default function PewalPage() {
  return (
    <div className="min-h-screen bg-[#F7F7F5] px-6 pb-28 pt-36 text-[#121212]">
      <BreadcrumbSchema items={[
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: "PEWAL", path: "/products/pewal" }
      ]} />
      <div className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="text-sm text-[#121212]/55">
          <Link href="/products">Products</Link> / PEWAL
        </nav>
        <p className="mt-12 text-xs font-bold uppercase tracking-[.35em] text-[#71896f]">
          A ForgeStack Labs product
        </p>
        <h1 className="mt-5 max-w-4xl text-5xl font-medium tracking-tight md:text-7xl">
          Project expenses, under control.
        </h1>
        <p className="mt-7 max-w-3xl text-lg leading-relaxed text-[#121212]/65">
          PEWAL helps businesses manage project expenses, workforce records,
          advances and financial operations through a connected operational platform.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/products/pewal/privacy" className="rounded-full bg-[#121212] px-6 py-3 text-sm font-medium text-white">
            Read the Privacy Policy
          </Link>
          <Link href="/products/pewal/account-deletion" className="rounded-full border border-[#121212]/15 px-6 py-3 text-sm font-medium">
            Request account deletion
          </Link>
          <a href="mailto:support@forgestacklabs.com" className="rounded-full border border-[#121212]/15 px-6 py-3 text-sm font-medium">
            Contact support
          </a>
        </div>
        <section className="mt-20">
          <h2 className="text-3xl font-medium tracking-tight">PEWAL capabilities</h2>
          <p className="mt-4 text-[#121212]/60">
            Available to authorized business users.
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {capabilities.map((item) => (
              <li key={item} className="rounded-2xl border border-[#121212]/10 bg-white/65 p-5">
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}