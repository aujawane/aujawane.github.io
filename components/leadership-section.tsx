import { Container } from "@/components/container";
import { RoleEntryArticle } from "@/components/role-entry";
import { leadership } from "@/content/leadership";

export function LeadershipSection() {
  return (
    <section
      aria-labelledby="leadership-heading"
      className="pt-16 pb-24 sm:pt-20 sm:pb-32 lg:pt-24 lg:pb-40"
    >
      <Container>
        <h2 id="leadership-heading" className="text-3xl font-semibold text-ink sm:text-4xl">
          Leadership
        </h2>

        <div className="mt-12 flex flex-col gap-14 sm:mt-14 sm:gap-16 lg:gap-20">
          {leadership.map((entry, index) => (
            <RoleEntryArticle key={entry.id} entry={entry} withTopDivider={index > 0} />
          ))}
        </div>
      </Container>
    </section>
  );
}
