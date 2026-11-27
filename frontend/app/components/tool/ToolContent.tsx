import { Link } from "react-router";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  CircleHelp,
  Info,
  ListOrdered,
  Mail,
  ShieldCheck,
  SquareCode,
  Table2,
  type LucideIcon,
} from "lucide-react";
import type { ToolDefinition } from "~/tools/types";
import type { Tool } from "~/data/tools";
import { ToolCard } from "./ToolCard";

type SectionId = "about" | "how-to" | "examples" | "reference" | "limitations" | "faq";

function SectionTitle({ id, title }: { id: SectionId | "related"; icon?: LucideIcon; title: string }) {
  return (
    <h2 id={id} className="text-h2 font-semibold text-fg">
      {title}
    </h2>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id: SectionId;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="scroll-mt-24">
      <SectionTitle id={id} title={title} />
      <div className="mt-5">{children}</div>
    </section>
  );
}

/** Window-style code panel used by the before/after examples. */
function CodeWindow({ label, tone, children }: { label: string; tone: "muted" | "accent"; children: string }) {
  return (
    <div className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-surface">
      <div className="flex items-center gap-3 border-b border-border bg-surface-2/60 px-3.5 py-2">
        <span
          className={
            tone === "accent"
              ? "rounded-full bg-success-soft px-2 py-0.5 text-xs font-medium text-success"
              : "rounded-full bg-surface px-2 py-0.5 text-xs font-medium text-fg-muted ring-1 ring-border"
          }
        >
          {label}
        </span>
      </div>
      <pre className="flex-1 overflow-x-auto p-4 font-mono text-[0.8125rem] leading-6 whitespace-pre-wrap text-fg [overflow-wrap:anywhere]">
        <code>{children}</code>
      </pre>
    </div>
  );
}

/** Long-form help below the workspace: steps, examples, limits, FAQ. */
export function ToolContent({ tool }: { tool: ToolDefinition }) {
  const sections: { id: SectionId; icon: LucideIcon; label: string; show: boolean }[] = [
    { id: "about", icon: BookOpen, label: "Overview", show: tool.overview.length > 0 },
    { id: "how-to", icon: ListOrdered, label: "How to use", show: tool.howTo.length > 0 },
    { id: "examples", icon: SquareCode, label: "Examples", show: tool.examples.length > 0 },
    { id: "reference", icon: Table2, label: tool.reference?.title ?? "Reference", show: tool.reference !== undefined },
    { id: "limitations", icon: Info, label: "Good to know", show: tool.limitations.length > 0 },
    { id: "faq", icon: CircleHelp, label: "FAQ", show: tool.faq.length > 0 },
  ];
  const visible = sections.filter((s) => s.show);
  const [lead, ...rest] = tool.overview;

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-16">
      <div className="min-w-0 space-y-16">
        {lead && (
          <Section id="about" title={`About ${tool.name}`}>
            <div className="max-w-3xl space-y-4 leading-relaxed text-fg-muted">
              <p className="text-lg leading-relaxed text-fg">{lead}</p>
              {rest.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Section>
        )}

        {tool.howTo.length > 0 && (
          <Section id="how-to" title={`How to use ${tool.name}`}>
            <ol className="max-w-3xl space-y-3">
              {tool.howTo.map((step, i) => (
                <li key={step} className="flex gap-3.5">
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-sm font-semibold text-accent-fg tabular-nums">
                    {i + 1}
                  </span>
                  <p className="pt-0.5 leading-relaxed text-fg-muted">{step}</p>
                </li>
              ))}
            </ol>
          </Section>
        )}

        {tool.examples.length > 0 && (
          <Section id="examples" title="Examples">
            {tool.workspace === "text" ? (
              <div className="space-y-8">
                {tool.examples.map((example) => (
                  <figure key={example.title}>
                    <figcaption className="font-medium text-fg">{example.title}</figcaption>
                    <div className="mt-3 grid gap-3 md:grid-cols-2">
                      <CodeWindow label="Input" tone="muted">
                        {example.input}
                      </CodeWindow>
                      <CodeWindow label="Output" tone="accent">
                        {example.output}
                      </CodeWindow>
                    </div>
                  </figure>
                ))}
              </div>
            ) : (
              <div className="max-w-3xl overflow-x-auto rounded-lg border border-border bg-surface">
                <table className="w-full text-left text-sm">
                  <thead className="bg-surface-2/60 text-fg">
                    <tr>
                      <th scope="col" className="px-4 py-3 font-semibold">Example</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Result</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border align-top">
                    {tool.examples.map((example) => (
                      <tr key={example.title}>
                        <th scope="row" className="px-4 py-3 font-medium text-fg sm:w-2/5">
                          {example.title}
                        </th>
                        <td className="px-4 py-3 whitespace-pre-line text-fg-muted tabular-nums">{example.output}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Section>
        )}

        {tool.reference && (
          <Section id="reference" title={tool.reference.title}>
            <p className="max-w-3xl leading-relaxed text-fg-muted">{tool.reference.intro}</p>
            <div className="mt-5 overflow-x-auto rounded-lg border border-border bg-surface">
              <table className="w-full min-w-[32rem] text-left text-sm">
                <thead className="bg-surface-2/60 text-fg">
                  <tr>
                    {tool.reference.columns.map((column) => (
                      <th key={column} scope="col" className="px-4 py-3 font-semibold">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-fg-muted tabular-nums">
                  {tool.reference.rows.map(([label, ...cells]) => (
                    <tr key={label}>
                      <th scope="row" className="px-4 py-2.5 font-medium whitespace-nowrap text-fg">
                        {label}
                      </th>
                      {cells.map((cell, i) => (
                        <td key={i} className="px-4 py-2.5 whitespace-nowrap">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {tool.reference.note && <p className="mt-3 max-w-3xl text-sm leading-relaxed text-fg-subtle">{tool.reference.note}</p>}
          </Section>
        )}

        {tool.limitations.length > 0 && (
          <Section id="limitations" title="Good to know">
            <ul className="max-w-3xl list-disc space-y-2 pl-5 leading-relaxed text-fg-muted marker:text-fg-subtle">
              {tool.limitations.map((item) => (
                <li key={item} className="pl-1">
                  {item}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {tool.faq.length > 0 && (
          <Section id="faq" title="Frequently asked questions">
            <div className="max-w-3xl divide-y divide-border border-y border-border">
              {tool.faq.map((item) => (
                <details key={item.question} className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-medium text-fg hover:text-accent-fg [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <ChevronDown
                      aria-hidden
                      size={18}
                      strokeWidth={2}
                      className="shrink-0 text-fg-subtle transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <p className="pb-5 leading-relaxed text-fg-muted">{item.answer}</p>
                </details>
              ))}
            </div>
          </Section>
        )}
      </div>

      <aside className="hidden lg:block">
        <div className="sticky top-24 space-y-5">
          <nav aria-label="On this page" className="border-l border-border pl-4">
            <p className="text-sm font-semibold text-fg">On this page</p>
            <ul className="mt-2 space-y-0.5">
              {visible.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="block py-1.5 text-sm text-fg-muted transition-colors hover:text-fg"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="rounded-lg border border-border bg-surface p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-fg">
              <ShieldCheck aria-hidden size={16} strokeWidth={1.75} className="text-success" />
              Private by design
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">
              This tool runs in your browser. Your files and text are never uploaded or stored.
            </p>
          </div>

          <div className="rounded-lg border border-border bg-surface p-4">
            <p className="text-sm font-semibold text-fg">Need a hand?</p>
            <p className="mt-1 text-sm leading-relaxed text-fg-muted">Read the help center or send us a message.</p>
            <div className="mt-4 flex flex-col gap-2">
              <Link
                to="/help"
                className="inline-flex items-center gap-2 text-sm font-medium text-fg hover:text-accent-fg"
              >
                <CircleHelp aria-hidden size={15} strokeWidth={1.75} />
                Help center
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-fg hover:text-accent-fg"
              >
                <Mail aria-hidden size={15} strokeWidth={1.75} />
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

export function RelatedTools({ tools }: { tools: Tool[] }) {
  if (tools.length === 0) return null;
  return (
    <section aria-labelledby="related">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <SectionTitle id="related" title="Related tools" />
        <Link
          to="/tools"
          className="group inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-medium text-accent-fg hover:underline hover:underline-offset-4 sm:self-auto"
        >
          Browse all tools
          <ArrowRight
            aria-hidden
            size={15}
            strokeWidth={2}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {tools.map((tool) => (
          <li key={tool.slug}>
            <ToolCard tool={tool} />
          </li>
        ))}
      </ul>
    </section>
  );
}
