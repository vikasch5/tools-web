import type { LucideIcon } from "lucide-react";
import type { Category, CategoryHue } from "~/data/categories";
import { cn } from "~/lib/cn";

// Literal class strings so Tailwind can see them.
const soft: Record<CategoryHue, string> = {
  dev: "bg-cat-dev-soft text-cat-dev",
  pdf: "bg-cat-pdf-soft text-cat-pdf",
  image: "bg-cat-image-soft text-cat-image",
  text: "bg-cat-text-soft text-cat-text",
  convert: "bg-cat-convert-soft text-cat-convert",
  design: "bg-cat-design-soft text-cat-design",
  generate: "bg-cat-generate-soft text-cat-generate",
  calc: "bg-cat-calc-soft text-cat-calc",
};

const solid: Record<CategoryHue, string> = {
  dev: "bg-cat-dev text-white",
  pdf: "bg-cat-pdf text-white",
  image: "bg-cat-image text-white",
  text: "bg-cat-text text-white",
  convert: "bg-cat-convert text-white",
  design: "bg-cat-design text-white",
  generate: "bg-cat-generate text-white",
  calc: "bg-cat-calc text-white",
};

const sizes = {
  sm: { box: "size-8 rounded-md", icon: 16 },
  md: { box: "size-10 rounded-lg", icon: 20 },
  lg: { box: "size-12 rounded-xl", icon: 24 },
  xl: { box: "size-16 rounded-2xl", icon: 30 },
};

/**
 * Decorative icon tile in a category's colour. `tone="solid"` is the
 * filled tile used on tool cards and page headers; `icon` overrides the
 * category icon with a tool's own (see data/tool-icons.ts).
 */
export function CategoryIcon({
  category,
  icon,
  size = "md",
  tone = "soft",
  className,
}: {
  category: Pick<Category, "icon" | "hue">;
  icon?: LucideIcon;
  size?: keyof typeof sizes;
  tone?: "soft" | "solid";
  className?: string;
}) {
  const Icon = icon ?? category.icon;
  const s = sizes[size];
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        tone === "solid" ? cn(solid[category.hue], "shadow-sm") : cn(soft[category.hue], "ring-1 ring-current/10 ring-inset"),
        s.box,
        className,
      )}
    >
      <Icon size={s.icon} strokeWidth={tone === "solid" ? 2 : 1.75} />
    </span>
  );
}

/** Colour of a category for a soft page-header wash (see bg-wash in app.css). */
export const hueVar: Record<CategoryHue, string> = {
  dev: "var(--cat-dev)",
  pdf: "var(--cat-pdf)",
  image: "var(--cat-image)",
  text: "var(--cat-text)",
  convert: "var(--cat-convert)",
  design: "var(--cat-design)",
  generate: "var(--cat-generate)",
  calc: "var(--cat-calc)",
};
