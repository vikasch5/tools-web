import { Link } from "react-router";
import { CategoryIcon } from "~/components/ui/CategoryIcon";
import { categories, type CategoryHue } from "~/data/categories";
import { toolIcon } from "~/data/tool-icons";
import { toolPath, type Tool } from "~/data/tools";
import { cn } from "~/lib/cn";

const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));

// Hover border picks up the category colour. Literal strings for Tailwind.
const hoverBorder: Record<CategoryHue, string> = {
  dev: "hover:border-cat-dev/45",
  pdf: "hover:border-cat-pdf/45",
  image: "hover:border-cat-image/45",
  text: "hover:border-cat-text/45",
  convert: "hover:border-cat-convert/45",
  design: "hover:border-cat-design/45",
  generate: "hover:border-cat-generate/45",
  calc: "hover:border-cat-calc/45",
};

/**
 * Tool tile: a solid icon in the category colour, the tool name and one
 * line of description. Used on the home page, /tools, category pages and
 * related tools, so every listing looks and behaves the same.
 */
export function ToolCard({ tool, className }: { tool: Tool; className?: string }) {
  const category = categoryBySlug.get(tool.category);
  return (
    <Link
      to={toolPath(tool)}
      className={cn(
        "group flex h-full flex-col rounded-xl border border-border bg-surface p-4 shadow-sm transition-[box-shadow,border-color,transform] duration-200 hover:-translate-y-0.5 hover:shadow-lg sm:p-5",
        category && hoverBorder[category.hue],
        className,
      )}
    >
      {category && <CategoryIcon category={category} icon={toolIcon(tool)} tone="solid" size="md" />}
      <span className="mt-3.5 block leading-snug font-semibold text-fg">{tool.name}</span>
      <span className="mt-1 line-clamp-2 text-sm leading-snug text-fg-muted max-sm:hidden">{tool.description}</span>
    </Link>
  );
}
