import { Link } from "react-router";
import { CategoryIcon } from "~/components/ui/CategoryIcon";
import { categories } from "~/data/categories";
import { toolPath, type Tool } from "~/data/tools";

const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));

/** Linked card for a working tool, with its category tile. */
export function ToolCard({ tool }: { tool: Tool }) {
  const category = categoryBySlug.get(tool.category);
  return (
    <Link
      to={toolPath(tool)}
      className="group flex h-full items-start gap-3.5 rounded-lg border border-border bg-surface p-4 transition-colors hover:border-accent/60"
    >
      {category && <CategoryIcon category={category} size="sm" className="mt-0.5" />}
      <span className="min-w-0 flex-1">
        <span className="block font-medium text-fg group-hover:text-accent-fg">{tool.name}</span>
        <span className="mt-0.5 block text-sm leading-snug text-fg-muted">{tool.description}</span>
      </span>
    </Link>
  );
}
