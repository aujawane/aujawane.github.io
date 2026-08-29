import type { RoleEntry } from "@/content/experience";
import { cn } from "@/lib/cn";

type RoleEntryArticleProps = {
  entry: RoleEntry;
  /** Hairline divider above every entry except the first in its section. */
  withTopDivider?: boolean;
};

/**
 * Shared low-level rendering for one role (Experience or Leadership) --
 * not a section component. Both ExperienceSection and LeadershipSection
 * own their own heading/layout and just map their entries through this.
 */
export function RoleEntryArticle({ entry, withTopDivider }: RoleEntryArticleProps) {
  return (
    <article
      aria-labelledby={`${entry.id}-heading`}
      className={cn(withTopDivider && "border-t border-hairline pt-14 sm:pt-16 lg:pt-20")}
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[220px_1fr] lg:gap-16">
        <p className="text-sm font-medium uppercase tracking-[0.08em] text-ink-secondary lg:pt-1">
          {entry.dates}
        </p>

        <div className="max-w-2xl">
          <h3
            id={`${entry.id}-heading`}
            className="text-2xl font-semibold text-ink sm:text-3xl"
          >
            {entry.organization} <span className="text-ink-secondary">— {entry.role}</span>
          </h3>

          <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
            {entry.narrative}
          </p>

          <ul className="mt-6 flex flex-col gap-2">
            {entry.outcomes.map((outcome) => (
              <li
                key={outcome}
                className="flex gap-3 text-sm leading-relaxed text-ink-secondary sm:text-base"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.65em] h-1 w-1 flex-none rounded-full bg-ink-muted"
                />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
