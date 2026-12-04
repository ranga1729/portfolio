import { TECH_STACKS } from "@/data/general";
import SectionHeader from "../section-header";
import OrbitFlow from "./orbit-flow";

export default function TechStackSection() {
  return (
    <section
      id="tech-stack"
      className="w-full scroll-mt-20 border-t border-border px-4 py-16 sm:px-8 sm:py-24 lg:px-16"
    >
      <div className="flex flex-col gap-10 sm:gap-12">
        <SectionHeader title="Tech Stack" />
        <OrbitFlow items={TECH_STACKS} />
      </div>
    </section>
  );
}