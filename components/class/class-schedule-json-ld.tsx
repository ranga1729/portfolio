import { INSTITUTE_SCHEDULES, PERSONAL_NUMBER } from "@/data/general";

const to24Hour = (time: string) => {
  const match = time.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return null;
  let hours = Number(match[1]);
  const minutes = match[2];
  const period = match[3].toUpperCase();
  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;
  return `${String(hours).padStart(2, "0")}:${minutes}`;
};

const parseTimeRange = (time: string) => {
  const parts = time.split("–").map((part) => part.trim());
  if (parts.length !== 2) return null;
  const opens = to24Hour(parts[0]);
  const closes = to24Hour(parts[1]);
  if (!opens || !closes) return null;
  return { opens, closes };
};

export default function ClassScheduleJsonLd() {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rangamudunkotuwa.vercel.app").replace(/\/$/, "");
  const pageUrl = `${siteUrl}/class`;

  const classes = INSTITUTE_SCHEDULES.map((institute) => {
    const openingHoursSpecification = institute.schedules.flatMap((day) =>
      day.sessions.flatMap((session) => {
        const range = parseTimeRange(session.time);
        if (!range) return [];
        return [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: `https://schema.org/${day.day}`,
            opens: range.opens,
            closes: range.closes,
            description: session.grade,
          },
        ];
      })
    );

    return {
      "@type": "EducationalOrganization",
      "@id": `${pageUrl}#${institute.id}`,
      name: institute.name,
      url: pageUrl,
      telephone: institute.phone,
      hasMap: institute.mapUrl,
      address: {
        "@type": "PostalAddress",
        addressLocality: institute.location,
        addressCountry: "LK",
      },
      ...(openingHoursSpecification.length > 0 ? { openingHoursSpecification } : {}),
    };
  });

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: "O/L ICT Class Schedule (2027) - Homagama & Habarakada",
        description:
          "Weekly G.C.E. O/L ICT class schedule by Ranga Mudunkotuwa for Grades 06-11 at Siyes Institute (Homagama) and Thakshila Institute (Habarakada).",
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#person` },
        inLanguage: "en",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "O/L ICT Class Schedule",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#institutes`,
        name: "O/L ICT Class Locations",
        itemListElement: classes.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item,
        })),
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#ict-classes`,
        name: "G.C.E. O/L ICT Classes (2027)",
        serviceType: "G.C.E. O/L ICT tutoring",
        provider: { "@id": `${siteUrl}/#person` },
        areaServed: ["Homagama", "Habarakada"],
        availableChannel: {
          "@type": "ServiceChannel",
          servicePhone: PERSONAL_NUMBER,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "O/L ICT Class Locations",
          itemListElement: classes.map((org) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: `O/L ICT Classes at ${org.name}`,
              provider: { "@id": org["@id"] },
            },
          })),
        },
      },
      ...classes,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
