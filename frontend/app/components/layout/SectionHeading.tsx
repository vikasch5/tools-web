import type { ReactNode } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { cn } from "~/lib/cn";

/**
 * Section header: title, optional description and a trailing "see all"
 * text link. `eyebrow` is accepted for older call sites but not shown:
 * a label above every heading adds noise without adding meaning.
 */
export function SectionHeading({
  id,
  title,
  description,
  action,
  className,
}: {
  /** Used for aria-labelledby on the parent section. */
  id: string;
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  action?: { label: string; to: string };
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="max-w-2xl">
        <h2 id={id} className="text-h2 font-semibold text-fg">
          {title}
        </h2>
        {description && <p className="mt-2 leading-relaxed text-fg-muted">{description}</p>}
      </div>
      {action && (
        <Link
          to={action.to}
          className="group inline-flex shrink-0 items-center gap-1.5 self-start text-sm font-medium text-accent-fg hover:underline hover:underline-offset-4 sm:self-auto"
        >
          {action.label}
          <ArrowRight
            aria-hidden
            size={15}
            strokeWidth={2}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      )}
    </div>
  );
}
