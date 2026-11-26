import { Link } from "react-router";
import { ArrowRight, ChevronRight, ShieldCheck, UserRound } from "lucide-react";
import type { Route } from "./+types/home";
import { Container } from "~/components/layout/Container";
import { SectionHeading } from "~/components/layout/SectionHeading";
import { HeroSearch } from "~/components/home/HeroSearch";
import { CategoryIcon } from "~/components/ui/CategoryIcon";
import { categories, categoryPath } from "~/data/categories";
import { liveTools, searchableTools, toolPath, type Tool } from "~/data/tools";
import { site } from "~/config/site";
import { buildMeta } from "~/lib/seo";
import { guides } from "~/data/guides";
import { GuideCards } from "~/components/guide/GuideCards";

export function meta({}: Route.MetaArgs) {
  return buildMeta({
    title: `${site.name} – Free PDF, Image and Calculator Tools Online`,
    description:
      "Compress and merge PDFs, resize photos to exact KB for exam forms, and calculate income tax, GST, SIP and EMI. Free, no sign-up, files never leave your device.",
    path: "/",
  });
}

const bySlug = new Map(searchableTools.map((t) => [t.slug, t]));
const pick = (slugs: string[]) => slugs.map((slug) => bySlug.get(slug)).filter((t): t is Tool => t !== undefined);
const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));

/** The jobs most visitors arrive with, each linked to the page set up for it. */
const quickTasks: { label: string; slug: string }[] = [
  { label: "Compress a PDF under 200 KB", slug: "compress-pdf-to-200kb" },
  { label: "Photo and signature for IBPS / SBI", slug: "ibps-photo-signature-resizer" },
  { label: "Reduce a photo to 20 KB", slug: "compress-image-to-20kb" },
  { label: "New vs old tax regime, FY 2026-27", slug: "income-tax-calculator" },
  { label: "Home loan EMI and prepayment", slug: "home-loan-emi-calculator" },
  { label: "UPI payment QR for your shop", slug: "upi-qr-code-generator" },
];

/** Ordered by what people use most, not by when the tool was built. */
const mostUsed = pick([
  "compress-pdf",
  "merge-pdf",
  "image-to-pdf",
  "pdf-to-word",
  "exam-photo-resizer",
  "compress-image",
  "resize-image",
  "crop-image",
  "income-tax-calculator",
  "gst-calculator",
  "sip-calculator",
  "bmi-calculator",
]);

const perCategory = 6;

export default function Home() {
  const tasks = quickTasks
    .map((task) => ({ ...task, tool: bySlug.get(task.slug) }))
    .filter((task) => task.tool !== undefined);

  return (
    <>
      {/* Hero: say what the site does, then get out of the way. */}
      <section aria-labelledby="hero-title" className="border-b border-border bg-surface">
        <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-fg-muted">
              {liveTools.length} free tools · No sign-up · Files stay on your device
            </p>
            <h1 id="hero-title" className="mt-4 text-hero font-semibold text-fg">
              Free online tools for PDFs, photos and everyday calculations
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-fg-muted">
              Compress a PDF for an upload form, resize a photo to an exact KB size, or work out your
              income tax and EMI. Every tool runs in your browser, so nothing you open is uploaded.
            </p>
            <div className="mt-8">
              <HeroSearch />
            </div>
          </div>

          <nav aria-labelledby="tasks-title" className="self-start rounded-xl border border-border bg-bg p-2">
            <h2 id="tasks-title" className="px-3 pt-2 pb-1 font-sans text-sm font-semibold text-fg">
              Common tasks
            </h2>
            <ul>
              {tasks.map(({ label, tool }) => (
                <li key={label}>
                  <Link
                    to={toolPath(tool!)}
                    className="group flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-[0.9375rem] text-fg transition-colors hover:bg-surface"
                  >
                    {label}
                    <ChevronRight
                      aria-hidden
                      size={16}
                      strokeWidth={2}
                      className="shrink-0 text-fg-subtle transition-colors group-hover:text-accent-fg"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </section>

      {/* Most used */}
      <section aria-labelledby="popular-title">
        <Container className="py-14 sm:py-16">
          <SectionHeading
            id="popular-title"
            title="Most used tools"
            action={{ label: `All ${liveTools.length} tools`, to: "/tools" }}
          />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {mostUsed.map((tool) => {
              const category = categoryBySlug.get(tool.category);
              return (
                <li key={tool.slug}>
                  <Link
                    to={toolPath(tool)}
                    className="group flex h-full items-start gap-3.5 rounded-lg border border-border bg-surface p-4 transition-colors hover:border-accent/60"
                  >
                    {category && <CategoryIcon category={category} size="sm" className="mt-0.5" />}
                    <span className="min-w-0">
                      <span className="block font-medium text-fg group-hover:text-accent-fg">{tool.name}</span>
                      <span className="mt-0.5 block text-sm leading-snug text-fg-muted">{tool.description}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* Directory: every category with its tools as plain links. */}
      <section aria-labelledby="categories-title" className="border-y border-border bg-surface">
        <Container className="py-14 sm:py-16">
          <SectionHeading
            id="categories-title"
            title="Browse tools by category"
            description="Everything on the site, grouped by the job it does."
          />
          <div className="mt-10 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              // Most-used tools first so the short list shows what people come for.
              const list = liveTools
                .filter((t) => t.category === category.slug)
                .sort((a, b) => Number(b.popular ?? false) - Number(a.popular ?? false));
              if (list.length === 0) return null;
              return (
                <section key={category.slug} aria-labelledby={`cat-${category.slug}`}>
                  <h3 id={`cat-${category.slug}`} className="flex items-center gap-2.5">
                    <CategoryIcon category={category} size="sm" />
                    <Link
                      to={categoryPath(category.slug)}
                      className="font-sans text-base font-semibold text-fg hover:text-accent-fg"
                    >
                      {category.name}
                    </Link>
                  </h3>
                  <ul className="mt-4 space-y-0.5 border-l border-border pl-4">
                    {list.slice(0, perCategory).map((tool) => (
                      <li key={tool.slug}>
                        <Link
                          to={toolPath(tool)}
                          className="inline-flex min-h-8 items-center text-[0.9375rem] text-fg-muted transition-colors hover:text-fg hover:underline hover:underline-offset-4 pointer-coarse:min-h-10"
                        >
                          {tool.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {list.length > perCategory && (
                    <Link
                      to={categoryPath(category.slug)}
                      className="mt-3 inline-flex items-center gap-1 pl-4 text-sm font-medium text-accent-fg hover:underline hover:underline-offset-4"
                    >
                      See all {list.length}<span className="sr-only"> {category.name}</span>
                      <ArrowRight aria-hidden size={14} strokeWidth={2} />
                    </Link>
                  )}
                </section>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Guides */}
      <section aria-labelledby="guides-title">
        <Container className="py-14 sm:py-16">
          <SectionHeading
            id="guides-title"
            title="Guides"
            description="Form size limits, tax regimes, HRA, GST and loans, explained with worked examples."
            action={{ label: "All guides", to: "/guides" }}
          />
          <div className="mt-6">
            <GuideCards guides={guides.slice(0, 4)} />
          </div>
        </Container>
      </section>

      {/* How it works and who is behind it: plain facts, no slogans. */}
      <section aria-label={`About ${site.name}`} className="border-t border-border bg-surface">
        <Container className="grid gap-10 py-14 sm:py-16 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="flex items-center gap-2.5 font-sans text-lg font-semibold text-fg">
              <ShieldCheck aria-hidden size={20} strokeWidth={1.75} className="text-accent-fg" />
              Your files stay on your device
            </h2>
            <p className="mt-3 leading-relaxed text-fg-muted">
              PDFs, photos and text are processed inside your browser with open-source libraries such as
              pdf-lib, PDF.js, Prettier and Terser. Nothing you open is sent to a server or stored, and
              there is no account to create.
            </p>
          </div>
          <div>
            <h2 className="flex items-center gap-2.5 font-sans text-lg font-semibold text-fg">
              <UserRound aria-hidden size={20} strokeWidth={1.75} className="text-accent-fg" />
              Who makes {site.name}
            </h2>
            <p className="mt-3 leading-relaxed text-fg-muted">
              {site.name} is built and maintained by {site.owner} in {site.country}. Tax rates, GST slabs and
              exam form sizes are checked against published sources, and every guide shows when it was last
              updated.{" "}
              <Link to="/about" className="font-medium text-fg underline underline-offset-4 hover:decoration-accent">
                About the site
              </Link>{" "}
              ·{" "}
              <Link to="/contact" className="font-medium text-fg underline underline-offset-4 hover:decoration-accent">
                Report a problem
              </Link>
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
