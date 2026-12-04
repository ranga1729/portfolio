import ClassScheduleHeader from "@/components/class/class-schedule-header";
import ClassScheduleJsonLd from "@/components/class/class-schedule-json-ld";
import InstituteCard from "@/components/class/institute-card";
import { INSTITUTE_SCHEDULES, PERSONAL_NUMBER } from "@/data/general";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "O/L ICT Class Schedule (2027) - Homagama & Habarakada",
  description:
    `Weekly G.C.E. Ordinary Level (O/L) ICT class schedules by Ranga Mudunkotuwa for Grades 06-11 at Siyes Institute (Homagama) and Thakshila Institute (Habarakada). Call ${PERSONAL_NUMBER} for inquiries.`,
  alternates: {
    canonical: "/class",
  },
  openGraph: {
    title: "O/L ICT Class Schedule | Ranga Mudunkotuwa",
    description:
      "Grades 06-11 ICT class timetables at Siyes Institute (Homagama) and Thakshila Institute (Habarakada).",
    url: "/class",
    type: "website",
    images: [
      {
        url: "/images/profile_seo.jpg",
        width: 1200,
        height: 630,
        alt: "Ranga Mudunkotuwa - O/L ICT Class Schedule",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "O/L ICT Class Schedule | Ranga Mudunkotuwa",
    description:
      `Weekly G.C.E. O/L ICT class schedule for Grades 06-11 in Homagama and Habarakada. Call ${PERSONAL_NUMBER} for inquiries.`,
    images: ["/images/profile_seo.jpg"],
  },
};

export default function ClassSchedulePage() {
  return (
    <main className="mx-auto flex min-h-[calc(100dvh-5rem)] w-full max-w-6xl flex-1 flex-col border-x border-border bg-background px-4 py-14 sm:px-8 sm:py-24 lg:px-16">
      <ClassScheduleJsonLd />
      <ClassScheduleHeader />

      <div className="mt-10 grid grid-cols-1 items-stretch gap-6 sm:mt-12 sm:gap-8 lg:grid-cols-2">
        {INSTITUTE_SCHEDULES.map((institute, index) => (
          <InstituteCard
            key={institute.id}
            institute={institute}
            index={index}
          />
        ))}
      </div>
    </main>
  );
}