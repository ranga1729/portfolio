import { BookOpen, Phone } from "lucide-react";
import DecryptedText from "@/components/animated-texts/DecryptedText";
import { PERSONAL_NUMBER } from "@/data/general";

const FAQ_ITEMS = [
  {
    question: "Which grades are taught?",
    answer:
      "Grades 06-11 for G.C.E. O/L ICT (2027 batch), based on the institute schedule.",
  },
  {
    question: "Where are classes held?",
    answer:
      "Classes are held at Siyes Institute (Homagama) and Thakshila Institute (Habarakada).",
  },
  {
    question: "How can I inquire?",
    answer: `For inquiries, call ${PERSONAL_NUMBER}. You can also contact the institute directly using the numbers listed below.`,
  },
  {
    question: "Are schedules updated?",
    answer:
      "Schedule details may change. Some times are marked as not finalized; please confirm with the institute before visiting.",
  },
] as const;

export default function ClassScheduleHeader() {
  return (
    <div className="flex flex-col gap-4 border-b border-border pb-12">
      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
        <span>O/L ICT - Academic Year 2027</span>
      </div>

      <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
        <DecryptedText
          text="Class Schedule"
          animateOn="inViewHover"
          effect="scramble"
          sequential
          revealDirection="start"
          speed={50}
          maxIterations={8}
          scrambleColor="#888888"
          className="text-foreground"
          encryptedClassName="text-muted-foreground"
        />
      </h1>

      <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        Weekly G.C.E. O/L ICT class schedule by Ranga Mudunkotuwa for Grades 06-11
        at Siyes Institute (Homagama) and Thakshila Institute (Habarakada). Check
        class timings and view institute locations on Google Maps below.
      </p>

      <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
        Last updated: 2026-04-06
      </p>

      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <span className="text-sm text-muted-foreground">
          For any other inquiries:
        </span>
        <a
          href={`tel:${PERSONAL_NUMBER}`}
          aria-label={`Call ${PERSONAL_NUMBER} for other inquiries`}
          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 font-mono text-xs text-foreground transition-colors duration-300 hover:border-accent focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Phone
            className="h-3.5 w-3.5 text-muted-foreground"
            aria-hidden="true"
          />
          <span>{PERSONAL_NUMBER}</span>
        </a>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {FAQ_ITEMS.map((item) => (
          <div key={item.question} className="rounded-lg border border-border bg-card/50 p-4">
            <h2 className="font-heading text-sm font-semibold text-foreground">{item.question}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}