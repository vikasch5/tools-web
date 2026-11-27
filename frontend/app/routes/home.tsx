import { Link } from "react-router";
import {
  ArrowRight,
  Download,
  GraduationCap,
  IndianRupee,
  MousePointerClick,
  ShieldCheck,
  Upload,
  UserRound,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { Route } from "./+types/home";
import { Container } from "~/components/layout/Container";
import { SectionHeading } from "~/components/layout/SectionHeading";
import { HeroSearch } from "~/components/home/HeroSearch";
import { ToolBrowser } from "~/components/home/ToolBrowser";
import { CategoryIcon } from "~/components/ui/CategoryIcon";
import { categories } from "~/data/categories";
import { toolIcon } from "~/data/tool-icons";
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

/** Ordered by what people use most, not by when the tool was built. */
const popular = pick([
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

/** Quick links under the search box: the jobs most visitors arrive with. */
const quickTasks: { label: string; slug: string }[] = [
  { label: "PDF under 200 KB", slug: "compress-pdf-to-200kb" },
  { label: "Photo to 20 KB", slug: "compress-image-to-20kb" },
  { label: "IBPS / SBI photo", slug: "ibps-photo-signature-resizer" },
  { label: "Income tax 2026-27", slug: "income-tax-calculator" },
  { label: "Home loan EMI", slug: "home-loan-emi-calculator" },
];

/** Decorative tiles floating around the hero on wide screens. */
const floating: { slug: string; className: string }[] = [
  { slug: "compress-pdf", className: "top-16 left-[6%] -rotate-6" },
  { slug: "crop-image", className: "top-52 left-[12%] rotate-3" },
  { slug: "qr-code-generator", className: "bottom-14 left-[5%] rotate-6" },
  { slug: "merge-pdf", className: "top-20 right-[7%] rotate-6" },
  { slug: "sip-calculator", className: "top-56 right-[13%] -rotate-3" },
  { slug: "exam-photo-resizer", className: "bottom-16 right-[5%] -rotate-6" },
];

const collections: { title: string; text: string; icon: LucideIcon; tone: string; slugs: string[] }[] = [
  {
    title: "For exam and government forms",
    text: "Exact pixel and KB sizes for photos, signatures and PDFs, so the upload is accepted the first time.",
    icon: GraduationCap,
    tone: "bg-cat-image-soft text-cat-image",
    slugs: [
      "exam-photo-resizer",
      "ibps-photo-signature-resizer",
      "upsc-photo-resizer",
      "pan-card-photo-resizer",
      "signature-resizer",
      "compress-pdf-to-200kb",
    ],
  },
  {
    title: "For tax, salary and savings",
    text: "Indian rules and rupee formatting: compare tax regimes, claim HRA, plan SIPs and check loan EMIs.",
    icon: IndianRupee,
    tone: "bg-cat-calc-soft text-cat-calc",
    slugs: [
      "income-tax-calculator",
      "hra-calculator",
      "gst-calculator",
      "sip-calculator",
      "home-loan-emi-calculator",
      "rent-receipt-generator",
    ],
  },
];

const steps: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: MousePointerClick, title: "Pick a tool", text: "Search or browse. Every tool opens straight away, with no account." },
  { icon: Upload, title: "Add your file or numbers", text: "Drop a file, paste text or type values. It stays in your browser." },
  { icon: Download, title: "Download the result", text: "Check the preview, then save it. Nothing is kept after you close the tab." },
];

function FloatingTile({ slug, className }: { slug: string; className: string }) {
  const tool = bySlug.get(slug);
  const category = tool && categoryBySlug.get(tool.category);
  if (!tool || !category) return null;
  return (
    <span className={`absolute rounded-2xl bg-surface p-2 shadow-lg ring-1 ring-border ${className}`}>
      <CategoryIcon category={category} icon={toolIcon(tool)} tone="solid" size="lg" />
    </span>
  );
}

export default function Home() {
  const tasks = quickTasks
    .map((task) => ({ ...task, tool: bySlug.get(task.slug) }))
    .filter((task): task is typeof task & { tool: Tool } => task.tool !== undefined);

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-border bg-wash">
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden xl:block">
          {floating.map((f) => (
            <FloatingTile key={f.slug} {...f} />
          ))}
        </div>

        <Container className="relative py-14 text-center sm:py-20 lg:py-24">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-3.5 py-1.5 text-xs text-fg-muted shadow-sm sm:text-sm">
            <ShieldCheck aria-hidden size={16} strokeWidth={2} className="text-success" />
            <span className="max-sm:hidden">{liveTools.length} free tools · </span>No sign-up · Files never leave your device
          </p>
          <h1 id="hero-title" className="mx-auto mt-6 max-w-3xl text-hero font-bold text-fg">
            Free online tools for <span className="text-accent-fg">PDFs, photos</span> and everyday calculations
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-fg-muted">
            Compress a PDF for an upload form, resize a photo to an exact KB size, or work out your income tax
            and EMI, all in your browser.
          </p>
          <div className="mx-auto mt-8 max-w-2xl text-left">
            <HeroSearch />
          </div>
          <nav aria-label="Quick tasks" className="mx-auto mt-5 max-w-3xl">
            <ul className="flex flex-wrap justify-center gap-2">
              {tasks.map(({ label, tool }) => {
                const category = categoryBySlug.get(tool.category)!;
                const Icon = toolIcon(tool);
                return (
                  <li key={label}>
                    <Link
                      to={toolPath(tool)}
                      className="inline-flex h-9 items-center gap-2 rounded-full border border-border bg-surface px-3.5 text-sm text-fg shadow-sm transition-colors hover:border-border-strong pointer-coarse:h-11"
                    >
                      <CategoryIcon category={category} icon={Icon} size="sm" className="-ml-2 size-6 rounded-full" />
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </Container>
      </section>

      {/* Tools */}
      <section aria-labelledby="tools-title">
        <Container className="py-14 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 id="tools-title" className="text-h2 font-bold text-fg">
              Pick a tool
            </h2>
            <p className="mt-2 text-fg-muted">Filter by what you are working on. Each one opens ready to use.</p>
          </div>
          <div className="mt-8">
            <ToolBrowser popular={popular} />
          </div>
        </Container>
      </section>

      {/* Collections */}
      <section aria-label="Popular in India" className="border-y border-border bg-surface">
        <Container className="grid gap-6 py-14 sm:py-16 lg:grid-cols-2">
          {collections.map(({ title, text, icon: Icon, tone, slugs }) => (
            <div key={title} className="rounded-2xl border border-border bg-bg p-6 sm:p-8">
              <span className={`inline-flex size-12 items-center justify-center rounded-xl ${tone}`}>
                <Icon aria-hidden size={24} strokeWidth={1.75} />
              </span>
              <h2 className="mt-5 text-xl font-bold text-fg">{title}</h2>
              <p className="mt-2 leading-relaxed text-fg-muted">{text}</p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {pick(slugs).map((tool) => {
                  const category = categoryBySlug.get(tool.category)!;
                  return (
                    <li key={tool.slug}>
                      <Link
                        to={toolPath(tool)}
                        className="group flex items-center gap-3 rounded-lg border border-border bg-surface px-3 py-2.5 text-sm font-medium text-fg transition-colors hover:border-border-strong"
                      >
                        <CategoryIcon category={category} icon={toolIcon(tool)} size="sm" />
                        <span className="min-w-0 flex-1">{tool.name}</span>
                        <ArrowRight
                          aria-hidden
                          size={15}
                          strokeWidth={2}
                          className="shrink-0 text-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:text-fg"
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </Container>
      </section>

      {/* How it works */}
      <section aria-labelledby="how-title">
        <Container className="py-14 sm:py-20">
          <h2 id="how-title" className="text-center text-h2 font-bold text-fg">
            How it works
          </h2>
          <ol className="mx-auto mt-10 grid max-w-5xl gap-6 md:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="relative rounded-2xl border border-border bg-surface p-6 text-center shadow-sm">
                <span className="absolute top-4 left-4 text-sm font-semibold text-fg-subtle tabular-nums">{i + 1}</span>
                <span className="mx-auto inline-flex size-14 items-center justify-center rounded-2xl bg-accent-soft text-accent-fg">
                  <Icon aria-hidden size={26} strokeWidth={1.75} />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-fg">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Guides */}
      <section aria-labelledby="guides-title" className="border-t border-border bg-surface">
        <Container className="py-14 sm:py-20">
          <SectionHeading
            id="guides-title"
            title="Guides"
            description="Form size limits, tax regimes, HRA, GST and loans, explained with worked examples."
            action={{ label: "All guides", to: "/guides" }}
          />
          <div className="mt-8">
            <GuideCards guides={guides.slice(0, 4)} />
          </div>
        </Container>
      </section>

      {/* Trust: plain facts on a dark band */}
      <section aria-label={`About ${site.name}`} className="bg-fg text-bg">
        <Container className="grid gap-10 py-14 sm:py-16 md:grid-cols-3 md:gap-12">
          {[
            {
              icon: ShieldCheck,
              title: "Your files stay on your device",
              text: "PDFs, photos and text are processed in your browser with open-source libraries such as pdf-lib, PDF.js and Prettier. Nothing is uploaded or stored.",
            },
            {
              icon: Zap,
              title: "No account, no daily limits",
              text: "There is nothing to sign up for and no cap on how many times you use a tool. Open it, use it, close the tab.",
            },
            {
              icon: UserRound,
              title: `Who makes ${site.name}`,
              text: `Built and maintained by ${site.owner} in ${site.country}. Tax rates, GST slabs and form sizes are checked against published sources.`,
            },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title}>
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-bg/10">
                <Icon aria-hidden size={22} strokeWidth={1.75} />
              </span>
              <h2 className="mt-4 font-sans text-lg font-semibold">{title}</h2>
              <p className="mt-2 leading-relaxed text-bg/75">{text}</p>
            </div>
          ))}
        </Container>
        <Container className="flex flex-wrap items-center justify-between gap-4 border-t border-bg/15 py-6 text-sm text-bg/75">
          <p>Found a mistake or want a tool added? Tell us and it goes on the list.</p>
          <div className="flex gap-5">
            <Link to="/about" className="font-medium text-bg underline-offset-4 hover:underline">
              About the site
            </Link>
            <Link to="/contact" className="font-medium text-bg underline-offset-4 hover:underline">
              Contact
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
