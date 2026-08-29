import { Container } from "@/components/container";
import { RoleEntryArticle } from "@/components/role-entry";
import { experience } from "@/content/experience";

export function ExperienceSection() {
  return (
    <section
      aria-labelledby="experience-heading"
      className="pt-24 pb-16 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-24"
    >
      <Container>
        <h2 id="experience-heading" className="text-3xl font-semibold text-ink sm:text-4xl">
          Experience
        </h2>

        <div className="mt-12 flex flex-col gap-14 sm:mt-14 sm:gap-16 lg:gap-20">
          {experience.map((entry, index) => (
            <RoleEntryArticle key={entry.id} entry={entry} withTopDivider={index > 0} />
          ))}
        </div>
      </Container>
    </section>
  );
}
