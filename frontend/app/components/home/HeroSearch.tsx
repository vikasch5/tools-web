import { useEffect, useRef } from "react";
import { Form } from "react-router";
import { ArrowRight, Search } from "lucide-react";

/**
 * Prominent search field. A plain GET form to /tools, so it works before
 * hydration and without JavaScript. Press "/" anywhere to focus it.
 */
export function HeroSearch() {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      const typing =
        target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName);
      if (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div>
      <Form method="get" action="/tools" role="search">
        <label htmlFor="hero-search" className="sr-only">
          Search tools
        </label>
        <div className="group flex h-14 items-center rounded-lg border border-border-strong/70 bg-surface p-1.5 pl-4 shadow-sm transition-[border-color,box-shadow] focus-within:border-accent focus-within:ring-4 focus-within:ring-accent/15">
          <Search aria-hidden size={20} strokeWidth={1.75} className="shrink-0 text-fg-subtle" />
          <input
            ref={inputRef}
            id="hero-search"
            name="q"
            type="search"
            autoComplete="off"
            placeholder="Search, e.g. compress PDF"
            className="h-full min-w-0 flex-1 bg-transparent px-3 text-base text-fg outline-none placeholder:text-fg-subtle [&::-webkit-search-cancel-button]:hidden"
          />
          <button
            type="submit"
            aria-label="Search"
            className="inline-flex h-full shrink-0 items-center gap-2 rounded-md bg-accent px-3.5 text-sm font-medium text-on-accent transition-colors hover:bg-accent-fg sm:px-5"
          >
            <span className="hidden sm:inline">Search</span>
            <ArrowRight aria-hidden size={17} strokeWidth={1.75} />
          </button>
        </div>
      </Form>

    </div>
  );
}
