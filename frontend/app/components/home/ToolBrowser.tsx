import { useState } from "react";
import { Link } from "react-router";
import { ArrowRight, Flame, LayoutGrid } from "lucide-react";
import { ToolCard } from "~/components/tool/ToolCard";
import { categories, categoryPath } from "~/data/categories";
import { liveTools, type Tool } from "~/data/tools";
import { cn } from "~/lib/cn";

type Filter = "popular" | "all" | string;

/**
 * Home page tool grid with filter tabs (the iLovePDF pattern): pick a
 * category and the grid narrows instantly. Every tile is in the server
 * HTML; tabs only hide tiles, so all tool links stay crawlable and the
 * page works before JavaScript loads (it shows the popular set).
 */
export function ToolBrowser({ popular }: { popular: Tool[] }) {
  const [filter, setFilter] = useState<Filter>("popular");
  const popularSlugs = new Set(popular.map((t) => t.slug));
  // Popular tools first, in their chosen order, then the rest.
  const ordered = [...popular, ...liveTools.filter((t) => !popularSlugs.has(t.slug))];

  const tabs = [
    { id: "popular", label: "Popular", icon: Flame, count: popular.length },
    { id: "all", label: "All tools", icon: LayoutGrid, count: liveTools.length },
    ...categories
      .map((c) => ({ id: c.slug, label: c.shortName, icon: c.icon, count: liveTools.filter((t) => t.category === c.slug).length }))
      .filter((c) => c.count > 0),
  ];

  const visible = (tool: Tool) =>
    filter === "all" ? true : filter === "popular" ? popularSlugs.has(tool.slug) : tool.category === filter;
  const active = categories.find((c) => c.slug === filter);

  return (
    <div>
      <div role="toolbar" aria-label="Filter tools" className="-mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
        <ul className="flex w-max gap-2 sm:w-auto sm:flex-wrap sm:justify-center">
          {tabs.map(({ id, label, icon: Icon, count }) => {
            const on = filter === id;
            return (
              <li key={id}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(id)}
                  className={cn(
                    "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium whitespace-nowrap transition-colors pointer-coarse:h-11",
                    on
                      ? "border-fg bg-fg text-bg shadow-sm"
                      : "border-border bg-surface text-fg-muted hover:border-border-strong hover:text-fg",
                  )}
                >
                  <Icon aria-hidden size={16} strokeWidth={1.75} />
                  {label}
                  <span className={cn("text-xs tabular-nums", on ? "text-bg/70" : "text-fg-subtle")}>{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {ordered.map((tool) => (
          <li key={tool.slug} hidden={!visible(tool)}>
            <ToolCard tool={tool} />
          </li>
        ))}
      </ul>

      <div className="mt-8 text-center">
        {active ? (
          <Link
            to={categoryPath(active.slug)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-fg hover:underline hover:underline-offset-4"
          >
            About {active.name.toLowerCase()} and which one to use
            <ArrowRight aria-hidden size={15} strokeWidth={2} />
          </Link>
        ) : filter === "popular" ? (
          <button
            type="button"
            onClick={() => setFilter("all")}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-border bg-surface px-5 text-sm font-medium text-fg shadow-sm transition-colors hover:border-border-strong"
          >
            Show all {liveTools.length} tools
            <ArrowRight aria-hidden size={15} strokeWidth={2} />
          </button>
        ) : null}
      </div>
    </div>
  );
}
