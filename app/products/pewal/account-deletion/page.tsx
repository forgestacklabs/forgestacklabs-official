import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "PEWAL Account and Data Deletion",
  description: "How to request PEWAL account deactivation and personal data deletion.",
  alternates: { canonical: "/products/pewal/account-deletion" },
};

export default function PewalAccountDeletionPage() {
  return (
    <div className="min-h-screen bg-[#F7F7F5] px-6 pb-28 pt-36 text-[#121212]">
      <div className="mx-auto max-w-4xl">
        <nav aria-label="Breadcrumb" className="text-sm text-[#121212]/55">
          <Link href="/products/pewal">PEWAL</Link> / Account deletion
        </nav>
        <p className="mt-12 text-xs font-bold uppercase tracking-[.35em] text-[#71896f]">
          PEWAL privacy and support
        </p>
        <h1 className="mt-5 text-5xl font-medium tracking-tight md:text-6xl">
          Account and data deletion
        </h1>
        <div className="mt-12 space-y-6">
          <section className="rounded-[2rem] border border-[#121212]/10 bg-white/65 p-7 md:p-9">
            <h2 className="text-2xl font-medium">How to submit a request</h2>
            <ol className="mt-5 list-decimal space-y-4 pl-5 text-sm leading-7">
              <li>Contact your organization&apos;s PEWAL administrator for account deactivation and offboarding.</li>
              <li>Alternatively, email support@forgestacklabs.com with the subject PEWAL Data Deletion Request.</li>
              <li>Include your organization name, registered user name or identifier, and the scope of your request.</li>
            </ol>
          </section>
          <section className="rounded-[2rem] border border-[#121212]/10 bg-white/65 p-7 md:p-9">
            <h2 className="text-2xl font-medium">Processing and retention</h2>
            <p className="mt-5 text-sm leading-7">
              We verify your identity and organization authority and fulfill
              eligible deletion or anonymization requests within 30 days.
              Certain organization-owned financial ledger entries and audit
              records may be retained as required by statutory obligations.
            </p>
            <p className="mt-4 text-sm leading-7">
              Signing out does not necessarily remove encrypted offline records
              or pending synchronization operations. Local application data can
              be removed through approved device-data clearing or uninstallation.
            </p>
          </section>
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <a href="mailto:support@forgestacklabs.com?subject=PEWAL%20Data%20Deletion%20Request" className="rounded-full bg-[#121212] px-6 py-3 text-sm font-medium text-white">
            Submit deletion request
          </a>
          <Link href="/products/pewal/privacy#data-deletion" className="rounded-full border border-[#121212]/15 px-6 py-3 text-sm font-medium">
            Read full deletion policy
          </Link>
        </div>
      </div>
    </div>
  );
}