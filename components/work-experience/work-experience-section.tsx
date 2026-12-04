import { WORK_EXPERIENCES } from "@/data/general";
import SectionHeader from "../section-header";
import ExperienceCard from "./experience-card";

export default function WorkExperienceSection() {
  return (
    <section
      id="experience"
      className="w-full scroll-mt-20 border-t border-border px-4 py-16 sm:px-8 sm:py-24 lg:px-16"
    >
      <SectionHeader title="Experience" />

      <div className="flex flex-col gap-8 mt-8">
        {WORK_EXPERIENCES.map((experience, expIndex) => (
          <ExperienceCard
            key={experience.company}
            experience={experience}
            index={expIndex}
          />
        ))}
      </div>
    </section>
  );
}