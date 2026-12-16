import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const metadata: Metadata = {
  title: "PEWAL Privacy Policy",
  description: "Privacy and data protection information for PEWAL Android and Windows applications.",
  alternates: { canonical: "/products/pewal/privacy" },
};

const policy = readFileSync(
  join(process.cwd(), "data", "pewal-privacy-policy.md"),
  "utf8"
).replace(/^\uFEFF/, "");

const sections = policy.split(/^## /m);

function plainText(value: string) {
  return value
    .replace(/\*\*/g, "")
    .replace(/`/g, "")
    .replace(/\{#data-deletion\}/g, "")
    .trim();
}

function PolicyBody({ content }: { content: string }) {
  return (
    <div className="mt-5 space-y-4 text-sm leading-7 text-[#121212]/75">
      {content.split(/\r?\n/).map((line, index) => {
        const text = plainText(line);
        if (!text || text === "---") return null;
        return <p key={index} className="whitespace-pre-wrap">{text}</p>;
      })}
    </div>
  );
}

export default function PewalPrivacyPage() {
  return (
    <div className="min-h-screen bg-[#F7F7F5] px-6 pb-28 pt-36 text-[#121212]">
      <BreadcrumbSchema items={[
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: "PEWAL", path: "/products/pewal" },
        { name: "Privacy Policy", path: "/products/pewal/privacy" }
      ]} />
      <div className="mx-auto max-w-4xl">
        <nav aria-label="Breadcrumb" className="text-sm text-[#121212]/55">
          <Link href="/products/pewal">PEWAL</Link> / Privacy Policy
        </nav>
        <p className="mt-12 text-xs font-bold uppercase tracking-[.35em] text-[#71896f]">
          PEWAL legal
        </p>
        <h1 className="mt-5 text-5xl font-medium tracking-tight md:text-7xl">
          Privacy Policy — PEWAL
        </h1>
        <PolicyBody content={sections[0].replace(/^# .*$/m, "")} />
        <div className="mt-16 space-y-6">
          {sections.slice(1).map((section, index) => {
            const [heading, ...body] = section.split(/\r?\n/);
            return (
              <section
                key={index}
                className="rounded-[2rem] border border-[#121212]/10 bg-white/65 p-7 md:p-9"
              >
                <h2
                  id={heading.includes("{#data-deletion}") ? "data-deletion" : undefined}
                  className="scroll-mt-32 text-2xl font-medium tracking-tight"
                >
                  {plainText(heading)}
                </h2>
                <PolicyBody content={body.join("\n")} />
              </section>
            );
          })}
        </div>
        <div className="mt-12 flex flex-wrap gap-3">
          <a href="mailto:support@forgestacklabs.com" className="rounded-full bg-[#121212] px-6 py-3 text-sm font-medium text-white">
            Contact us about privacy
          </a>
          <Link href="/products/pewal/account-deletion" className="rounded-full border border-[#121212]/15 px-6 py-3 text-sm font-medium">
            Request account deletion
          </Link>
        </div>
      </div>
    </div>
  );
}