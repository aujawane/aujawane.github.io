import { Container } from "@/components/container";
import { technicalFocus, technicalFocusIntro } from "@/content/technical-focus";

/**
 * Shares its major heading treatment (text-3xl/4xl) with Experience and
 * Leadership -- only Parfait, the flagship product showcase, uses the
 * larger .text-section-display size. This section stays visually quieter
 * than the others through lighter section padding and no dividers, not
 * through a smaller heading.
 */
export function TechnicalFocusSection() {
  return (
    <section aria-labelledby="technical-focus-heading" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="max-w-2xl">
          <h2 id="technical-focus-heading" className="text-3xl font-semibold text-ink sm:text-4xl">
            Technical Focus
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary sm:text-lg">
            {technicalFocusIntro}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-16 gap-y-10 sm:mt-14 lg:grid-cols-2 lg:gap-x-20 lg:gap-y-14">
          {technicalFocus.map((area) => (
            <div key={area.id} className="max-w-md">
              <h3 className="text-lg font-semibold text-ink sm:text-xl">{area.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-ink-secondary">
                {area.description}
              </p>
              <p className="mt-3 text-sm text-ink-muted">{area.technologies}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
